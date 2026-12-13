import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import BeforeAfter from '@/components/luxe/BeforeAfter';
import ProjectDrawer from '@/components/luxe/ProjectDrawer';
import { CATEGORIES, FEATURED_TRANSFORMATION, PROJECTS } from '@/lib/luxeData';
import { useLuxe } from '@/lib/LuxeContext';

const SPAN_RATIO = {
  'md:col-span-7': 'aspect-[16/11]',
  'md:col-span-6': 'aspect-[4/3]',
  'md:col-span-5': 'aspect-[4/5]',
};

function ProjectCard({ project, onOpen }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`group col-span-12 ${project.span ?? ''}`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${project.title} details`}
        className="block w-full text-left"
      >
        <div className="relative overflow-hidden border border-midnight-line transition-colors duration-500 group-hover:border-champagne/35">
          <div
            className={`relative w-full overflow-hidden ${
              SPAN_RATIO[project.span] ?? 'aspect-[4/3]'
            }`}
          >
            <Image
              src={project.image}
              alt={project.alt}
              className="h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
              fittingType="fill"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/95 via-midnight/60 to-transparent transition-opacity duration-500" />
          </div>

          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
            <span className="border border-champagne/40 bg-ink/70 px-2.5 py-1 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-champagne backdrop-blur-sm">
              {project.category}
            </span>
            {project.source && <span className="bg-champagne px-2.5 py-1 font-sans text-[9px] font-bold uppercase tracking-[0.16em] text-ink">Design reference</span>}
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <h3 className="mt-2 font-serif text-2xl leading-snug text-alabaster sm:text-[28px]">
              {project.title}
            </h3>
            <p className="mt-2.5 line-clamp-3 max-w-md font-sans text-[12.5px] leading-relaxed text-ash">
              {project.summary}
            </p>
            <div className="mt-5 flex justify-end">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-champagne/40 text-champagne transition-all duration-300 group-hover:border-champagne group-hover:bg-champagne group-hover:text-ink">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export default function Portfolio() {
  const { playClick } = useLuxe();
  const [active, setActive] = useState('All');
  const [openProject, setOpenProject] = useState(null);

  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="relative border-t border-midnight-line py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Selected Portfolio</p>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.02em] text-alabaster">
              Selected Works
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = active === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActive(category);
                    playClick();
                  }}
                  className={`px-4 py-2.5 font-sans text-[9.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive
                      ? 'bg-champagne text-ink'
                      : 'border border-midnight-line text-ash hover:border-champagne/40 hover:text-alabaster'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured transformation */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <BeforeAfter
              before={FEATURED_TRANSFORMATION.before}
              after={FEATURED_TRANSFORMATION.after}
              label={FEATURED_TRANSFORMATION.label}
            />
          </div>
          <div className="lg:col-span-5 lg:pl-6">
            <p className="eyebrow">Shell to Sanctuary</p>
            <h3 className="mt-4 font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-alabaster">
              A commission is a rebuild of how a room behaves.
            </h3>
            <p className="mt-4 font-sans text-sm leading-relaxed text-ash">
              Drag the handle to move between the raw concrete shell we received and the completed
              villa. Every intervention — the structural opening, the acoustic lining, the cove
              ceiling — was resolved before a single material was ordered.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-10 bg-champagne/50" />
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-ash">
                {FEATURED_TRANSFORMATION.label}
              </p>
            </div>
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="mt-16 grid grid-cols-12 gap-x-8 gap-y-10">
          <AnimatePresence mode="sync">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={() => {
                  playClick();
                  setOpenProject(project);
                }}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center font-serif text-xl text-ash">
            No commissions in this category yet — the archive is updated quarterly.
          </p>
        )}
      </div>

      <AnimatePresence>
        {openProject && <ProjectDrawer project={openProject} onClose={() => setOpenProject(null)} />}
      </AnimatePresence>
    </section>
  );
}
