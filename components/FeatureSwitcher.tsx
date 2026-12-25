'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Dashboard, { type DashView } from './Dashboard';
import { useApp } from '@/lib/store';

const FEATURES: Array<{
  view: DashView;
  n: string;
  title: string;
  desc: string;
  href: string;
  cta: string;
}> = [
  {
    view: 'phones',
    n: '01',
    title: 'Find your phone',
    desc: 'Type a model, pick a suggestion, get its own sensitivity. 1,575 phones in the database, and any other name is estimated from its specs.',
    href: '/finder',
    cta: 'nav.find',
  },
  {
    view: 'sens',
    n: '02',
    title: 'Sensitivity',
    desc: 'Six sliders on the real 0–200 scale, a fire button under 50%, DPI on and DPI off values side by side.',
    href: '/sens',
    cta: 'nav.sens',
  },
  {
    view: 'fps',
    n: '03',
    title: 'FPS Boost',
    desc: 'Pick a target FPS and graphics preset, and the site tells you what your phone can actually hold.',
    href: '/fps',
    cta: 'nav.fps',
  },
  {
    view: 'guide',
    n: '04',
    title: 'How it works',
    desc: 'Screen size, refresh rate, power tier and one fixed scope ladder. Change a spec and the numbers move with it.',
    href: '/how',
    cta: 'nav.how',
  },
];

/** After the pin: feature sections, each one switching the dashboard view. */
export default function FeatureSwitcher() {
  const { t } = useApp();
  const [view, setView] = useState<DashView>('phones');

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-feature]'));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setView(e.target.getAttribute('data-feature') as DashView);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="features" className="relative mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-28">
      <div className="mb-12 max-w-2xl">
        <div className="kicker">Features</div>
        <h2 className="mt-4 font-display text-[clamp(28px,4.4vw,46px)] font-semibold text-balance">
          {t('dash.title')}
        </h2>
        <p className="mt-3 text-muted">{t('dash.sub')}</p>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-14">
        <div>
          {FEATURES.map((f) => (
            <article
              key={f.view}
              data-feature={f.view}
              className="flex min-h-[62vh] flex-col justify-center border-b border-[rgba(180,160,255,.1)] py-10 last:border-b-0 lg:min-h-[78vh]"
            >
              <span className="font-display text-[13px] font-bold tracking-[0.2em] text-orchid">{f.n}</span>
              <h3 className="mt-3 font-display text-[clamp(24px,3vw,34px)] font-semibold">{f.title}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">{f.desc}</p>
              <Link
                href={f.href}
                className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-orchid hover:underline"
              >
                {t(f.cta)} →
              </Link>
            </article>
          ))}
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-24 h-[600px]">
            <div className="dash-window">
              <Dashboard view={view} onView={setView} showRight={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
