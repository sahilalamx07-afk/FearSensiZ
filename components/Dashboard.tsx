'use client';

import Link from 'next/link';
import { useMemo, useState, type RefObject } from 'react';
import { useApp } from '@/lib/store';
import { PHONES, type Phone } from '@/lib/phones';
import { ROWS, fpsVerdict } from '@/lib/engine';

export type DashView = 'sens' | 'phones' | 'fps' | 'guide';

export const DASH_VIEWS: Array<{ id: DashView; key: string }> = [
  { id: 'sens', key: 'nav.sens' },
  { id: 'phones', key: 'nav.find' },
  { id: 'fps', key: 'nav.fps' },
  { id: 'guide', key: 'nav.how' },
];

const PINNED = ['Redmi Note 13', 'iQOO Z9', 'iPhone 12'];
const FPS_OPTIONS = [60, 90, 120, 144];
const GFX_OPTIONS = ['Smooth', 'Standard', 'High', 'Ultra'];

interface DashboardProps {
  view: DashView;
  onView: (v: DashView) => void;
  sideRef?: RefObject<HTMLDivElement | null>;
  mainRef?: RefObject<HTMLDivElement | null>;
  rightRef?: RefObject<HTMLDivElement | null>;
  newRef?: RefObject<HTMLDivElement | null>;
  showRight?: boolean;
}

