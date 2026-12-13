import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, STUDIOS } from '@/lib/luxeData';
import { useLuxe } from '@/lib/LuxeContext';

const LEGAL = {
  privacy: {
    title: 'Privacy & Discretion',
    body: 'LuxeSpaces collects only the details you submit through the consultation brief — name, contact, property location and project intent — and uses them solely to respond to your inquiry and prepare a proposal. Nothing is sold, syndicated or shared with third parties. Commission records, drawings and photography are held under client confidentiality indefinitely and released only on written instruction.',
  },
  terms: {
    title: 'Terms of Engagement',
    body: 'Estimates produced by the Investment Estimator are indicative brackets, not offers; a fixed proposal is issued only after a site survey and material selection. Consultations are held by appointment and may be rescheduled with 48 hours notice. All drawings, renderings and written methodologies remain the intellectual property of LuxeSpaces Studio until assignment at project handover.',
  },
};

export default function Footer() {
  const { openBooking, playClick } = useLuxe();
  const [legal, setLegal] = useState(null);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-midnight-line bg-midnight-deepest">
      <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl tracking-[0.18em] text-alabaster">LUXESPACES</span>
              <span className="mt-1.5 font-sans text-[8px] uppercase tracking-[0.52em] text-gold/80">
                Studio
              </span>
            </div>
            <p className="mt-5 max-w-xs font-sans text-[13px] leading-relaxed text-ash">
              A private interior architecture practice designing residences and hospitality spaces with
              careful planning and lasting comfort.
            </p>
            <button
              type="button"
              onClick={() => openBooking()}
              className="group mt-6 inline-flex items-center gap-2 border-b border-champagne/40 pb-1 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:border-champagne"
            >
              Book a private consultation
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="field-label">Studio</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={playClick}
                    className="font-sans text-[13px] text-ash transition-colors hover:text-alabaster"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-5">
            <p className="field-label">Studio</p>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {STUDIOS.map((studio) => (
                <div key={studio.city}>
                  <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-gold">
                    {studio.city}
                  </p>
                  {studio.lines.map((line) => (
                    <p key={line} className="mt-1.5 font-sans text-[12px] leading-relaxed text-ash">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-midnight-line pt-5">
              <a
                href="mailto:contact@luxespaces.ae"
                className="font-sans text-[12px] text-alabaster transition-colors hover:text-gold"
              >
                contact@luxespaces.ae
              </a>
              <a
                href="tel:+971509560110"
                className="font-sans text-[12px] text-alabaster transition-colors hover:text-gold"
              >
                +971 50 9560110
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-midnight-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[10.5px] uppercase tracking-[0.16em] text-ash/70">
            © {year} LuxeSpaces Studio · All rights reserved
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegal('privacy')}
              className="font-sans text-[10.5px] uppercase tracking-[0.16em] text-ash/70 transition-colors hover:text-gold"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setLegal('terms')}
              className="font-sans text-[10.5px] uppercase tracking-[0.16em] text-ash/70 transition-colors hover:text-gold"
            >
              Terms
            </button>
            <a
              href="#top"
              className="font-sans text-[10.5px] uppercase tracking-[0.16em] text-ash/70 transition-colors hover:text-gold"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>

      {legal && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/45 p-5 backdrop-blur-md"
          onClick={() => setLegal(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={LEGAL[legal].title}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border border-champagne/20 bg-midnight-elevated p-7"
          >
            <p className="font-serif text-2xl text-alabaster">{LEGAL[legal].title}</p>
            <p className="mt-4 font-sans text-[13px] leading-relaxed text-ash">{LEGAL[legal].body}</p>
            <button
              type="button"
              onClick={() => setLegal(null)}
              className="mt-6 bg-champagne px-5 py-3 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-terracotta"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}