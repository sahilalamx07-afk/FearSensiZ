'use client';

import { useState } from 'react';
import { useApp } from '@/lib/store';
import { launchGame } from '@/lib/launch';

const CHANNELS = [
  { name: '@Crownxv2', sub: 'Main channel · sens updates', alt: 'alt' },
  { name: '@Crownxff07', sub: 'Second channel · gameplay', alt: '' },
];

function ChannelAvatar({ name }: { name: string }) {
  const [ok, setOk] = useState(true);
  return (
    <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[rgba(124,77,255,.35)] font-display text-base font-bold">
      {name.replace('@', '').charAt(0).toUpperCase()}
      {ok && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://unavatar.io/youtube/${name}`}
          alt=""
          loading="lazy"
          onError={() => setOk(false)}
          className="absolute inset-0 h-11 w-11 rounded-full object-cover"
        />
      )}
    </span>
  );
}

export default function HomeExtras() {
  const { t } = useApp();

  return (
    <>
      {/* ---------- channels ---------- */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <div className="kicker">{t('dash.channels')}</div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {CHANNELS.map((ch) => (
            <a
              key={ch.name}
              href={`https://www.youtube.com/${ch.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="panel group flex items-center gap-4 p-5 transition-colors hover:border-[rgba(180,160,255,.4)]"
            >
              <ChannelAvatar name={ch.name} />
              <span className="min-w-0 flex-1">
                <b className="block font-display text-[15px] font-semibold">{ch.name}</b>
                <small className="block text-[13px] text-muted">{ch.sub}</small>
                <span className="mt-1 inline-block text-[12px] font-semibold text-orchid group-hover:underline">
                  {t('dash.open')} →
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- play now ---------- */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <div className="kicker">{t('play.now')}</div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={() => launchGame('com.dts.freefireth', 'https://play.google.com/store/apps/details?id=com.dts.freefireth')}
            className="panel flex items-center gap-4 p-5 text-left transition-colors hover:border-[rgba(180,160,255,.4)]"
          >
            <span className="g-badge ff lg">FF</span>
            <span className="min-w-0 flex-1">
              <b className="block font-display text-[15px] font-semibold">Free Fire</b>
              <small className="text-[13px] text-muted">{t('play.open')}</small>
            </span>
            <span aria-hidden="true" className="text-orchid">
              →
            </span>
          </button>
          <button
            type="button"
            onClick={() => launchGame('com.dts.freefiremax', 'https://play.google.com/store/apps/details?id=com.dts.freefiremax')}
            className="panel flex items-center gap-4 p-5 text-left transition-colors hover:border-[rgba(180,160,255,.4)]"
          >
            <span className="g-badge max lg">MX</span>
            <span className="min-w-0 flex-1">
              <b className="block font-display text-[15px] font-semibold">Free Fire MAX</b>
              <small className="text-[13px] text-muted">{t('play.open')}</small>
            </span>
            <span aria-hidden="true" className="text-orchid">
              →
            </span>
          </button>
          <a
            href="https://play.google.com/store/search?q=free%20fire%20india&c=apps"
            target="_blank"
            rel="noopener noreferrer"
            className="panel flex items-center gap-4 p-5 transition-colors hover:border-[rgba(180,160,255,.4)]"
          >
            <span className="g-badge in lg">IN</span>
            <span className="min-w-0 flex-1">
              <b className="block font-display text-[15px] font-semibold">Free Fire India</b>
              <small className="text-[13px] text-muted">Open store</small>
            </span>
            <span aria-hidden="true" className="text-orchid">
              →
            </span>
          </a>
        </div>
        <p className="mt-4 text-xs text-dim">
          A browser can open one app at a time. On Android the button tries the game first, then the store.
        </p>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <div className="kicker">{t('nav.faq')}</div>
        <h2 className="mt-4 font-display text-[clamp(26px,4vw,40px)] font-semibold">{t('faq.head')}</h2>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <details key={n} className="panel group p-5 open:border-[rgba(180,160,255,.35)]">
              <summary className="flex list-none items-center justify-between gap-4 font-display text-[15px] font-medium marker:hidden">
                {t(`faq.q${n}`)}
                <span aria-hidden="true" className="text-orchid transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t(`faq.a${n}`)}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
