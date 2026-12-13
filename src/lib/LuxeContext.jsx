import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const LuxeContext = createContext(null);

export function LuxeProvider({ children }) {
  const [currency, setCurrency] = useState('AED');
  const [soundOn, setSoundOn] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [estimateSeed, setEstimateSeed] = useState(null);
  const audioCtxRef = useRef(null);

  const playClick = useCallback(() => {
    if (!soundOn) return;
    try {
      if (!audioCtxRef.current) {
        const Ctx = window.AudioContext || Reflect.get(window, 'webkitAudioContext');
        if (!Ctx) return;
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1180, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(760, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch {
      /* audio unavailable — silent by design */
    }
  }, [soundOn]);

  const openBooking = useCallback(
    (seed = null) => {
      setEstimateSeed(seed);
      setBookingOpen(true);
      playClick();
    },
    [playClick]
  );

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  // Lock page scroll while the booking drawer is open
  useEffect(() => {
    if (bookingOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = original;
      };
    }
    return undefined;
  }, [bookingOpen]);

  const value = {
    currency,
    setCurrency,
    soundOn,
    setSoundOn,
    playClick,
    bookingOpen,
    openBooking,
    closeBooking,
    estimateSeed,
    setEstimateSeed,
  };

  return <LuxeContext.Provider value={value}>{children}</LuxeContext.Provider>;
}

export function useLuxe() {
  const ctx = useContext(LuxeContext);
  if (!ctx) throw new Error('useLuxe must be used within LuxeProvider');
  return ctx;
}
