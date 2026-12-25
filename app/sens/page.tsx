'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useApp } from '@/lib/store';
import PageHead from '@/components/PageHead';
import Phone3D from '@/components/Phone3D';
import { ROWS, buildSens } from '@/lib/engine';
import { settingsText, slug, downloadBlob } from '@/lib/export';
import { renderPNG } from '@/lib/png';

const SCREENS = [4.7, 5.4, 5.8, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7.6];
const REFRESH = [60, 90, 120, 144, 165];
const RAMS = [2, 3, 4, 6, 8, 12];
const STYLES = [0, 10, -10];

export default function SensPage() {
  const { t, phone, sens, dpiMode, setDpiMode, patchPhone, unlocked, openGate } = useApp();
  const [note, setNote] = useState<string | null>(null);

  const screenOpts = useMemo(() => {
    const base = [...SCREENS];
    if (phone && !base.includes(phone.screen)) base.push(phone.screen);
    return base.sort((a, b) => a - b);
  }, [phone]);

  const sensWith = phone ? buildSens(phone, 'with') : null;
  const sensWithout = phone ? buildSens(phone, 'without') : null;

  if (!phone || !sens) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-[112px] sm:px-6">
        <PageHead kicker={t('nav.sens')} title={t('res.head')} desc={t('res.desc')} />
        <div className="panel p-6">
          <p className="text-muted">{t('lock.select')}</p>
          <Link href="/finder" className="btn btn-primary mt-4">
            {t('hero.get')}
          </Link>
        </div>
      </div>
    );
  }

  const badge =
    phone.src === 'exact'
      ? { text: t('badge.exact'), cls: 'text-[#7ee0a8] border-[rgba(126,224,168,.4)]' }
      : phone.src === 'custom'
        ? { text: t('badge.custom'), cls: 'text-orchid border-[rgba(229,139,255,.45)]' }
        : { text: t('badge.est'), cls: 'text-orchid border-[rgba(229,139,255,.45)]' };

  const subKey =
    phone.src === 'exact'
      ? 'sub.exact'
      : phone.src === 'approx'
        ? 'sub.approx'
        : phone.src === 'name'
          ? 'sub.est'
          : 'sub.custom';

  const specLine = `${phone.brand} · ${phone.screen}" · ${phone.refresh}Hz · tier ${phone.tier} · RAM ${phone.ram || '-'}GB — `;

  const copyText = async () => {
    if (!unlocked) {
      openGate();
      return;
    }
    const text = settingsText(phone, sens, dpiMode, t('misc.hudNote'));
    const ok = () => setNote(t('lock.copied'));
    const fail = () => setNote(t('lock.fail'));
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok();
        return;
      }
      throw new Error('no clipboard');
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        ok();
      } catch {
        fail();
      }
    }
  };

  const downloadTxt = () => {
    if (!unlocked) {
      openGate();
      return;
    }
    const text = settingsText(phone, sens, dpiMode, t('misc.hudNote'));
    downloadBlob(new Blob([text], { type: 'text/plain;charset=utf-8' }), `fearsensiz-${slug(phone.name)}.txt`);
  };

  const downloadPng = () => {
    if (!unlocked) {
      openGate();
      return;
    }
    renderPNG(phone, sens);
  };

  const metas: Array<{ k: string; v: React.ReactNode }> = [
    {
      k: t('misc.fps'),
      v: (
        <>
          <b>{sens.fps}</b> — {t('misc.fpsNote')}
        </>
      ),
    },
    {
      k: t('misc.dpi'),
      v:
        dpiMode === 'without' ? (
          <>
            <b>DPI OFF</b> — no custom DPI set, so sensitivity is raised a little to compensate.
          </>
        ) : (
          <>
            <b>{sens.dpi}</b> — {t('misc.dpiNote')}
          </>
        ),
    },
    { k: t('misc.hud'), v: t('misc.hudNote') },
    { k: 'Fire Button', v: t('misc.fireNote') },
    {
      k: t('misc.ladder'),
      v: (
        <>
          General <b>{sens.general}</b> → 2x <b>{sens.scope2}</b> → 4x <b>{sens.scope4}</b> → AWM{' '}
          <b>{sens.awm}</b> · {t('misc.ladderNote')}
        </>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-[112px] sm:px-6">
      <PageHead kicker={t('nav.sens')} title={t('res.head')} desc={t('res.desc')} />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* ---------------- result panel ---------------- */}
        <section className="panel overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-[rgba(180,160,255,.14)] px-5 py-3.5">
            <span className="font-display text-[15px] font-semibold">{t('res.head')}</span>
            <span className="badge">{t('misc.engine')}</span>
          </div>

          <div className="p-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-[clamp(22px,3vw,30px)] font-semibold">{phone.name}</h2>
              <span className={`badge ${badge.cls}`}>{badge.text}</span>
            </div>
            <p className="mt-2 text-[13px] text-muted">
              {specLine}
              {t(subKey)}
            </p>

            {/* DPI cards */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                aria-pressed={dpiMode === 'with'}
                onClick={() => setDpiMode('with')}
                className={`rounded-[14px] border p-4 text-left transition-colors ${
                  dpiMode === 'with'
                    ? 'border-[rgba(229,139,255,.55)] bg-[rgba(124,77,255,.2)]'
                    : 'border-[rgba(180,160,255,.14)] hover:border-[rgba(180,160,255,.35)]'
                }`}
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-dim">
                  {t('dpi.on')}
                </span>
                <span className="mt-1 block font-display text-[20px] font-semibold tabular-nums">
                  General {sensWith?.general}
                </span>
                <span className="text-[12px] text-muted">{t('dpi.custom')}</span>
              </button>
              <button
                type="button"
                aria-pressed={dpiMode === 'without'}
                onClick={() => setDpiMode('without')}
                className={`rounded-[14px] border p-4 text-left transition-colors ${
                  dpiMode === 'without'
                    ? 'border-[rgba(229,139,255,.55)] bg-[rgba(124,77,255,.2)]'
                    : 'border-[rgba(180,160,255,.14)] hover:border-[rgba(180,160,255,.35)]'
                }`}
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-dim">
                  {t('dpi.off')}
                </span>
                <span className="mt-1 block font-display text-[20px] font-semibold tabular-nums">
                  General {sensWithout?.general}
                </span>
                <span className="text-[12px] text-muted">{t('dpi.none')}</span>
              </button>
            </div>

            {/* 3D phone */}
            <Phone3D phone={phone} />

            {/* spec selects */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <label className="block">
                <span className="field-label">{t('lbl.screen')}</span>
                <select
                  className="select"
                  value={String(phone.screen)}
                  onChange={(e) => patchPhone({ screen: parseFloat(e.target.value) })}
                >
                  {screenOpts.map((s) => (
                    <option key={s} value={String(s)}>
                      {s}&quot;
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="field-label">{t('lbl.refresh')}</span>
                <select
                  className="select"
                  value={String(phone.refresh)}
                  onChange={(e) => patchPhone({ refresh: parseInt(e.target.value, 10) })}
                >
                  {REFRESH.map((r) => (
                    <option key={r} value={String(r)}>
                      {r} Hz
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="field-label">{t('lbl.tier')}</span>
                <select
                  className="select"
                  value={String(phone.tier)}
                  onChange={(e) => patchPhone({ tier: parseInt(e.target.value, 10) })}
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={String(n)}>
                      {t(`tier.${n}`)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="field-label">RAM</span>
                <select
                  className="select"
                  value={String(phone.ram)}
                  onChange={(e) => patchPhone({ ram: parseInt(e.target.value, 10) })}
                >
                  {RAMS.map((r) => (
                    <option key={r} value={String(r)}>
                      {r} GB{r === 12 ? '+' : ''}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="field-label">{t('lbl.style')}</span>
                <select
                  className="select"
                  value={String(phone.style ?? 0)}
                  onChange={(e) => patchPhone({ style: parseInt(e.target.value, 10) })}
                >
                  {STYLES.map((v) => (
                    <option key={v} value={String(v)}>
                      {v === 0 ? t('style.balanced') : v > 0 ? t('style.rusher') : t('style.sniper')}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* slider rows */}
            <div className="mt-6 grid gap-3.5">
              {ROWS.map((r) => (
                <div
                  key={r.key}
                  className="grid grid-cols-[96px_minmax(0,1fr)_44px] items-center gap-3 sm:grid-cols-[130px_minmax(0,1fr)_52px]"
                >
                  <span className="text-[13px] text-muted">
                    {r.label}
                    <small className="block text-[10px] text-dim">{r.hint}</small>
                  </span>
                  <span className="h-2 overflow-hidden rounded-full bg-[rgba(180,160,255,.12)]">
                    <i
                      className="block h-full rounded-full bg-gradient-to-r from-violet to-orchid transition-[width] duration-300"
                      style={{ width: sens[r.key] / 2 + '%' }}
                    />
                  </span>
                  <b className="text-right font-display text-[15px] tabular-nums">
                    {r.key === 'fire' ? `${sens[r.key]}%` : sens[r.key]}
                  </b>
                </div>
              ))}
            </div>

            {/* meta cards */}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {metas.map((m) => (
                <div key={m.k} className="rounded-ctl border border-[rgba(180,160,255,.12)] bg-[rgba(180,160,255,.03)] p-3.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-dim">
                    {m.k}
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-muted [&_b]:text-ink">{m.v}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- download card ---------------- */}
        <aside className={`panel h-fit p-5 ${unlocked ? '' : 'opacity-90'}`}>
          <div className="font-display text-[15px] font-semibold">{t('dl.title')}</div>

          <dl className="mt-4 grid gap-2 text-[13px]">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">{t('dl.game')}</dt>
              <dd className="font-semibold">FF India + MAX</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">Phone</dt>
              <dd className="truncate font-semibold">{phone.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">General</dt>
              <dd className="font-semibold tabular-nums">{sens.general}</dd>
            </div>
          </dl>

          <div className="mt-4 grid gap-2">
            <button type="button" className="btn" disabled={!unlocked} aria-disabled={!unlocked} onClick={copyText}>
              {t('btn.copy')}
            </button>
            <button type="button" className="btn" disabled={!unlocked} aria-disabled={!unlocked} onClick={downloadTxt}>
              {t('btn.txt')}
            </button>
            <button type="button" className="btn" disabled={!unlocked} aria-disabled={!unlocked} onClick={downloadPng}>
              {t('btn.png')}
            </button>
          </div>

          {!unlocked && (
            <button type="button" className="btn btn-primary mt-2 w-full" onClick={openGate}>
              {t('gate.unlock')}
            </button>
          )}

          <a
            className="btn btn-ghost mt-2 w-full"
            href="https://www.youtube.com/@Crownxv2"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (!unlocked) {
                e.preventDefault();
                openGate();
              }
            }}
          >
            {t('nav.sub')}
          </a>

          <p className="mt-3 text-[12px] text-dim" aria-live="polite">
            {note ?? (unlocked ? t('lock.unlocked') : t('lock.locked'))}
          </p>
        </aside>
      </div>

      <div className="mt-5 rounded-panel border border-[rgba(180,160,255,.14)] bg-[rgba(124,77,255,.06)] p-4 text-[13px] text-muted">
        <b className="text-ink">{t('note.head')}</b> <span>{t('note.text')}</span>
      </div>
    </div>
  );
}
