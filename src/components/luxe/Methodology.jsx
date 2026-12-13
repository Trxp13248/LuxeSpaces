import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { METHODOLOGY } from '@/lib/luxeData';

export default function Methodology() {
  return (
    <section id="methodology" className="relative border-t border-midnight-line/70 py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow">Our Architectural Process</p>
          <h2 className="mt-4 font-serif text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-alabaster">
            A clear process from the first brief to final handover.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px bg-midnight-line sm:grid-cols-2 xl:grid-cols-4">
          {METHODOLOGY.map((step, i) => (
            <motion.article
              key={step.step}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-midnight-elevated p-7 transition-colors duration-500 hover:bg-midnight-subtle"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] bg-champagne/25 transition-colors duration-500 group-hover:bg-champagne" />
              <p className="font-serif text-4xl text-gold/25 transition-colors duration-500 group-hover:text-gold/50">
                {step.step}
              </p>
              <h3 className="mt-6 font-serif text-xl leading-snug text-alabaster">{step.title}</h3>
              <p className="mt-1.5 font-sans text-[9px] uppercase tracking-[0.2em] text-gold/80">
                {step.subtitle}
              </p>
              <p className="mt-4 font-sans text-[13px] leading-relaxed text-ash">{step.body}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-5 border border-midnight-line bg-midnight-elevated/60 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-champagne/25 text-gold">
            <Compass className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="font-serif text-lg text-alabaster">Comprehensive Spatial Monograph</p>
            <p className="mt-1 font-sans text-[13px] leading-relaxed text-ash">
              Every project concludes with a leather-bound, archivist-certified architectural record —
              drawings, material provenance and care schedules included.
            </p>
          </div>
          <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-gold">
            Standard issue · DIN A2
          </p>
        </div>
      </div>
    </section>
  );
}