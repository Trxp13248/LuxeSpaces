import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X, ArrowUpRight, Clock } from 'lucide-react';

const WHATSAPP_NUMBER = '971509560110';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello LuxeSpaces, I would like to inquire about a custom interior commission.'
)}`;

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-[calc(88px+env(safe-area-inset-bottom))] left-4 z-50 sm:left-6 lg:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-[72px] left-0 w-[calc(100vw-2rem)] max-w-[288px] rounded-xl border border-champagne/20 bg-midnight-elevated p-4 shadow-2xl"
            role="dialog"
            aria-label="WhatsApp direct concierge"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/30 font-serif text-sm text-gold">
                  A
                </div>
                <div>
                  <p className="font-sans text-[11.5px] font-semibold leading-tight text-alabaster">
                    Connect with Principal Architect
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-sans text-[10px] text-ash">
                    <Clock className="h-2.5 w-2.5" />
                    Typically replies within 15 minutes
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp concierge"
                className="text-ash transition-colors hover:text-alabaster"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3 rounded-lg bg-midnight/70 px-3 py-2.5">
              <p className="font-sans text-[11.5px] leading-relaxed text-ash">
                Good afternoon. Share your property and intent, and I will advise on next steps
                personally.
              </p>
            </div>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 flex items-center justify-between gap-2 rounded-lg bg-[#25D366] px-3.5 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-[#052e16] transition-opacity hover:opacity-90"
            >
              Open WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="mt-2.5 text-center font-sans text-[9px] uppercase tracking-[0.16em] text-ash/60">
              Mon–Sat · 09:00–20:00 GST
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close WhatsApp concierge' : 'Open WhatsApp concierge'}
        aria-expanded={open}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.4)] transition-transform duration-300 hover:scale-110"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="absolute right-0 top-0 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] animate-aura-pulse" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#25D366] bg-alabaster" />
        </span>
      </button>
    </div>
  );
}