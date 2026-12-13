import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { useLuxe } from '@/lib/LuxeContext';

export default function ProjectDrawer({ project, onClose }) {
  const { openBooking } = useLuxe();

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex justify-end bg-ink/45 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.aside
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — project details`}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 240 }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex h-full w-full max-w-full flex-col overflow-y-auto border-l border-champagne/15 bg-midnight sm:max-w-[680px]"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-midnight-line bg-midnight/95 px-5 py-4 backdrop-blur-xl sm:px-8">
            <div>
              <p className="font-sans text-[9px] uppercase tracking-[0.24em] text-gold">
                {project.source ? 'Design reference' : project.category}
              </p>
              <p className="mt-1 font-serif text-lg text-alabaster">{project.title}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="flex h-11 w-11 items-center justify-center border border-midnight-line text-alabaster transition-colors hover:border-champagne/50 hover:text-gold"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="aspect-[3/2] w-full bg-midnight-elevated">
            <Image src={project.image} alt={project.alt} className="h-full w-full" fittingType="fit" />
          </div>

          <div className="px-5 py-8 sm:px-8">
            <h2 className="mt-3 font-serif text-3xl leading-tight text-alabaster sm:text-4xl">
              {project.title}
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-ash">{project.summary}</p>

            {project.source && (
              <p className="mt-4 text-sm text-ash">
                Photo by <a className="text-gold underline" href={project.source} target="_blank" rel="noreferrer">{project.credit}</a> on Unsplash.
              </p>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                openBooking({
                  note: `Interested in a project inspired by ${project.title}.`,
                });
              }}
              className="group mt-9 inline-flex w-full items-center justify-between gap-3 bg-champagne px-6 py-4 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-terracotta"
            >
              Commission something similar
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.aside>
      </motion.div>
    </AnimatePresence>
  );
}