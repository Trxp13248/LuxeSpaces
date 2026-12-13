import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Moon, Star, Sun } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { IMAGES, STATS } from '@/lib/luxeData';
import { useLuxe } from '@/lib/LuxeContext';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const { openBooking, playClick } = useLuxe();
  const [mood, setMood] = useState('evening');
  const evening = mood === 'evening';

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24">
      {/* ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-24 h-[420px] w-[420px] rounded-full opacity-40 blur-[130px] transition-colors duration-1000"
        style={{ background: evening ? '#E2875D' : '#F5C4A8' }}
      />
      <div aria-hidden className="pointer-events-none absolute right-0 top-[40%] h-[360px] w-[360px] rounded-full bg-terracotta/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Copy */}
          <div className="lg:col-span-6 xl:col-span-5">
            <motion.div initial="hidden" animate="show" variants={fadeUp} custom={0}>
              <div className="inline-flex items-center gap-3 border border-champagne/30 bg-champagne/5 px-3 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-champagne animate-aura-pulse" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-champagne" />
                </span>
                <p className="eyebrow">2026 Global Design Commission</p>
              </div>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={1}
              className="mt-7 font-serif text-[clamp(2.6rem,6.2vw,5.1rem)] font-normal leading-[1.03] tracking-[-0.02em] text-alabaster"
            >
              Architecture shaped by{' '}
              <em className="italic text-gold">proportion</em>, light &amp; intention.
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={2}
              className="mt-7 max-w-xl font-sans text-[15px] leading-relaxed text-ash sm:text-base"
            >
              LuxeSpaces is a private interior architecture practice based in Dubai, designing
              residences for clients who value comfort, privacy and thoughtful detail. We
              accept a limited number of projects each year.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={3}
              className="mt-9 flex flex-col items-stretch gap-3 sm:items-start xl:flex-row xl:items-center"
            >
              <button
                type="button"
                onClick={() => openBooking()}
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap bg-champagne px-6 py-4 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-terracotta"
              >
                Commission an Interior
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <a
                href="#portfolio"
                onClick={playClick}
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap border border-midnight-line px-6 py-4 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-alabaster transition-colors duration-300 hover:border-champagne/50 hover:text-gold"
              >
                Explore Case Studies
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={4}
              className="mt-12 border-t border-midnight-line pt-7"
            >
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="field-label">Primary Enclave</p>
                  <p className="mt-2 font-serif text-lg text-alabaster">Dubai · United Arab Emirates</p>
                </div>
                <div>
                  <p className="field-label">Representation</p>
                  <p className="mt-2 font-serif text-lg text-alabaster">Private Patrons &amp; Family Offices</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Feature image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6 xl:col-span-6 xl:col-start-7"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-champagne/15 sm:aspect-[5/5] lg:aspect-[4/5]">
              <Image
                src={IMAGES.hero}
                alt="Penthouse salon at dusk overlooking the city skyline, marble floors and smoked oak panelling"
                className="absolute inset-0 h-full w-full"
                fittingType="fill"
              />
              <div
                aria-hidden
                className="absolute inset-0 transition-all duration-1000"
                style={{
                  background: evening
                    ? 'linear-gradient(160deg, rgba(7,13,24,0.10) 0%, rgba(226,135,93,0.30) 45%, rgba(7,13,24,0.94) 100%)'
                    : 'linear-gradient(160deg, rgba(7,13,24,0.05) 0%, rgba(7,13,24,0.28) 45%, rgba(7,13,24,0.90) 100%)',
                }}
              />
              {evening && (
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(circle_at_60%_38%,rgba(245,196,168,0.42),transparent_58%)]"
                />
              )}

              {/* Atelier badge */}
              <div className="absolute left-5 top-5 border border-champagne/20 bg-midnight/90 px-3 py-2 backdrop-blur-sm">
                <p className="font-sans text-[9px] font-bold uppercase tracking-[0.24em] text-champagne">
                  Studio No. 894
                </p>
              </div>

              {/* Honor card */}
              <div className="absolute bottom-5 right-5 max-w-[240px] border border-champagne/20 bg-midnight/90 p-4 backdrop-blur-md">
                <div className="flex items-center gap-1.5">
                  <Star className="h-3 w-3 fill-gold text-gold" />
                  <p className="font-sans text-[9px] font-bold uppercase tracking-[0.22em] text-champagne">
                    AD100 Honoree
                  </p>
                </div>
                <p className="mt-2 font-serif text-lg leading-tight text-alabaster">Architectural Masterclass</p>
                <p className="mt-1 font-sans text-[11px] leading-snug text-ash">
                  Private commissions worldwide
                </p>
              </div>
            </div>

            {/* Mood toggle */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-ash">Ambient Mood</p>
              <div
                role="group"
                aria-label="Hero ambient mood"
                className="inline-flex items-center border border-midnight-line bg-midnight-elevated p-1"
              >
                <button
                  type="button"
                  onClick={() => {
                    setMood('day');
                    playClick();
                  }}
                  aria-pressed={!evening}
                  className={`inline-flex items-center gap-2 px-4 py-2 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                    !evening ? 'bg-champagne text-ink' : 'text-ash hover:text-alabaster'
                  }`}
                >
                  <Sun className="h-3 w-3" /> Daylight Natural
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMood('evening');
                    playClick();
                  }}
                  aria-pressed={evening}
                  className={`inline-flex items-center gap-2 px-4 py-2 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                    evening ? 'bg-champagne text-ink' : 'text-ash hover:text-alabaster'
                  }`}
                >
                  <Moon className="h-3 w-3" /> Evening Warm Cove
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-midnight-line border-t border-midnight-line sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-20">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 px-0 py-6 sm:px-8 sm:first:pl-0">
              <span className="font-serif text-4xl text-gold sm:text-5xl">{stat.value}</span>
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-ash">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}