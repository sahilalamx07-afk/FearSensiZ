'use client';

import { useApp } from '@/lib/store';
import PageHead from '@/components/PageHead';

export default function FaqPage() {
  const { t } = useApp();
  return (
    <div className="mx-auto max-w-[1000px] px-4 pb-16 pt-[112px] sm:px-6">
      <PageHead kicker={t('nav.faq')} title={t('faq.head')} />

      <div className="grid gap-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <details key={n} className="panel group p-5 open:border-[rgba(180,160,255,.35)]">
            <summary className="flex list-none items-center justify-between gap-4 font-display text-[16px] font-medium marker:hidden">
              {t(`faq.q${n}`)}
              <span aria-hidden="true" className="shrink-0 text-orchid transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-muted">{t(`faq.a${n}`)}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
