'use client';

import Link from 'next/link';
import { useApp } from '@/lib/store';
import { asset } from '@/lib/asset';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="relative mt-24 border-t border-[rgba(180,160,255,.14)] bg-[#07050F]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset('/logo.png')} alt="" width={28} height={28} className="h-7 w-7 rounded-[8px]" />
              <span className="font-display text-[16px] font-bold">FearSensiZ</span>
            </div>
            <p className="mt-3 text-sm text-muted">{t('foot.left')}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <Link href="/about" className="transition-colors hover:text-ink">
              About us
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-ink">
              Privacy policy
            </Link>
            <Link href="/how" className="transition-colors hover:text-ink">
              {t('nav.how')}
            </Link>
            <Link href="/faq" className="transition-colors hover:text-ink">
              {t('nav.faq')}
            </Link>
            <a
              href="https://www.youtube.com/@Crownxv2"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              @Crownxv2
            </a>
            <a
              href="https://www.youtube.com/@Crownxff07"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              @Crownxff07
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[rgba(180,160,255,.14)] pt-6 text-xs text-dim md:flex-row md:items-center md:justify-between">
          <span>© 2026 FearSensiZ. All rights reserved. · Author: Crown X FF</span>
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="g-badge ff">FF</span>Free Fire, <span className="g-badge max">MAX</span>Free Fire MAX and{' '}
            <span className="g-badge in">IN</span>Free Fire India are trademarks of their owners.
          </span>
        </div>
      </div>
    </footer>
  );
}
