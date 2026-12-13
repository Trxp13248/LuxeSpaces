import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { CURRENCIES } from '@/lib/currency';
import { NAV_LINKS } from '@/lib/luxeData';
import { useLuxe } from '@/lib/LuxeContext';

export default function Navbar() {
  const { currency, setCurrency, soundOn, setSoundOn, openBooking, playClick } = useLuxe();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cycleCurrency = () => {
    const index = CURRENCIES.findIndex((c) => c.code === currency);
    const next = CURRENCIES[(index + 1) % CURRENCIES.length];
    setCurrency(next.code);
    playClick();
  };

  const handleLink = () => {
    setMenuOpen(false);
    playClick();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 h-20 border-b transition-colors duration-500 ${
        scrolled
          ? 'bg-midnight/90 backdrop-blur-xl border-champagne/15'
          : 'bg-midnight/60 backdrop-blur-md border-champagne/10'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-5 sm:px-8">
        {/* Wordmark */}
        <a href="#top" onClick={handleLink} className="group flex flex-col leading-none" aria-label="LuxeSpaces Studio — home">
          <span className="font-serif text-lg sm:text-xl tracking-[0.18em] text-alabaster">
            LUXESPACES
          </span>
          <span className="mt-1 font-sans text-[8px] uppercase tracking-[0.52em] text-gold/80 transition-colors group-hover:text-gold">
            Studio
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={playClick}
              className="group relative font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ash transition-colors hover:text-champagne"
            >
              {link.label}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-champagne transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setSoundOn((v) => !v);
            }}
            aria-label={soundOn ? 'Disable interface sound' : 'Enable interface sound'}
            aria-pressed={soundOn}
            className="hidden sm:flex h-10 w-10 items-center justify-center border border-midnight-line text-ash transition-colors hover:border-champagne/40 hover:text-gold"
          >
            {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={cycleCurrency}
            aria-label={`Currency: ${currency}. Change currency`}
            className="flex h-10 items-center gap-1.5 border border-midnight-line px-3 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-alabaster transition-colors hover:border-champagne/40"
          >
            {currency}
            <ChevronDown className="h-3 w-3 text-gold" />
          </button>

          <button
            type="button"
            onClick={() => openBooking()}
            className="hidden md:inline-flex h-10 items-center bg-champagne px-5 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-terracotta"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen((v) => !v);
              playClick();
            }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center border border-midnight-line text-alabaster transition-colors hover:border-champagne/40 lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="max-h-[calc(100dvh-9rem)] overflow-y-auto border-b border-champagne/10 bg-midnight backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col px-6 py-6" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLink}
                  className="border-b border-midnight-line py-4 font-serif text-2xl text-alabaster"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => { setMenuOpen(false); openBooking(); }}
                  className="flex-1 bg-champagne px-5 py-3.5 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink"
                >
                  Book Consultation
                </button>
                <button
                  type="button"
                  onClick={() => setSoundOn((v) => !v)}
                  aria-label={soundOn ? 'Disable interface sound' : 'Enable interface sound'}
                  className="flex h-12 w-12 items-center justify-center border border-midnight-line text-gold"
                >
                  {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}