'use client';

import { useApp } from '@/lib/store';
import PageHead from '@/components/PageHead';
import { fpsVerdict } from '@/lib/engine';
import { launchGame } from '@/lib/launch';

const FPS_OPTIONS = [60, 90, 120, 144];
const GFX_OPTIONS = ['Smooth', 'Standard', 'High', 'Ultra'];

const TIER_CARDS = [
  { n: 1, titleKey: 'tier.1', gfx: 'Smooth', shadow: 'Shadows: Off' },
  { n: 2, titleKey: 'tier.2', gfx: 'Standard', shadow: 'Shadows: Off' },
  { n: 3, titleKey: 'tier.3', gfx: 'High', shadow: 'Shadows: Low' },
  { n: 4, titleKey: 'tier.4', gfx: 'Ultra', shadow: 'Shadows: High' },
];

const CHECKS = ['fps.c1', 'fps.c2', 'fps.c3', 'fps.c4', 'fps.c5', 'fps.c6'];

export default function FpsPage() {
  const { t, phone, sens, fpsHz, setFpsHz, fpsGfx, setFpsGfx, checks, setCheck, openApply } = useApp();

  const verdict = fpsVerdict(phone?.tier ?? 2, phone?.refresh ?? 60, fpsHz, fpsGfx);
  const done = checks.filter(Boolean).length;
  const pct = Math.round((done / CHECKS.length) * 100);

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-[112px] sm:px-6">
      <PageHead kicker={t('nav.fps')} title={t('nav.fps')} desc={t('fps.desc')} />

      {/* ---------- apply card ---------- */}
      <section className="panel p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-display text-[15px] font-semibold">{t('apply.title')}</span>
          <span className="badge badge-hot">
            {fpsHz} FPS · {fpsGfx}
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Phone', phone?.name ?? '—'],
            ['Target', String(fpsHz)],
            ['Graphics', fpsGfx],
            ['General', sens ? String(sens.general) : '—'],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[14px] border border-[rgba(180,160,255,.14)] bg-[rgba(180,160,255,.03)] p-4">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-dim">{k}</span>
              <span className="mt-1 block truncate font-display text-[16px] font-semibold">{v}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary" onClick={openApply}>
            {t('play.now')}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() =>
              launchGame(
                'com.dts.freefiremax',
                'https://play.google.com/store/apps/details?id=com.dts.freefiremax',
              )
            }
          >
            {t('play.open')}
          </button>
        </div>
        <p className="mt-3 text-xs text-dim">
          Play Now saves this setup, shows the exact in-game path, then opens the game.
        </p>
      </section>

      <div className="mt-5 rounded-panel border border-[rgba(180,160,255,.14)] bg-[rgba(124,77,255,.06)] p-4 text-[13px] text-muted">
        <b className="text-ink">{t('nav.fps')}</b> — <span>{t('fps.reality')}</span>
      </div>

      {/* ---------- target + graphics ---------- */}
      <section className="panel mt-5 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-display text-[15px] font-semibold">{t('fps.target')}</span>
          <span className="text-xs text-dim">Hz</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {FPS_OPTIONS.map((hz) => (
            <button
              key={hz}
              type="button"
              aria-pressed={fpsHz === hz}
              onClick={() => setFpsHz(hz)}
              className={`h-10 min-w-[64px] rounded-ctl border px-4 text-[14px] font-semibold transition-colors ${
                fpsHz === hz
                  ? 'border-[rgba(229,139,255,.6)] bg-[rgba(124,77,255,.3)] text-ink'
                  : 'border-[rgba(180,160,255,.16)] text-muted hover:text-ink'
              }`}
            >
              {hz}
            </button>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap gap-2">
          {GFX_OPTIONS.map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={fpsGfx === g}
              onClick={() => setFpsGfx(g)}
              className={`h-10 rounded-ctl border px-4 text-[14px] font-semibold transition-colors ${
                fpsGfx === g
                  ? 'border-[rgba(229,139,255,.6)] bg-[rgba(124,77,255,.3)] text-ink'
                  : 'border-[rgba(180,160,255,.16)] text-muted hover:text-ink'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <p className={`mt-4 text-[14px] leading-relaxed ${verdict.warn ? 'text-orchid' : 'text-muted'}`}>
          <b>{verdict.lead}</b> {verdict.rest}
        </p>
      </section>

      {/* ---------- tier cards ---------- */}
      <section className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TIER_CARDS.map((c) => (
          <article
            key={c.n}
            className={`panel p-5 transition-colors ${
              phone?.tier === c.n ? 'border-[rgba(229,139,255,.55)] shadow-glow' : ''
            }`}
          >
            <span className="font-display text-[12px] font-bold tracking-[0.2em] text-orchid">
              0{c.n}
            </span>
            <h3 className="mt-2 font-display text-[16px] font-semibold">{t(c.titleKey)}</h3>
            <div className="mt-3 grid gap-1.5 text-[12px]">
              <div className="flex items-center justify-between gap-2">
                <b>{c.gfx}</b>
                <span className="text-dim">{t('fps.graphics')}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <b>High FPS: On</b>
                <span className="text-dim">{t('fps.fps')}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <b>{c.shadow}</b>
                <span className="text-dim">{t('fps.c2')}</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* ---------- checklist ---------- */}
      <section className="panel mt-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-display text-[15px] font-semibold">{t('fps.checklist')}</span>
          <span className="text-xs text-dim">
            <b className="text-ink">{pct}%</b> · {t('fps.score')}
          </span>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-[rgba(180,160,255,.12)]">
          <i
            className="block h-full rounded-full bg-gradient-to-r from-violet to-orchid transition-[width] duration-300"
            style={{ width: pct + '%' }}
          />
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {CHECKS.map((key, i) => (
            <label
              key={key}
              className="flex cursor-pointer items-center gap-3 rounded-ctl border border-[rgba(180,160,255,.12)] px-3 py-2.5 text-[14px] text-muted transition-colors hover:border-[rgba(180,160,255,.3)]"
            >
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={checks[i]}
                onChange={(e) => setCheck(i, e.target.checked)}
              />
              <span>{t(key)}</span>
            </label>
          ))}
        </div>

        <p className="mt-4 text-xs text-dim">{t('fps.note')}</p>
      </section>
    </div>
  );
}
