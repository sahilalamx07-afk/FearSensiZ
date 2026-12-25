'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useApp } from '@/lib/store';
import { LANG_CODES, LANG_NAMES } from '@/lib/i18n';
import { asset } from '@/lib/asset';

const LINKS = [
  { href: '/', key: 'nav.home' },
  { href: '/finder', key: 'nav.find' },
  { href: '/sens', key: 'nav.sens' },
  { href: '/fps', key: 'nav.fps' },
  { href: '/how', key: 'nav.how' },
  { href: '/faq', key: 'nav.faq' },
];

const ALL_LINKS = [
  ...LINKS,
  { href: '/tune', key: 'nav.tune' },
  { href: '/settings', key: 'nav.settings' },
  { href: '/about', key: 'settings.about' },
];

function useActive() {
  const pathname = usePathname() || '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export default function TopNav() {
  const { t, lang, setLang } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActive();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) => (href === '/' ? active === '/' : active === href || active.startsWith(href + '/'));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-[rgba(180,160,255,.14)] bg-[rgba(7,5,15,.82)] backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="FearSensiZ home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset('/logo.png')} alt="" width={32} height={32} className="h-8 w-8 rounded-[9px]" />
          <span className="font-display text-[17px] font-bold tracking-tight">FearSensiZ</span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-0.5 rounded-full border border-[rgba(180,160,255,.14)] bg-[rgba(17,13,34,.55)] p-1 lg:flex"
        >
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                isActive(l.href) ? 'bg-[rgba(124,77,255,.28)] text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="nav-lang">
            {t('ui.language')}
          </label>
          <select
            id="nav-lang"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="hidden h-9 max-w-[132px] cursor-pointer rounded-full border border-[rgba(180,160,255,.14)] bg-[rgba(17,13,34,.55)] px-3 text-[13px] font-medium text-muted outline-none transition-colors hover:text-ink sm:block"
          >
            {LANG_CODES.map((c) => (
              <option key={c} value={c} className="bg-panel text-ink">
                {LANG_NAMES[c]}
              </option>
            ))}
          </select>

          <Link href="/finder" className="btn btn-primary hidden h-9 min-h-0 px-4 text-[13px] sm:inline-flex">
            {t('hero.get')}
          </Link>

          <button
            type="button"
            className="btn btn-ghost h-9 min-h-0 w-9 px-0 lg:hidden"
            aria-label={open ? t('ui.close') : t('ui.menu')}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-4 bg-current transition-transform ${
                  open ? 'translate-y-[5.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[5.5px] h-[1.5px] w-4 bg-current transition-opacity ${
                  open ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[11px] h-[1.5px] w-4 bg-current transition-transform ${
                  open ? '-translate-y-[5.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-[rgba(180,160,255,.14)] bg-[rgba(7,5,15,.97)] lg:hidden">
          <nav aria-label="Mobile" className="mx-auto grid max-w-[1280px] gap-1 px-4 py-4 sm:px-6">
            {ALL_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-ctl px-3 py-2.5 text-[15px] ${
                  isActive(l.href) ? 'bg-[rgba(124,77,255,.22)] text-ink' : 'text-muted'
                }`}
              >
                {t(l.key)}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-[rgba(180,160,255,.14)] pt-3">
              <select
                aria-label={t('ui.language')}
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="select h-10 flex-1 text-[13px]"
              >
                {LANG_CODES.map((c) => (
                  <option key={c} value={c}>
                    {LANG_NAMES[c]}
                  </option>
                ))}
              </select>
              <Link href="/finder" className="btn btn-primary h-10 min-h-0 flex-1 text-[13px]">
                {t('hero.get')}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
