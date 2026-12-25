'use client';

import { useEffect, useRef, useState } from 'react';
import { useApp } from '@/lib/store';
import Modal from './Modal';

const CHANNELS = [
  { name: '@Crownxv2', url: 'https://www.youtube.com/@Crownxv2' },
  { name: '@Crownxff07', url: 'https://www.youtube.com/@Crownxff07' },
];

const WAIT_SECONDS = 6;

function ChannelAvatar({ name }: { name: string }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[rgba(124,77,255,.35)] font-display text-sm font-bold text-ink">
      {name.replace('@', '').charAt(0).toUpperCase()}
      {imgOk && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://unavatar.io/youtube/${name}`}
          alt=""
          loading="lazy"
          onError={() => setImgOk(false)}
          className="absolute inset-0 h-9 w-9 rounded-full object-cover"
        />
      )}
    </span>
  );
}

export default function GateModal() {
  const { gateOpen, closeGate, unlocked, unlock, t, langChosen, openLangModal } = useApp();
  const [sub, setSub] = useState<boolean[]>([false, false]);
  const [elapsed, setElapsed] = useState(0);
  const [shake, setShake] = useState(false);
  const unlockedRef = useRef(unlocked);
  unlockedRef.current = unlocked;

  /* reset every time the gate opens */
  useEffect(() => {
    if (!gateOpen) return;
    setSub([false, false]);
    setElapsed(0);
  }, [gateOpen]);

  const allSub = sub.every(Boolean);

  /* 6 second countdown once both channels are ticked */
  useEffect(() => {
    if (!gateOpen || !allSub) return;
    const id = window.setInterval(() => {
      setElapsed((e) => Math.min(WAIT_SECONDS, e + 0.25));
    }, 250);
    return () => window.clearInterval(id);
  }, [gateOpen, allSub]);

  const ready = allSub && elapsed >= WAIT_SECONDS;
  const hint = ready ? t('gate.hint3') : allSub ? t('gate.hint2') : t('gate.hint');
  const pct = Math.min(100, (elapsed / WAIT_SECONDS) * 100);

  const doUnlock = () => {
    if (!ready) return;
    unlock();
    closeGate();
    if (!langChosen) setTimeout(openLangModal, 320);
  };

  return (
    <Modal open={gateOpen} onClose={unlocked ? closeGate : undefined} labelledBy="gateTitle">
      <div className="flex flex-col items-center text-center">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-[rgba(124,77,255,.35)] font-display text-lg font-bold">
          C
        </div>
        <h3 id="gateTitle" className="mt-4 font-display text-xl">
          {t('gate.title')}
        </h3>
        <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-orchid">
          {t('gate.channels')}
        </div>
        <p className="mt-3 text-sm text-muted">{t('gate.p')}</p>
      </div>

      <div className="mt-5 grid gap-2">
        {CHANNELS.map((ch, i) => (
          <a
            key={ch.name}
            href={ch.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setSub((prev) => prev.map((v, idx) => (idx === i ? true : v)))}
            className={`flex items-center gap-3 rounded-ctl border px-3 py-2.5 transition-colors ${
              sub[i]
                ? 'border-[rgba(229,139,255,.55)] bg-[rgba(124,77,255,.2)]'
                : 'border-[rgba(180,160,255,.16)] bg-[rgba(180,160,255,.04)] hover:border-[rgba(180,160,255,.4)]'
            }`}
          >
            <ChannelAvatar name={ch.name} />
            <span className="min-w-0 flex-1 text-left">
              <b className="block text-sm">{ch.name}</b>
              <small className="text-xs text-dim">
                {i + 1} of {CHANNELS.length}
              </small>
            </span>
            <span className={`text-xs font-semibold ${sub[i] ? 'text-orchid' : 'text-muted'}`}>
              {sub[i] ? 'Done' : 'Subscribe'}
            </span>
          </a>
        ))}
      </div>

      <div className="mt-5">
        <button
          type="button"
          className="btn btn-primary w-full"
          disabled={!ready}
          aria-disabled={!ready}
          onClick={doUnlock}
        >
          {t('gate.unlock')}
        </button>
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[rgba(180,160,255,.12)]">
          <i
            className="block h-full rounded-full bg-gradient-to-r from-violet to-orchid transition-[width] duration-200"
            style={{ width: pct + '%' }}
          />
        </div>
        <div className={`mt-2 text-xs ${shake ? 'animate-pulse text-orchid' : 'text-dim'}`}>{hint}</div>
      </div>

      {unlocked && (
        <button
          type="button"
          onClick={closeGate}
          className="btn btn-ghost absolute right-4 top-4 h-8 min-h-0 w-8 px-0"
          aria-label={t('ui.close')}
        >
          ×
        </button>
      )}
    </Modal>
  );
}
