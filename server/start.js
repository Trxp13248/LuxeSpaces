import express from 'express';
import { access, mkdir, realpath, writeFile, unlink } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { rateLimit } from 'express-rate-limit';
import { fileURLToPath } from 'node:url';
import { studioApi } from './api.js';

const app = express();
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
await access(path.join(dist, 'index.html'));
if (process.env.NODE_ENV === 'production') {
  for (const name of ['RESEND_API_KEY', 'STUDIO_EMAIL_FROM', 'STUDIO_EMAIL_TO', 'STUDIO_DATA_DIR']) {
    if (!process.env[name]?.trim()) throw new Error('Missing production setting: ' + name);
  }
  const directory = process.env.STUDIO_DATA_DIR;
  if (!path.isAbsolute(directory)) throw new Error('STUDIO_DATA_DIR must be absolute');
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
  const privatePath = await realpath(directory);
  const relative = path.relative(root, privatePath);
  if (!(relative.startsWith('..' + path.sep) || relative === '..' || path.isAbsolute(relative))) {
    throw new Error('Use a private storage volume outside the application');
  }
  const probe = path.join(privatePath, '.startup-' + randomUUID());
  await writeFile(probe, '', { flag: 'wx', mode: 0o600 });
  await unlink(probe);
}
app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
  });
  next();
});
if (process.env.TRUSTED_PROXY_IPS) app.set('trust proxy', process.env.TRUSTED_PROXY_IPS);
app.get('/healthz', (_req, res) => res.set('Cache-Control', 'no-store').json({ status: 'ok' }));
for (const [route, limit] of [['consultation', 6], ['floorplans', 6], ['aura', 30]]) {
  app.post('/api/' + route, rateLimit({
    windowMs: 10 * 60 * 1000,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
  }));
}
app.use('/api', studioApi());
app.use('/assets', express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y' }));
app.use(express.static(dist));
app.get('/{*path}', (req, res) => {
  if (!req.accepts('html') || req.path.includes('.')) return res.sendStatus(404);
  res.sendFile('index.html', { root: dist });
});
const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log('LuxeSpaces listening on port', port));
