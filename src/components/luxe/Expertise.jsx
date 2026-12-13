import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Quote } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { EXPERTISE, IMAGES, TESTIMONIALS } from '@/lib/luxeData';

export default function Expertise() {
  const [open, setOpen] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="services" className="border-t border-midnight-line py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Material image */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] overflow-hidden border border-midnight-line">
                <Image
                  src={IMAGES.material}
                  alt="Macro study of Calacatta Viola marble, patinated brass and smoked oak"
                  className="h-full w-full"
                  fittingType="fill"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-gold">
                    Material Study No. 07
                  </p>
                  <p className="mt-2 font-serif text-lg leading-snug text-alabaster">
                    Calacatta Viola · patinated brass · smoked French oak
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow">Expertise</p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-alabaster">
              Four disciplines, held under one roof.
            </h2>
            <p className="mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-ash">
              We do not broker work to third parties. Architecture, joinery, curation and site
              supervision are directed by our architectural team from first survey to final handover.
            </p>

            <div className="mt-10 border-t border-midnight-line">
              {EXPERTISE.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.title} className="border-b border-midnight-line">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-5 py-6 text-left transition-colors hover:text-gold"
                    >
                      <span className="w-6 font-mono text-[11px] text-gold/70">{item.index}</span>
                      <span className="flex-1 font-serif text-xl text-alabaster sm:text-2xl">
                        {item.title}
                      </span>
                      <span className="text-gold">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pl-11">
                            <p className="max-w-xl font-sans text-[13.5px] leading-relaxed text-ash">
                              {item.body}
                            </p>
                            <ul className="mt-4 flex flex-wrap gap-2">
                              {item.points.map((point) => (
                                <li
                                  key={point}
                                  className="border border-champagne/20 px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.12em] text-gold/90"
                                >
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Testimonial */}
            <div className="mt-12 border border-midnight-line bg-midnight-elevated/60 p-6 sm:p-8">
              <Quote className="h-5 w-5 text-gold/60" />
              <div className="relative mt-4 min-h-[112px] sm:min-h-[96px]">
                <AnimatePresence mode="wait">
                  <motion.figure
                    key={quoteIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                  >
                    <blockquote className="font-serif text-lg leading-relaxed text-alabaster/95 sm:text-xl">
                      “{TESTIMONIALS[quoteIndex].quote}”
                    </blockquote>
                    <figcaption className="mt-4 font-sans text-[10px] uppercase tracking-[0.2em] text-ash">
                      {TESTIMONIALS[quoteIndex].name} · {TESTIMONIALS[quoteIndex].role}
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>
              <div className="mt-5 flex items-center gap-1.5">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setQuoteIndex(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    className={`h-1 transition-all duration-300 ${
                      i === quoteIndex ? 'w-7 bg-champagne' : 'w-3 bg-ash/40 hover:bg-ash/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}