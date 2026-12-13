import express from 'express';
import { randomUUID } from 'node:crypto';
import { link, mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { notifyConcierge } from './notification.js';
import { auraHandler } from './aura.js';

const consultationTimes = ['09:00', '10:00', '11:30', '12:30', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

function consultationDates() {
  // Start tomorrow in Dubai (UTC+4), regardless of the visitor or server timezone.
  const cursor = new Date(Date.now() + 4 * 60 * 60 * 1000);
  const dates = [];
  while (dates.length < 12) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    if (cursor.getUTCDay() !== 0) dates.push(cursor.toISOString().slice(0, 10));
  }
  return dates;
}

function matchesFloorplanType(file, extension) {
  const header = file.subarray(0, 12).toString('latin1');
  switch (extension) {
    case 'pdf': return header.startsWith('%PDF-');
    case 'png': return file.subarray(0, 8).toString('hex') === '89504e470d0a1a0a';
    case 'jpg':
    case 'jpeg': return file.subarray(0, 3).toString('hex') === 'ffd8ff';
    case 'webp': return header.startsWith('RIFF') && header.endsWith('WEBP') && header.length === 12;
    case 'dwg': return /^AC\d{4}/.test(header);
    default: return false;
  }
}

export function studioApi() {
  const api = express.Router();
  api.use((_req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  const directory = path.resolve(process.env.STUDIO_DATA_DIR || path.join(homedir(), '.luxespaces'));
  const consultations = path.join(directory, 'consultations');
  const slotName = (date, time) => `${date}T${time.replace(':', '')}.json`;
  const reservedSlots = async dates => {
    await mkdir(consultations, { recursive: true, mode: 0o700 });
    const files = await readdir(consultations);
    const reserved = new Set(files);
    await Promise.all(files.filter(file => /^LX-[A-F0-9-]+\.json$/.test(file)).map(async file => {
      const record = JSON.parse(await readFile(path.join(consultations, file), 'utf8'));
      const meeting = record.project_scope?.match(/^Preferred meeting: (\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}) GST$/m);
      if (meeting && dates.includes(meeting[1])) reserved.add(slotName(meeting[1], meeting[2]));
    }));
    return reserved;
  };
  const persist = async (collection, filename, content) => {
    const folder = path.join(directory, collection);
    await mkdir(folder, { recursive: true, mode: 0o700 });
    await writeFile(path.join(folder, filename), content, { flag: 'wx', mode: 0o600 });
  };

  api.post('/aura', express.json({ limit: '80kb' }), auraHandler());

  api.get('/consultation/availability', async (_req, res) => {
    const dates = consultationDates();
    const reserved = await reservedSlots(dates);
    res.json(dates.map(date => ({
      date,
      times: consultationTimes.filter(time => !reserved.has(slotName(date, time))),
    })));
  });

  api.post('/consultation', express.json({ limit: '48kb' }), async (req, res) => {
    const fields = { full_name: 120, email: 254, preferred_location: 300, phone: 80, project_scope: 6000 };
    const lead = {};
    for (const [key, max] of Object.entries(fields)) {
      const value = req.body?.[key];
      if (typeof value !== 'string' || value.length > max) return res.sendStatus(400);
      lead[key] = value.trim();
    }
    if (!lead.full_name || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(lead.email)) return res.sendStatus(400);
    const reference = 'LX-' + randomUUID().toUpperCase();
    const budget = req.body.budget_bracket ?? '';
    if (typeof budget !== 'string' || budget.length > 150) return res.sendStatus(400);
    lead.budget_bracket = budget.trim();
    const area = req.body.estimated_sqft;
    if (area != null) {
      if (!Number.isFinite(area) || area <= 0) return res.sendStatus(400);
      lead.estimated_sqft = area;
    }
    const { consultation_date: date, consultation_time: time } = req.body;
    if (!consultationDates().includes(date) || !consultationTimes.includes(time)) {
      return res.status(422).json({ message: 'This date or time is outside the booking window. Please choose another.' });
    }
    const filename = slotName(date, time);
    const conflict = () => res.status(409).json({ message: 'This time has already been requested. Please choose another.' });
    if ((await reservedSlots([date])).has(filename)) return conflict();
    const inquiry = { ...lead, consultation_date: date, consultation_time: time, id: reference.slice(3), reference, status: 'new', created_at: new Date().toISOString() };
    const temporary = path.join(consultations, reference + '.tmp');
    try {
      await writeFile(temporary, JSON.stringify(inquiry, null, 2), { flag: 'wx', mode: 0o600 });
      // Publish the complete enquiry atomically. A competing request cannot replace it.
      await link(temporary, path.join(consultations, filename));
    } catch (error) {
      if (error.code === 'EEXIST') return conflict();
      throw error;
    } finally {
      await unlink(temporary).catch(error => {
        if (error.code !== 'ENOENT') console.error('Could not remove temporary consultation file', error.code);
      });
    }
    const configured = process.env.RESEND_API_KEY && process.env.STUDIO_EMAIL_FROM && process.env.STUDIO_EMAIL_TO;
    const [studio, customer] = configured
      ? await notifyConcierge({ ...inquiry, project_location: lead.preferred_location, message: lead.project_scope }, reference)
      : [{ status: 'unconfigured' }, { status: 'unconfigured' }];
    await persist('email-status', reference + '.json', JSON.stringify({ studio, customer })).catch(error => {
      console.error('Could not save consultation email status', error.code);
    });
    res.status(201).json({ reference, emailAccepted: customer.status === 'accepted' });
  });

  api.post('/floorplans', express.raw({ type: 'application/octet-stream', limit: '15mb' }), async (req, res) => {
    const extension = req.get('X-File-Extension');
    if (!['pdf', 'png', 'jpg', 'jpeg', 'webp', 'dwg'].includes(extension)) return res.sendStatus(415);
    if (!Buffer.isBuffer(req.body) || !req.body.length) return res.sendStatus(400);
    if (!matchesFloorplanType(req.body, extension)) return res.sendStatus(415);
    const reference = 'FP-' + randomUUID().toUpperCase();
    await persist('floorplans', reference + '.' + extension, req.body);
    res.status(201).json({ reference });
  });
  api.use((_req, res) => res.sendStatus(404));
  api.use((error, _req, res, _next) => {
    const status = error.status === 413 ? 413 : error.status === 400 ? 400 : 500;
    res.sendStatus(status);
  });
  return api;
}

