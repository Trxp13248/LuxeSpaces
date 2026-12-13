import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Lock, MapPin } from 'lucide-react';
import { STUDIOS } from '@/lib/luxeData';
import { useLuxe } from '@/lib/LuxeContext';

const FUNNEL = [
  { step: '01', title: 'Property & Timeline', body: 'Where the commission sits and when you wish to begin.' },
  { step: '02', title: 'Spatial Aesthetics', body: 'Select the atmospheres that belong in your residence.' },
  { step: '03', title: 'Contact & Walkthrough', body: 'A private slot with the studio director, by encrypted channel.' },
];

export default function ConciergeSection() {
  const { openBooking, estimateSeed } = useLuxe();

  return (
    <section id="concierge" className="border-t border-midnight-line py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left */}
          <div className="lg:col-span-5">
            <p className="eyebrow">Private Client Inquiry</p>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05] tracking-[-0.02em] text-alabaster">
              Commission a Sanctuary
            </h2>
            <p className="mt-5 max-w-md font-sans text-[15px] leading-relaxed text-ash">
              We accept a strictly limited number of international commissions each calendar year to
              preserve uncompromised quality and complete executive immersion. Begin with a
              ninety-second brief; the studio director responds personally.
            </p>

            <div className="mt-10 space-y-3">
              {STUDIOS.map((studio) => (
                <div
                  key={studio.city}
                  className="group flex items-start gap-4 border border-midnight-line bg-midnight-elevated/50 p-5 transition-colors hover:border-champagne/30"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" />
                  <div>
                    <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-gold">
                      {studio.city}
                    </p>
                    {studio.lines.map((line) => (
                      <p key={line} className="mt-1 font-sans text-[13px] leading-relaxed text-alabaster/85">
                        {line}
                      </p>
                    ))}
                    <p className="mt-1.5 font-sans text-[10px] uppercase tracking-[0.16em] text-ash/70">
                      {studio.hours}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — funnel entry */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-midnight-line bg-midnight-elevated p-6 sm:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-champagne/10 blur-[90px]"
              />
              <div className="relative">
                <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-gold">
                  Request Private Consultation
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-alabaster sm:text-3xl">
                  Three steps. Ninety seconds. Total discretion.
                </h3>
                <p className="mt-3 max-w-lg font-sans text-[13.5px] leading-relaxed text-ash">
                  Submit preliminary credentials and our studio director will respond via encrypted
                  channel within 24 hours.
                </p>

                <ul className="mt-8 divide-y divide-midnight-line border-y border-midnight-line">
                  {FUNNEL.map((item) => (
                    <li key={item.step} className="flex gap-4 py-4">
                      <span className="font-mono text-[11px] text-gold/70">{item.step}</span>
                      <div>
                        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-alabaster">
                          {item.title}
                        </p>
                        <p className="mt-1 font-sans text-[12.5px] leading-relaxed text-ash">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <AnimatePresence>
                  {estimateSeed?.note && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-5 border border-champagne/25 bg-champagne/5 px-4 py-3 font-sans text-[12px] leading-relaxed text-gold">
                        Estimate held from your last session. It will be attached to your inquiry.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => openBooking(estimateSeed)}
                  className="group mt-7 inline-flex w-full items-center justify-between gap-3 bg-champagne px-6 py-4 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-midnight transition-colors hover:bg-terracotta"
                >
                  Begin private consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                <p className="mt-4 flex items-center gap-2 font-sans text-[11px] text-ash">
                  <Lock className="h-3 w-3" />
                  White-glove NDA confidentiality assured upon inquiry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}