import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { ESTIMATE_BASELINE, GRADES, SCOPES } from '@/lib/luxeData';
import { convert, formatCompact } from '@/lib/currency';
import { useLuxe } from '@/lib/LuxeContext';

const STEPS = [
  { id: 1, label: 'Project type', hint: 'What would you like to change?' },
  { id: 2, label: 'Interior area', hint: 'How large is the space?' },
  { id: 3, label: 'Finish level', hint: 'What level of detail would you like?' },
];

const furnishing = SCOPES.find(scope => scope.id === 'ffe');
const custom = GRADES.find(grade => grade.id === 'artisanal');

export default function Estimator() {
  const { currency, openBooking, playClick } = useLuxe();
  const [step, setStep] = useState(1);
  const [scopeId, setScopeId] = useState(furnishing.id);
  const [area, setArea] = useState(0);
  const [gradeId, setGradeId] = useState('signature');

  const scope = SCOPES.find((s) => s.id === scopeId);
  const grade = GRADES.find((g) => g.id === gradeId);

  const result = useMemo(() => {
    const areaFactor = area / ESTIMATE_BASELINE.area;
    const base = (ESTIMATE_BASELINE.costAed / convert(1, 'AED')) * areaFactor * scope.costFactor * (grade.multiplier / custom.multiplier);
    const durationFactor = (scope.durationFactor / furnishing.durationFactor) * (grade.durationFactor / custom.durationFactor);
    const weeks = Math.max(1, Math.round(ESTIMATE_BASELINE.weeks * areaFactor * durationFactor));
    return { base, low: base * 0.9, high: base * 1.15, weeks };
  }, [area, scope, grade]);

  const seed = area > 0 ? {
    note: `Project estimate: ${scope.label} · ${area.toLocaleString('en-US')} sq ft · ${grade.label}. Estimated budget: ${formatCompact(result.low, currency)} – ${formatCompact(result.high, currency)}.`,
    scope: scope.label,
    area_sqft: area,
    finish_grade: grade.label,
    estimate_low: result.low,
    estimate_high: result.high,
  } : { scope: scope.label };

  return (
    <section id="estimator" className="border-t border-midnight-line py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Project planning</p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-alabaster">
              Estimate your project budget
            </h2>
          </div>
          <p className="max-w-sm font-sans text-[13px] leading-relaxed text-ash">
            Use this range to plan your budget. After the walkthrough, the studio prepares a
            fixed-price proposal based on the site conditions and your choice of materials.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px bg-midnight-line lg:grid-cols-12">
          {/* Step rail */}
          <div className="min-w-0 bg-midnight-elevated px-3 py-2 sm:p-8 lg:col-span-4">
            <div className="flex gap-2 lg:flex-col lg:gap-0">
              {STEPS.map((s) => {
                const isActive = step === s.id;
                const isDone = step > s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStep(s.id)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`flex min-w-0 flex-1 flex-col items-center gap-1 border-b border-midnight-line py-2 text-center transition-colors sm:flex-row sm:gap-3 sm:py-4 sm:text-left lg:flex-none ${
                      isActive ? 'text-alabaster' : 'text-ash hover:text-alabaster'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-[10px] ${
                        isActive
                          ? 'border-champagne bg-champagne text-ink'
                          : isDone
                            ? 'border-champagne/40 text-gold'
                            : 'border-midnight-line text-ash'
                      }`}
                    >
                      {isDone ? <Check className="h-3 w-3" /> : String(s.id).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="block font-sans text-[10px] font-semibold sm:uppercase sm:tracking-[0.18em]">
                        {s.label}
                      </span>
                      <span className="mt-0.5 hidden font-sans text-[11px] text-ash/80 sm:block">{s.hint}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 hidden border border-champagne/15 bg-midnight p-5 lg:block">
              <p className="field-label">Your selections</p>
              <ul className="mt-3 space-y-2 font-sans text-[12px] text-ash">
                <li className="flex justify-between gap-3">
                  <span>Project type</span>
                  <span className="text-right text-alabaster">{scope.label}</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Interior area</span>
                  <span className="text-alabaster">{area.toLocaleString('en-US')} sq ft</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Finish level</span>
                  <span className="text-right text-alabaster">{grade.label}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Step content */}
          <div className="min-w-0 bg-midnight-elevated p-3 sm:p-8 lg:col-span-8">
            <div className="sm:min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {step === 1 && (
                    <fieldset>
                      <legend className="field-label">01 — Choose your project type</legend>
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {SCOPES.map((s) => {
                          const isActive = scopeId === s.id;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => {
                                setScopeId(s.id);
                                playClick();
                              }}
                              aria-pressed={isActive}
                              className={`flex h-full flex-col border p-4 text-left transition-colors duration-300 ${
                                isActive
                                  ? 'border-champagne bg-champagne/10'
                                  : 'border-midnight-line hover:border-champagne/40'
                              }`}
                            >
                              <span
                                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                  isActive ? 'border-champagne' : 'border-ash/50'
                                }`}
                              >
                                {isActive && <span className="h-2 w-2 rounded-full bg-champagne" />}
                              </span>
                              <span className="mt-3 font-serif text-base leading-snug text-alabaster">
                                {s.label}
                              </span>
                              <span className="mt-2 font-sans text-[11.5px] leading-relaxed text-ash">
                                {s.note}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  )}

                  {step === 2 && (
                    <div>
                      <label htmlFor="area" className="field-label">
                        02 — Set your indoor floor area
                      </label>
                      <div className="mt-5 flex items-end justify-between gap-4">
                        <p className="font-serif text-5xl text-alabaster">
                          {area.toLocaleString('en-US')}
                          <span className="ml-2 font-sans text-xs uppercase tracking-[0.18em] text-ash">
                            sq ft
                          </span>
                        </p>
                        <p className="pb-1 font-sans text-[11px] uppercase tracking-[0.16em] text-ash">
                          {Math.round(area * 0.0929).toLocaleString('en-US')} m²
                        </p>
                      </div>
                      <input
                        id="area"
                        type="range"
                        min={0}
                        max={10000}
                        step={10}
                        value={area}
                        onChange={(e) => setArea(Number(e.target.value))}
                        className="luxe-range mt-6"
                        aria-valuetext={`${area} square feet`}
                      />
                      <div className="mt-3 flex justify-between font-sans text-[10px] uppercase tracking-[0.16em] text-ash/70">
                        <span>0</span>
                        <span>5,000</span>
                        <span>10,000</span>
                      </div>
                      <p className="mt-8 max-w-lg font-sans text-[13px] leading-relaxed text-ash">
                        Enter the area of the indoor rooms served by heating or air conditioning.
                        The studio prices terraces, garages and building service rooms separately after a site survey.
                      </p>
                    </div>
                  )}

                  {step === 3 && (
                    <fieldset>
                      <legend className="field-label">03 — Choose your finish level</legend>
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {GRADES.map((g) => {
                          const isActive = gradeId === g.id;
                          return (
                            <button
                              key={g.id}
                              type="button"
                              onClick={() => {
                                setGradeId(g.id);
                                playClick();
                              }}
                              aria-pressed={isActive}
                              className={`flex h-full flex-col border p-4 text-left transition-colors duration-300 ${
                                isActive
                                  ? 'border-champagne bg-champagne/10'
                                  : 'border-midnight-line hover:border-champagne/40'
                              }`}
                            >
                              <span
                                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                  isActive ? 'border-champagne' : 'border-ash/50'
                                }`}
                              >
                                {isActive && <span className="h-2 w-2 rounded-full bg-champagne" />}
                              </span>
                              <span className="mt-3 font-serif text-base leading-snug text-alabaster">
                                {g.label}
                              </span>
                              <span className="mt-2 font-sans text-[11.5px] leading-relaxed text-ash">
                                {g.note}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Live output */}
            <div className="mt-8 border-t border-midnight-line pt-6">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="field-label">Estimated project cost</p>
                  {area > 0 ? (
                    <>
                      <AnimatePresence mode="popLayout">
                        <motion.p
                          key={`${result.low}-${result.high}-${currency}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className="mt-2 font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] leading-none text-gold"
                        >
                          {formatCompact(result.base, currency)}
                        </motion.p>
                      </AnimatePresence>
                      <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.16em] text-ash">
                        Budget range · {formatCompact(result.low, currency)} – {formatCompact(result.high, currency)}
                      </p>
                      <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.16em] text-ash">
                        Estimated time to completion · {result.weeks} {result.weeks === 1 ? 'week' : 'weeks'}
                      </p>
                    </>
                  ) : (
                    <p className="mt-2 text-sm text-ash">Select an area above 0 sq ft to see an estimate.</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => openBooking(seed)}
                  className="group inline-flex items-center justify-center gap-3 bg-champagne px-6 py-4 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-terracotta"
                >
                  {area > 0 ? 'Request a consultation with this estimate' : 'Request a consultation'}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
              <div className="mt-6 flex items-center gap-2">
                {STEPS.map((s) => (
                  <span
                    key={s.id}
                    className={`h-px flex-1 transition-colors duration-300 ${
                      step >= s.id ? 'bg-champagne' : 'bg-midnight-line'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep((v) => Math.max(1, v - 1))}
                  disabled={step === 1}
                  className="font-sans text-[10px] uppercase tracking-[0.18em] text-ash transition-colors hover:text-alabaster disabled:opacity-30"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => setStep((v) => Math.min(3, v + 1))}
                  disabled={step === 3}
                  className="font-sans text-[10px] uppercase tracking-[0.18em] text-gold transition-colors hover:text-terracotta disabled:opacity-30"
                >
                  Next step →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
