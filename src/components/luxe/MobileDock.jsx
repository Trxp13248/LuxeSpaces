import { CalendarCheck, Calculator, Images } from 'lucide-react';
import { useLuxe } from '@/lib/LuxeContext';

export default function MobileDock() {
  const { openBooking, playClick } = useLuxe();

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 flex h-[calc(4rem+env(safe-area-inset-bottom))] pb-[env(safe-area-inset-bottom)] border-t border-champagne/15 bg-midnight/95 backdrop-blur-xl lg:hidden"
    >
      <a
        href="#portfolio"
        onClick={playClick}
        className="flex flex-1 flex-col items-center justify-center gap-1 text-ash transition-colors hover:text-champagne"
      >
        <Images className="h-4 w-4" />
        <span className="font-sans text-[9px] uppercase tracking-[0.14em]">Portfolio</span>
      </a>
      <a
        href="#estimator"
        onClick={playClick}
        className="flex flex-1 flex-col items-center justify-center gap-1 border-x border-midnight-line text-ash transition-colors hover:text-champagne"
      >
        <Calculator className="h-4 w-4" />
        <span className="font-sans text-[9px] uppercase tracking-[0.14em]">Estimate</span>
      </a>
      <button
        type="button"
        onClick={() => openBooking()}
        className="flex flex-1 flex-col items-center justify-center gap-1 bg-champagne text-ink"
      >
        <CalendarCheck className="h-4 w-4" />
        <span className="font-sans text-[9px] font-bold uppercase tracking-[0.14em]">Book</span>
      </button>
    </nav>
  );
}