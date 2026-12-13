import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Paperclip, Sparkles, X } from 'lucide-react';
import { AURA_ANSWERS, AURA_FALLBACK, AURA_PROMPTS } from '@/lib/luxeData';

const WELCOME =
  'I’m Aura, the LuxeSpaces concierge. Ask me about your layout or budget, or upload a floorplan for the studio to review.';

const SCHEDULING =
  'Consultations are held by appointment at our Dubai studio, or on site for commissions within the Emirates and internationally. Use the consultation form to share your project details and preferred meeting time. The studio will contact you to confirm.';

function answerFor(text) {
  const q = text.toLowerCase();
  if (/(estimate|budget|cost|price|invest)/.test(q)) return AURA_ANSWERS['Estimate my project investment'];
  if (/(penthouse|portfolio|browse|archive|residential|project)/.test(q))
    return AURA_ANSWERS['Browse residential penthouses'];
  if (/(material|procur|finish|stone|marble|craft)/.test(q))
    return AURA_ANSWERS['Our procurement & materiality process'];
  if (/(book|schedule|walkthrough|consult|meeting|appointment)/.test(q)) return SCHEDULING;
  return AURA_FALLBACK;
}

export default function AuraChat({ open, setOpen, hidden = false }) {
  const [messages, setMessages] = useState([{ id: 'welcome', role: 'bot', text: WELCOME, full: WELCOME }]);
  const [typingId, setTypingId] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [input, setInput] = useState('');
  const [attachment, setAttachment] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const scrollRef = useRef(null);
  const fileRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (!typingId) return undefined;
    const timer = setInterval(() => {
      setMessages((prev) => {
        const index = prev.findIndex((m) => m.id === typingId);
        if (index === -1) return prev;
        const message = prev[index];
        if (message.text.length >= message.full.length) {
          clearInterval(timer);
          setTypingId(null);
          return prev;
        }
        const next = [...prev];
        next[index] = { ...message, text: message.full.slice(0, message.text.length + 3) };
        return next;
      });
    }, 14);
    return () => clearInterval(timer);
  }, [typingId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typingId, open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (open && !hidden) document.getElementById('aura-conversation')?.focus();
  }, [open, hidden]);

  const send = async (raw) => {
    const text = (raw ?? input).trim();
    if (waiting || typingId || uploading || (!text && !attachment)) return;
    let composed = text;
    if (attachment) {
      composed = `${text ? `${text} ` : ''}[Floorplan attached: ${attachment.name}]`;
    }
    const stamp = Date.now();
    setMessages(prev => [...prev, { id: `u-${stamp}`, role: 'user', text: composed, full: composed, private: Boolean(attachment) }]);
    setInput('');
    setAttachment(null);
    setUploadError('');
    let reply;
    if (attachment) {
      reply = `Floorplan uploaded. Include reference ${attachment.reference} in your consultation enquiry so the studio can find it for review while it’s available.`;
    } else {
      setWaiting(true);
      const history = messages.filter(m => m.id !== 'welcome' && !m.private).slice(-6)
        .map(m => ({ role: m.role === 'bot' ? 'assistant' : 'user', content: m.full.slice(0, 2000) }));
      try {
        const response = await fetch('/api/aura', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: [...history, { role: 'user', content: text }] }),
          signal: AbortSignal.timeout(20000),
        });
        if (response.ok) reply = (await response.json()).reply;
      } catch {
        // The studio guide remains available if the model is offline.
      } finally {
        setWaiting(false);
      }
      if (!reply) reply = answerFor(text);
    }
    setMessages(prev => [...prev, { id: `b-${stamp}`, role: 'bot', text: '', full: reply, private: Boolean(attachment) }]);
    setTypingId(`b-${stamp}`);
  };

  const onFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      setUploadError('Please attach a file under 15 MB.');
      return;
    }
    setUploading(true);
    setUploadError('');
    try {
      const response = await fetch('/api/floorplans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream', 'X-File-Extension': file.name.split('.').pop().toLowerCase() },
        body: file,
      });
      if (!response.ok) throw new Error('Upload failed');
      const res = await response.json();
      setAttachment({ name: file.name, reference: res.reference });
    } catch {
      setUploadError('That file could not be attached. Please try another.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const autoGrow = (el) => {
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
  };

  return (
    <>
      <AnimatePresence>
        {open && !hidden && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 28 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            id="aura-conversation" role="dialog" tabIndex={-1}
            aria-label="Aura studio concierge"
            className="fixed bottom-4 right-4 z-[60] flex h-[min(580px,calc(100dvh-11rem-env(safe-area-inset-bottom)))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-champagne/20 bg-midnight shadow-2xl sm:right-6 sm:w-[420px] lg:bottom-6 lg:h-[min(580px,calc(100dvh-7rem))]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-champagne/15 bg-midnight-elevated px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-gold" />
                <div>
                  <p className="font-sans text-[12px] font-semibold leading-tight text-alabaster">
                    Aura · Studio concierge
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 font-sans text-[9.5px] uppercase tracking-[0.16em] text-ash">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                    Design enquiries & floorplans
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Aura assistant"
                className="flex h-9 w-9 items-center justify-center text-ash transition-colors hover:text-alabaster"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Thread */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] whitespace-pre-line rounded-xl px-3.5 py-2.5 font-sans text-[12.5px] leading-relaxed ${
                      message.role === 'user'
                        ? 'bg-champagne text-ink'
                        : 'border border-midnight-line bg-midnight-elevated text-alabaster/90'
                    }`}
                  >
                    {message.text}
                    {typingId === message.id && (
                      <span className="ml-0.5 inline-block h-3 w-[2px] animate-caret bg-champagne align-middle" />
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="space-y-2 pt-1">
                  {AURA_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => send(prompt)}
                      className="block w-full rounded-full border border-champagne/25 px-3.5 py-2 text-left font-sans text-[11.5px] text-gold/90 transition-colors hover:border-champagne hover:bg-champagne/10"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
              {waiting && <p role="status" className="text-xs text-gold">Aura is considering your question…</p>}
            </div>

            {/* Composer */}
            <div className="border-t border-midnight-line bg-midnight-elevated px-3 py-3">
              {attachment && (
                <div className="mb-2 flex items-center justify-between gap-2 rounded-md border border-champagne/25 bg-champagne/5 px-2.5 py-1.5">
                  <span className="truncate font-sans text-[10.5px] text-gold">{attachment.name}</span>
                  <button
                    type="button"
                    onClick={() => setAttachment(null)}
                    aria-label="Remove attachment"
                    className="text-gold/70 hover:text-gold"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
              {uploadError && (
                <p className="mb-2 font-sans text-[10.5px] text-[#F0876A]">{uploadError}</p>
              )}
              <div className="flex items-end gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.dwg"
                  onChange={onFile}
                  className="hidden"
                  aria-label="Choose a floorplan file"
                />
                <textarea
                  ref={textareaRef}
                  value={input}
                  rows={1}
                  onChange={(e) => {
                    setInput(e.target.value);
                    autoGrow(e.target);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  placeholder="Ask about budgets, materials or a walkthrough…"
                  aria-label="Message Aura"
                  maxLength={2000}
                  className="max-h-24 min-h-[40px] flex-1 resize-none border border-midnight-line bg-midnight px-3 py-2.5 font-sans text-base text-alabaster placeholder:text-ash/50 focus:border-champagne/50 focus:outline-none sm:text-[12.5px]"
                />
                <button
                  type="button"
                  onClick={() => send()}
                  aria-label="Send message"
                  disabled={waiting || Boolean(typingId) || uploading || (!input.trim() && !attachment)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center bg-champagne text-ink transition-colors hover:bg-terracotta disabled:opacity-50"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={waiting || uploading || Boolean(typingId)}
                  className="floorplan-button floorplan-upload"
                >
                  <Paperclip className="h-4 w-4" aria-hidden="true" />
                  {uploading ? 'Uploading…' : 'Upload a floorplan'}
                </button>
                <span className="text-[11px] text-ash">PDF, image or DWG · 15 MB max</span>
              </div>
              <p className="mt-3 font-sans text-[10px] leading-snug text-ash">
                Plans are stored temporarily for studio review. Send yours to get an enquiry reference.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close AI design concierge' : 'Open AI design concierge'}
        aria-controls="aura-conversation" aria-expanded={open}
        className="assistant-trigger"
      >
        Ask Aura about your project or share a floorplan
      </button>
      {!open && !hidden && (
        <button className="floating-aura" type="button" aria-label="Open Aura studio concierge" aria-controls="aura-conversation" aria-expanded={false} onClick={() => setOpen(true)}>
          <Sparkles size={18} aria-hidden="true" />
          <span>Ask Aura</span>
        </button>
      )}
    </>
  );
}

