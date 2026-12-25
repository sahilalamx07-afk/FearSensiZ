'use client';

import { useApp } from '@/lib/store';
import PageHead from '@/components/PageHead';

const STEPS = [
  { n: '01', t: 'how.c1t', p: 'how.c1p' },
  { n: '02', t: 'how.c2t', p: 'how.c2p' },
  { n: '03', t: 'how.c3t', p: 'how.c3p' },
  { n: '04', t: 'how.c4t', p: 'how.c4p' },
];

export default function HowPage() {
  const { t } = useApp();
  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-[112px] sm:px-6">
      <PageHead kicker={t('nav.how')} title={t('how.head')} desc={t('how.desc')} />

      <div className="grid gap-4 md:grid-cols-2">
        {STEPS.map((s) => (
          <article key={s.n} className="panel p-6">
            <span className="font-display text-[13px] font-bold tracking-[0.2em] text-orchid">{s.n}</span>
            <h2 className="mt-3 font-display text-[20px] font-semibold">{t(s.t)}</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">{t(s.p)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
