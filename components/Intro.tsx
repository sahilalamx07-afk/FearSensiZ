'use client';

import { useEffect, useState } from 'react';

/**
 * Short boot screen: the wordmark over a black-hole glow. Auto-dismisses,
 * click or Esc skips, and it never shows under prefers-reduced-motion.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setGone(true);
      onDone();
      return;
    }
    const t = setTimeout(() => setLeaving(true), 1300);
    return () => clearTimeout(t);
  }, [onDone]);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => {
      setGone(true);
      onDone();
    }, 600);
    return () => clearTimeout(t);
  }, [leaving, onDone]);

  useEffect(() => {
    if (gone) return;
    const skip = () => setLeaving(true);
    window.addEventListener('keydown', skip, { once: true });
    return () => window.removeEventListener('keydown', skip);
  }, [gone]);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => setLeaving(true)}
      className={`fixed inset-0 z-[100] grid cursor-pointer place-items-center bg-[#07050F] transition-opacity duration-500 ${
        leaving ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(229,139,255,.55) 0%, rgba(124,77,255,.35) 32%, transparent 66%)',
        }}
      />
      <div className="relative text-center">
        <div className="font-display text-[clamp(28px,7vw,54px)] font-extrabold tracking-[0.06em]">
          FEARSENSI<span className="text-orchid">Z</span>
        </div>
        <div className="mt-3 text-[11px] tracking-[0.34em] text-muted">FREE FIRE INDIA · MAX</div>
        <div className="mt-6 text-[10px] tracking-[0.2em] text-dim">Tap to skip</div>
      </div>
    </div>
  );
}
