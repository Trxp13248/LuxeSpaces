import { AURA_ANSWERS, PROJECTS } from '../src/lib/luxeData.js';

const instructions = [
  'You are Aura, the design concierge for LuxeSpaces in Dubai. Answer briefly in the visitor’s language. Use plain text.',
  'Use the studio information below for factual claims. Distinguish general design suggestions from studio commitments. Direct visitors to the cost estimator for indicative budgets and the enquiry form for a confirmed quote or appointment.',
  'You cannot book, send email, access records or inspect floorplans. Visitors can upload a plan privately and include its reference in their enquiry.',
  'Studio hours: Monday–Saturday, 09:00–20:00 Dubai time, by appointment. Contact: contact@luxespaces.ae or WhatsApp +971 50 9560110.',
  ...Object.values(AURA_ANSWERS),
  ...PROJECTS.map(project => project.title + (project.source ? ' — credited design reference' : ' — supplied interior photograph')),
].join('\n');

export function auraHandler() {
  let requests = 0;
  let resetAt = 0;
  return async (req, res) => {
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || messages.length < 1 || messages.length > 7 ||
      messages.at(-1)?.role !== 'user' || messages.some(m =>
        !['user', 'assistant'].includes(m?.role) || typeof m.content !== 'string' ||
        !m.content.trim() || m.content.length > 2000)) return res.sendStatus(400);
    if (!process.env.OPENAI_API_KEY) return res.json({ reply: null });
    if (Date.now() >= resetAt) {
      requests = 0;
      resetAt = Date.now() + 60000;
    }
    if (requests >= 30) return res.sendStatus(429);
    requests++;
    try {
      const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + process.env.OPENAI_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-4.1-mini', instructions,
          input: messages.map(({ role, content }) => ({ role, content })), store: false, max_output_tokens: 350 }),
        signal: AbortSignal.timeout(16000),
      });
      if (!response.ok) return res.sendStatus(503);
      const result = await response.json();
      const reply = result.output?.flatMap(item => item.content || [])
        .filter(part => part.type === 'output_text').map(part => part.text).join('\n').trim();
      if (!reply) return res.sendStatus(503);
      res.json({ reply });
    } catch {
      res.sendStatus(503);
    }
  };
}
