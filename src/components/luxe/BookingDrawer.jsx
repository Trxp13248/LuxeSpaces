import StudioContactLinks from './StudioContactLinks';
import StudioCrest from './StudioCrest';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Loader2, Lock, X } from 'lucide-react';
import { getConsultationAvailability, submitConsultation } from '@/components/luxe/consultationClient';
import { TIMELINES } from '@/lib/luxeData';
import { formatCompact } from '@/lib/currency';
import { useLuxe } from '@/lib/LuxeContext';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function BookingDrawer() {
  const { bookingOpen, closeBooking, estimateSeed, currency } = useLuxe();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [reference, setReference] = useState('');
  const [emailAccepted, setEmailAccepted] = useState(false);
  const [form, setForm] = useState({
    location: '',
    timeline: '',
    notes: '',
    aesthetics: [],
    name: '',
    email: '',
    phone: '',
    date: '',
    slot: '',
  });
  const [showErrors, setShowErrors] = useState(false);

  const [availability, setAvailability] = useState(null);
  const [availabilityError, setAvailabilityError] = useState(false);
  const [availabilityVersion, setAvailabilityVersion] = useState(0);
  const times = availability?.find(day => day.date === form.date)?.times ?? [];

  useEffect(() => {
    if (!bookingOpen || step !== 2 || reference) return;
    const request = new AbortController();
    setAvailabilityError(false);
    setAvailability(null);
    getConsultationAvailability(request.signal).then(days => {
      if (request.signal.aborted) return;
      setAvailability(days);
      setForm(previous => {
        const selected = days.find(day => day.date === previous.date);
        if (!selected?.times.length) return { ...previous, date: '', slot: '' };
        return selected.times.includes(previous.slot) ? previous : { ...previous, slot: '' };
      });
    }).catch(() => {
      if (!request.signal.aborted) setAvailabilityError(true);
    });
    return () => request.abort();
  }, [bookingOpen, step, reference, availabilityVersion]);

  useEffect(() => {
    if (!bookingOpen) return undefined;
    setShowErrors(false);
    setServerError('');
    const onKey = (e) => e.key === 'Escape' && closeBooking();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [bookingOpen, closeBooking]);

  useEffect(() => {
    if (bookingOpen && estimateSeed?.note) {
      setForm((f) => (f.notes ? f : { ...f, notes: estimateSeed.note }));
    }
  }, [bookingOpen, estimateSeed]);

  const errors = {
    location: form.location.trim() ? '' : 'A property location is required.',
    timeline: form.timeline ? '' : 'Please select a timeline.',

    name: form.name.trim() ? '' : 'Your name is required.',
    email: EMAIL_RE.test(form.email.trim()) ? '' : 'Enter a valid email address.',
    date: form.date ? '' : 'Choose a preferred date.',
    slot: times.includes(form.slot) ? '' : 'Choose a preferred time.',
  };

  const stepFields = {
    1: ['location', 'timeline'],
    2: ['name', 'email', 'date', 'slot'],
  };

  const stepValid = stepFields[step].every((key) => !errors[key]);
  const allValid = Object.values(errors).every((v) => !v);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const next = () => {
    if (!stepValid) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setStep((s) => Math.min(2, s + 1));
  };

  const submit = async () => {
    if (!allValid) {
      setShowErrors(true);
      return;
    }
    setSubmitting(true);
    setServerError('');
    try {
      const selectedScopeSummary = [
        'Scope: ' + (estimateSeed?.scope || 'Interior design consultation'),
        estimateSeed?.area_sqft ? `${estimateSeed.area_sqft} sq.ft` : '',
        estimateSeed?.finish_grade || '',
        `Timeline: ${form.timeline}`,
        `Preferred meeting: ${form.date} ${form.slot} GST`,
        form.notes.trim(),
      ].filter(Boolean).join('\n');
      const { reference, emailAccepted } = await submitConsultation({
        full_name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        preferred_location: form.location.trim() || 'Client Preferred Location',
        project_scope: selectedScopeSummary,
        consultation_date: form.date,
        consultation_time: form.slot,
        budget_bracket: estimateSeed?.estimate_low
          ? `${formatCompact(estimateSeed.estimate_low, currency)} – ${formatCompact(estimateSeed.estimate_high, currency)} (${currency})` : '',
        estimated_sqft: estimateSeed?.area_sqft,
        status: 'new',
      });
      setReference(reference);
      setEmailAccepted(emailAccepted);
    } catch (e) {
      setServerError(e?.message || 'We could not save your consultation request. Please try again.');
      if (e?.status === 409 || e?.status === 422) {
        update('slot', '');
        setAvailabilityVersion(version => version + 1);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const restart = () => {
    setReference('');
    setStep(1);
    setForm({
      location: '',
      timeline: '',
      notes: '',
      aesthetics: [],
      name: '',
      email: '',
      phone: '',
      date: '',
      slot: '',
    });
    closeBooking();
  };

  const fieldError = (key) => (showErrors && errors[key] ? errors[key] : '');

  return (
    <AnimatePresence>
      {bookingOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex justify-end bg-ink/45 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeBooking}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 240 }}
            onClick={(e) => e.stopPropagation()}
            className="booking-drawer relative flex h-full w-full flex-col overflow-y-auto border-l border-champagne/15 bg-midnight sm:max-w-[720px]"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 border-b border-midnight-line bg-midnight/95 px-5 py-5 backdrop-blur-xl sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="booking-brand flex items-center gap-2 font-sans text-[9px] uppercase tracking-[0.24em] text-gold">
                    <StudioCrest />
                    Private Consultation
                  </p>
                  <h2 id="booking-title" className="mt-1.5 font-serif text-2xl text-alabaster">
                    {reference ? 'Inquiry Lodged' : 'Commission a Sanctuary'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeBooking}
                  aria-label="Close consultation"
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-midnight-line text-alabaster transition-colors hover:border-champagne/50 hover:text-gold"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {!reference && (
                <div className="mt-5 flex items-center gap-2">
                  {[1, 2].map((s) => (
                    <span
                      key={s}
                      className={`h-px flex-1 transition-colors duration-300 ${
                        step >= s ? 'bg-champagne' : 'bg-midnight-line'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {reference ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-champagne/40 text-gold">
                  <Check className="h-6 w-6" />
                </div>
                <p className="mt-6 max-w-full break-all font-sans text-[10px] uppercase tracking-[0.24em] text-gold">
                  Reference {reference}
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-alabaster">
                  Consultation Request Received.
                </h3>
                <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-ash">
                  {emailAccepted ? 'Your enquiry receipt is on its way. The studio will confirm your appointment separately.' : 'Your enquiry is saved. We could not confirm that your receipt was sent. Please keep your reference.'}
                </p>
                <div className="mt-8 w-full max-w-md border border-midnight-line bg-midnight-elevated p-5 text-left">
                  <p className="field-label">Summary</p>
                  <dl className="mt-3 space-y-2 font-sans text-[12.5px]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-ash">Location</dt>
                      <dd className="text-right text-alabaster">{form.location}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ash">Timeline</dt>
                      <dd className="text-right text-alabaster">{form.timeline}</dd>
                    </div>

                    {estimateSeed?.estimate_low ? (
                      <div className="flex justify-between gap-4">
                        <dt className="text-ash">Estimate held</dt>
                        <dd className="text-right text-gold">
                          {formatCompact(estimateSeed.estimate_low, currency)} –{' '}
                          {formatCompact(estimateSeed.estimate_high, currency)}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                </div>
                <button
                  type="button"
                  onClick={restart}
                  className="mt-8 bg-champagne px-7 py-4 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-terracotta"
                >
                  Return to the studio
                </button>
              </div>
            ) : (
              <div className="flex-1 px-5 py-8 sm:px-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.3 }}
                  >
                    {step === 1 && (
                      <div>
                        <p className="field-label">Step 01 · Property &amp; timeline</p>
                        <h3 className="mt-3 font-serif text-2xl text-alabaster">Where are we working?</h3>

                        {estimateSeed?.note && (
                          <p className="mt-5 border border-champagne/25 bg-champagne/5 px-4 py-3 font-sans text-[12px] leading-relaxed text-gold">
                            {estimateSeed.note}
                          </p>
                        )}

                        <div className="mt-6 space-y-5">
                          <div>
                            <label htmlFor="location" className="field-label">
                              Property location
                            </label>
                            <input
                              id="location"
                              type="text"
                              value={form.location}
                              onChange={(e) => update('location', e.target.value)}
                              placeholder="e.g. Palm Jumeirah, Dubai"
                              aria-invalid={Boolean(fieldError('location'))}
                              className="field-input mt-2"
                            />
                            {fieldError('location') && (
                              <p className="mt-1.5 font-sans text-[11px] text-[#F0876A]">{fieldError('location')}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="timeline" className="field-label">
                              Project timeline
                            </label>
                            <select
                              id="timeline"
                              value={form.timeline}
                              onChange={(e) => update('timeline', e.target.value)}
                              aria-invalid={Boolean(fieldError('timeline'))}
                              className="field-input mt-2 appearance-none"
                            >
                              <option value="">Select a timeline</option>
                              {TIMELINES.map((t) => (
                                <option key={t} value={t} className="bg-midnight">
                                  {t}
                                </option>
                              ))}
                            </select>
                            {fieldError('timeline') && (
                              <p className="mt-1.5 font-sans text-[11px] text-[#F0876A]">{fieldError('timeline')}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="notes" className="field-label">
                              Spatial vision (optional)
                            </label>
                            <textarea
                              id="notes"
                              rows={4}
                              value={form.notes}
                              onChange={(e) => update('notes', e.target.value)}
                              placeholder="Square footage, structural state and the atmosphere you are seeking."
                              className="field-input mt-2 resize-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div>
                        <p className="field-label">Step 02 · Contact &amp; walkthrough</p>
                        <h3 className="mt-3 font-serif text-2xl text-alabaster">When shall we meet?</h3>

                        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="name" className="field-label">
                              Full name
                            </label>
                            <input
                              id="name"
                              type="text"
                              value={form.name}
                              onChange={(e) => update('name', e.target.value)}
                              placeholder="Sterling Vance"
                              aria-invalid={Boolean(fieldError('name'))}
                              className="field-input mt-2"
                            />
                            {fieldError('name') && (
                              <p className="mt-1.5 font-sans text-[11px] text-[#F0876A]">{fieldError('name')}</p>
                            )}
                          </div>
                          <div>
                            <label htmlFor="email" className="field-label">
                              Direct email
                            </label>
                            <input
                              id="email"
                              type="email"
                              value={form.email}
                              onChange={(e) => update('email', e.target.value)}
                              placeholder="vancesterling@email.com"
                              aria-invalid={Boolean(fieldError('email'))}
                              className="field-input mt-2"
                            />
                            {fieldError('email') && (
                              <p className="mt-1.5 font-sans text-[11px] text-[#F0876A]">{fieldError('email')}</p>
                            )}
                          </div>
                          <div className="sm:col-span-2">
                            <label htmlFor="phone" className="field-label">
                              Telephone (optional)
                            </label>
                            <input
                              id="phone"
                              type="tel"
                              value={form.phone}
                              onChange={(e) => update('phone', e.target.value)}
                              placeholder="+971 50 000 0000"
                              className="field-input mt-2"
                            />
                          </div>
                        </div>

                        <div className="mt-7">
                          <p className="field-label">Preferred walkthrough date</p>
                          <div className="walkthrough-dates mt-3 flex snap-x gap-2 overflow-x-auto pb-2">
                            {availability?.map(({ date: iso, times: dayTimes }) => {
                              const d = new Date(iso + 'T00:00:00Z');
                              const active = form.date === iso;
                              return (
                                <button
                                  key={iso}
                                  type="button"
                                  onClick={() => {
                                    setForm(previous => ({ ...previous, date: iso, slot: '' }));
                                    setServerError('');
                                  }}
                                  aria-pressed={active}
                                  disabled={!dayTimes.length}
                                  className={`flex min-w-[64px] shrink-0 snap-start flex-col items-center border px-3 py-2.5 transition-colors disabled:opacity-40 ${
                                    active
                                      ? 'border-champagne bg-champagne text-ink'
                                      : 'border-midnight-line text-alabaster hover:border-champagne/40'
                                  }`}
                                >
                                  <span className="font-sans text-[9px] uppercase tracking-[0.14em]">
                                    {d.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' })}
                                  </span>
                                  <span className="mt-1 font-serif text-lg leading-none">{d.getUTCDate()}</span>
                                  <span className="mt-1 font-sans text-[8px] uppercase tracking-[0.12em]">
                                    {d.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' })}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                          {availabilityError ? (
                            <button type="button" className="text-sm text-champagne underline" onClick={() => setAvailabilityVersion(version => version + 1)}>Couldn’t load dates. Try again</button>
                          ) : !availability ? (
                            <p role="status" className="text-sm text-ash">Loading available dates…</p>
                          ) : availability.every(day => !day.times.length) && (
                            <p className="text-sm text-ash">All listed dates are taken. Contact the studio for more options.</p>
                          )}
                          {fieldError('date') && (
                            <p className="mt-1 font-sans text-[11px] text-[#F0876A]">{fieldError('date')}</p>
                          )}

                          <p id="consultation-time-label" className="field-label mt-5">Preferred time (Dubai time)</p>
                          {times.length ? (
                            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-labelledby="consultation-time-label">
                              {times.map(time => (
                                <button
                                  key={time}
                                  type="button"
                                  aria-pressed={form.slot === time}
                                  onClick={() => {
                                    update('slot', time);
                                    setServerError('');
                                  }}
                                  className={`px-4 py-2.5 font-sans text-[11px] tracking-[0.12em] transition-colors ${
                                    form.slot === time
                                      ? 'bg-champagne text-ink'
                                      : 'border border-midnight-line text-ash hover:border-champagne/40 hover:text-alabaster'
                                  }`}
                                >
                                  {time}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <p className="mt-2 text-sm text-ash">{form.date ? 'Checking available times…' : 'Choose a date first.'}</p>
                          )}
                          {fieldError('slot') && (
                            <p className="mt-1 font-sans text-[11px] text-[#F0876A]">{fieldError('slot')}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {serverError && (
                  <p className="mt-6 border border-[#F0876A]/30 bg-[#F0876A]/5 px-4 py-3 font-sans text-[12px] text-[#F0876A]">
                    {serverError}
                  </p>
                )}

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-midnight-line pt-6">
                  <button
                    type="button"
                    onClick={() => (step === 1 ? closeBooking() : setStep((s) => s - 1))}
                    className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.18em] text-ash transition-colors hover:text-alabaster"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {step === 1 ? 'Cancel' : 'Back'}
                  </button>

                  {step < 2 ? (
                    <button
                      type="button"
                      onClick={next}
                      className="group inline-flex items-center gap-3 bg-champagne px-6 py-3.5 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-terracotta"
                    >
                      Continue
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={submit}
                      disabled={submitting}
                      className="group inline-flex items-center gap-3 bg-champagne px-6 py-3.5 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-terracotta disabled:opacity-60"
                    >
                      {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                      {submitting ? 'Lodging inquiry' : 'Request consultation'}
                      {!submitting && (
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      )}
                    </button>
                  )}
                </div>

                <p className="mt-5 flex items-center gap-2 font-sans text-[10.5px] text-ash">
                  <Lock className="h-3 w-3" /> White-glove NDA confidentiality assured upon inquiry.
                </p>
              </div>
            )}
            <div className="px-6 pb-6 sm:px-8"><StudioContactLinks /></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