export default function Dashboard({
  view,
  onView,
  sideRef,
  mainRef,
  rightRef,
  newRef,
  showRight = true,
}: DashboardProps) {
  const { t, phone, sens, selectExact, fpsHz, setFpsHz, fpsGfx, setFpsGfx } = useApp();
  const [q, setQ] = useState('');

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = needle ? PHONES.filter((p) => p.name.toLowerCase().includes(needle)) : PHONES;
    return list.slice(0, 8);
  }, [q]);

  const pinned = useMemo(
    () => PINNED.map((n) => PHONES.find((p) => p.name === n)).filter(Boolean) as Phone[],
    [],
  );

  const pick = (p: Phone) => {
    selectExact(p);
    onView('sens');
  };

  const verdict = fpsVerdict(phone?.tier ?? 2, phone?.refresh ?? 60, fpsHz, fpsGfx);

  return (
    <>
      {/* ---------------- sidebar ---------------- */}
      <div ref={sideRef} className="bh-panel bh-side flex flex-col p-3">
        <label htmlFor="dash-search" className="sr-only">
          {t('find.placeholder')}
        </label>
        <input
          id="dash-search"
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            onView('phones');
          }}
          placeholder="Search a phone…"
          autoComplete="off"
          className="mb-3 h-9 w-full rounded-ctl border max-[900px]:hidden border-[rgba(180,160,255,.16)] bg-[rgba(180,160,255,.05)] px-3 text-[13px] text-ink placeholder:text-dim focus:border-[rgba(229,139,255,.5)] focus:outline-none"
        />

        <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-dim max-[900px]:hidden">Workspace</div>
        <nav aria-label="Dashboard views" className="grid gap-1">
          {DASH_VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={view === v.id}
              onClick={() => onView(v.id)}
              className={`flex items-center gap-2 rounded-ctl px-2.5 py-2 text-left text-[13px] transition-colors ${
                view === v.id
                  ? 'bg-[rgba(124,77,255,.28)] text-ink shadow-[0_0_24px_-8px_rgba(124,77,255,.9)]'
                  : 'text-muted hover:bg-[rgba(180,160,255,.07)] hover:text-ink'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  view === v.id ? 'bg-orchid shadow-[0_0_10px_2px_rgba(229,139,255,.8)]' : 'bg-[rgba(180,160,255,.3)]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate max-[900px]:hidden">{t(v.key)}</span>
            </button>
          ))}
        </nav>

        <div className="mb-2 mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-dim max-[900px]:hidden">Pinned phones</div>
        <div className="grid gap-1">
          {pinned.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => pick(p)}
              className="truncate rounded-ctl px-2.5 py-1.5 text-left text-[12px] text-muted transition-colors hover:bg-[rgba(180,160,255,.07)] hover:text-ink max-[900px]:hidden"
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* ---------------- main panel ---------------- */}
      <div ref={mainRef} className="bh-panel bh-main p-4 sm:p-5">
        {view === 'sens' && sens && phone && (
          <div>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate font-display text-[15px] font-semibold">{phone.name}</div>
                <div className="truncate text-[11px] text-muted">
                  {phone.brand} · {phone.screen}&quot; · {phone.refresh}Hz · tier {phone.tier}
                </div>
              </div>
              <span className="badge badge-hot shrink-0">engine v3</span>
            </div>

            <div className="mt-4 grid gap-2.5">
              {ROWS.filter((r) => r.key !== 'fire').map((r) => (
                <div key={r.key} className="grid grid-cols-[84px_minmax(0,1fr)_36px] items-center gap-3">
                  <span className="text-[12px] text-muted">{r.label}</span>
                  <span className="h-1.5 overflow-hidden rounded-full bg-[rgba(180,160,255,.12)]">
                    <i
                      className="block h-full rounded-full bg-gradient-to-r from-violet to-orchid"
                      style={{ width: (sens[r.key] / 2) + '%' }}
                    />
                  </span>
                  <b className="text-right font-display text-[13px] tabular-nums">{sens[r.key]}</b>
                </div>
              ))}
            </div>

            <Link
              href="/sens"
              className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-orchid hover:underline"
            >
              {t('res.head')} →
            </Link>
          </div>
        )}

        {view === 'phones' && (
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-[15px] font-semibold">{t('find.head')}</h3>
              <span className="text-[11px] text-dim">{PHONES.length} models</span>
            </div>
            <div className="mt-3 grid gap-1.5">
              {results.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => pick(p)}
                  className="flex items-center justify-between gap-3 rounded-ctl border border-transparent px-2.5 py-2 text-left transition-colors hover:border-[rgba(180,160,255,.2)] hover:bg-[rgba(180,160,255,.06)]"
                >
                  <span className="min-w-0">
                    <b className="block truncate text-[13px] font-medium">{p.name}</b>
                    <small className="text-[11px] text-dim">
                      {p.brand} · {p.screen}&quot; · {p.refresh}Hz
                    </small>
                  </span>
                  <span className="text-[11px] text-orchid">T{p.tier}</span>
                </button>
              ))}
              {!results.length && <p className="text-[12px] text-muted">{t('find.empty')}</p>}
            </div>
            <Link
              href="/finder"
              className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-orchid hover:underline"
            >
              {t('nav.find')} →
            </Link>
          </div>
        )}

        {view === 'fps' && (
          <div>
            <h3 className="font-display text-[15px] font-semibold">{t('fps.target')}</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {FPS_OPTIONS.map((hz) => (
                <button
                  key={hz}
                  type="button"
                  aria-pressed={fpsHz === hz}
                  onClick={() => setFpsHz(hz)}
                  className={`rounded-ctl border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                    fpsHz === hz
                      ? 'border-[rgba(229,139,255,.6)] bg-[rgba(124,77,255,.3)] text-ink'
                      : 'border-[rgba(180,160,255,.16)] text-muted hover:text-ink'
                  }`}
                >
                  {hz}
                </button>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {GFX_OPTIONS.map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={fpsGfx === g}
                  onClick={() => setFpsGfx(g)}
                  className={`rounded-ctl border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                    fpsGfx === g
                      ? 'border-[rgba(229,139,255,.6)] bg-[rgba(124,77,255,.3)] text-ink'
                      : 'border-[rgba(180,160,255,.16)] text-muted hover:text-ink'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
            <p className={`mt-3 text-[12px] leading-relaxed ${verdict.warn ? 'text-orchid' : 'text-muted'}`}>
              <b>{verdict.lead}</b> {verdict.rest}
            </p>
            <Link
              href="/fps"
              className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-orchid hover:underline"
            >
              {t('nav.fps')} →
            </Link>
          </div>
        )}

        {view === 'guide' && (
          <div>
            <h3 className="font-display text-[15px] font-semibold">{t('how.head')}</h3>
            <ol className="mt-3 grid gap-2">
              {(['how.c1', 'how.c2', 'how.c3', 'how.c4'] as const).map((k, i) => (
                <li key={k} className="flex gap-3">
                  <span className="font-display text-[11px] font-bold text-orchid">0{i + 1}</span>
                  <span className="min-w-0">
                    <b className="block text-[13px] font-medium">{t(k + 't')}</b>
                    <small className="block text-[11px] leading-snug text-muted">{t(k + 'p')}</small>
                  </span>
                </li>
              ))}
            </ol>
            <Link
              href="/how"
              className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-orchid hover:underline"
            >
              {t('nav.how')} →
            </Link>
          </div>
        )}
      </div>

      {/* ---------------- right panel ---------------- */}
      {showRight && (
        <div ref={rightRef} className="bh-panel bh-right p-4">
          <div
            ref={newRef}
            className="rounded-[12px] border border-[rgba(180,160,255,.16)] p-3 transition-shadow"
          >
            <div className="flex items-center gap-2">
              <span className="glow-dot" aria-hidden="true" />
              <b className="text-[12px] font-semibold text-orchid">New: 3D phone</b>
            </div>
            <p className="mt-2 text-[12px] leading-snug text-muted">
              Drag it with your thumb and watch the values change.
            </p>
            <Link href="/sens" className="mt-2 inline-block text-[11px] font-semibold text-orchid hover:underline">
              Try it →
            </Link>
          </div>

          {phone && sens && (
            <div className="mt-3 rounded-[12px] border border-[rgba(180,160,255,.14)] p-3">
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-dim">Your setup</div>
              <div className="mt-1.5 truncate text-[13px] font-medium">{phone.name}</div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <b className="font-display text-[22px] font-bold tabular-nums">{sens.general}</b>
                <span className="text-[11px] text-muted">General · {t('stat.scale')}</span>
              </div>
            </div>
          )}

          <div className="mt-3 grid gap-1.5">
            <Link href="/finder" className="btn h-9 min-h-0 text-[12px]">
              {t('nav.find')}
            </Link>
            <Link href="/fps" className="btn btn-ghost h-9 min-h-0 text-[12px]">
              {t('nav.fps')}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
