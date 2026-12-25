'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlackHoleCanvas from './BlackHoleCanvas';
import Dashboard, { type DashView } from './Dashboard';
import { useApp } from '@/lib/store';

/**
 * The pinned, scrubbed scroll story.
 *
 *   0–20%   headline and button above the black hole
 *   20–45%  headline fades up, the hole grows
 *   45–70%  the hole sinks, the dashboard rises out of the horizon
 *            (tilted 18°, flattening to 0°, lit from above by the disk)
 *   70–100% sidebar slides in, then the main panel, then the right panel,
 *           and the "New" card lights up
 */
export default function HeroScroll() {
  const { t } = useApp();
  const rootRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const dashRef = useRef<HTMLDivElement>(null);
  const sideRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const newRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [view, setView] = useState<DashView>('sens');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
          },
        },
      });

      /* 20–45%: headline fades up */
      tl.to(headRef.current, { y: -80, opacity: 0, duration: 0.16 }, 0.18);
      tl.to(cueRef.current, { opacity: 0, duration: 0.08 }, 0.14);

      /* 45–70%: dashboard rises out of the horizon, tilted 18° → flat */
      tl.fromTo(
        dashRef.current,
        { opacity: 0, yPercent: 60, rotateX: 18 },
        { opacity: 1, yPercent: 0, rotateX: 0, duration: 0.26 },
        0.44,
      );

      /* 70–100%: sidebar, then main panel, then right panel */
      tl.fromTo(sideRef.current, { opacity: 0, x: -36 }, { opacity: 1, x: 0, duration: 0.12 }, 0.68);
      tl.fromTo(mainRef.current, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.12 }, 0.76);
      tl.fromTo(rightRef.current, { opacity: 0, x: 36 }, { opacity: 1, x: 0, duration: 0.12 }, 0.84);
      tl.fromTo(
        newRef.current,
        { boxShadow: '0 0 0 0 rgba(229,139,255,0)', borderColor: 'rgba(180,160,255,.16)' },
        {
          boxShadow: '0 0 44px 0 rgba(229,139,255,.45)',
          borderColor: 'rgba(229,139,255,.7)',
          duration: 0.1,
        },
        0.9,
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="bh-track" id="story" aria-label="FearSensiZ in a black hole">
      <div className="bh-stage">
        <BlackHoleCanvas progressRef={progressRef} />

        <div ref={headRef} className="bh-head">
          <span className="pill mx-auto mb-5 w-fit">
            <span className="glow-dot" aria-hidden="true" />
            {t('hero.eyebrow')}
          </span>
          <h1 className="font-display text-[clamp(36px,7.5vw,86px)] font-bold leading-[1.02] tracking-tight text-balance">
            Every aim has gravity
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[clamp(15px,1.6vw,19px)] text-muted">
            Scroll to pull your sensitivity out of the black hole.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/finder" className="btn btn-primary h-12 px-6 text-[15px]">
              {t('hero.get')}
            </Link>
            <Link href="/how" className="btn btn-ghost h-12 px-6 text-[15px]">
              {t('nav.how')}
            </Link>
          </div>
        </div>

        <div ref={cueRef} className="pointer-events-none absolute bottom-7 left-1/2 z-[2] -translate-x-1/2 text-center">
          <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-dim">Scroll</div>
          <div className="mx-auto mt-2 h-8 w-px bg-gradient-to-b from-orchid to-transparent" />
        </div>

        <div ref={dashRef} className="bh-dash">
          <Dashboard
            view={view}
            onView={setView}
            sideRef={sideRef}
            mainRef={mainRef}
            rightRef={rightRef}
            newRef={newRef}
          />
        </div>
      </div>
    </section>
  );
}
