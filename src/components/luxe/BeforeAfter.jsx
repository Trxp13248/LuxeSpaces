import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function BeforeAfter({ before, after, label }) {
  const position = useRef(50);
  const drag = useRef(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const setPosition = (element, next) => {
    position.current = Math.min(100, Math.max(0, next));
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rounded = Math.round(position.current);
      element.style.setProperty('--comparison-shift', `${position.current - 100}%`);
      element.setAttribute('aria-valuenow', String(rounded));
      element.setAttribute('aria-valuetext', `${rounded} percent bare shell`);
    });
  };

  const updateDrag = event => {
    const active = drag.current;
    if (active?.pointerId !== event.pointerId) return;
    setPosition(event.currentTarget, (event.clientX - active.left) / active.width * 100);
  };

  const startDrag = event => {
    if (drag.current || event.button !== 0) return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    if (!width) return;
    drag.current = { pointerId: event.pointerId, left, width };
    event.currentTarget.setPointerCapture(event.pointerId);
    updateDrag(event);
  };

  const stopDrag = event => {
    if (drag.current?.pointerId !== event.pointerId) return;
    if (event.type === 'pointerup') updateDrag(event);
    drag.current = null;
  };

  return (
    <div
      className="relative aspect-[3/2] w-full cursor-ew-resize select-none overflow-hidden border border-champagne/15 touch-pan-y"
      onPointerDown={startDrag}
      onPointerMove={updateDrag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      onLostPointerCapture={stopDrag}
      role="slider"
      tabIndex={0}
      aria-label="Before and after comparison slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={50}
      aria-valuetext="50 percent bare shell"
      onKeyDown={(e) => {
        const next = {
          ArrowLeft: position.current - 4,
          ArrowRight: position.current + 4,
          Home: 0,
          End: 100,
        };
        if (!Object.hasOwn(next, e.key)) return;
        e.preventDefault();
        setPosition(e.currentTarget, next[e.key]);
      }}
    >
      {/* After (base layer) */}
      <img
        src={after}
        loading="lazy"
        decoding="async"
        alt={`${label} — finished interior`}
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      {/* Counter-translate the photo so the crop moves while the photo stays aligned. */}
      <div className="absolute inset-0 overflow-hidden" style={{ transform: 'translate3d(var(--comparison-shift, -50%), 0, 0)' }}>
        <div className="absolute inset-0" style={{ transform: 'translate3d(calc(-1 * var(--comparison-shift, -50%)), 0, 0)' }}>
          <img
            src={before}
            loading="lazy"
            decoding="async"
            alt={`${label} — bare shell before works`}
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-midnight/20" />
        </div>
      </div>

      {/* Labels */}
      <div className="pointer-events-none absolute bottom-4 left-4 border border-alabaster/25 bg-midnight/70 px-2.5 py-1 backdrop-blur-sm">
        <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-alabaster">
          Bare Shell
        </span>
      </div>
      <div className="pointer-events-none absolute bottom-4 right-4 border border-champagne/40 bg-midnight/70 px-2.5 py-1 backdrop-blur-sm">
        <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
          Finished Sanctuary
        </span>
      </div>

      {/* Divider + handle */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ transform: 'translate3d(var(--comparison-shift, -50%), 0, 0)' }}
      >
        <div className="absolute inset-y-0 left-full w-px bg-champagne shadow-[0_0_18px_rgba(245,196,168,0.65)]" />
        <div className="absolute left-full top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-champagne text-ink">
          <span className="flex items-center gap-0.5">
            <ArrowUpRight className="h-3.5 w-3.5 rotate-180" />
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
