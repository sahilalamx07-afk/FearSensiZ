'use client';

import { useApp } from '@/lib/store';
import { launchGame } from '@/lib/launch';
import Modal from './Modal';

const STEPS = [
  ['01', 'Open the game, tap the gear icon, go to Settings.'],
  ['02', 'Open Graphics and pick the preset shown above.'],
  ['03', 'Turn High FPS on and choose the highest option your device shows.'],
  ['04', 'Go to Sensitivity and enter the values from this site.'],
];

export default function ApplyModal() {
  const { applyOpen, closeApply, phone, sens, fpsHz, fpsGfx } = useApp();

  return (
    <Modal open={applyOpen} onClose={closeApply} labelledBy="applyTitle" wide>
      <button
        type="button"
        onClick={closeApply}
        className="btn btn-ghost absolute right-4 top-4 h-8 min-h-0 w-8 px-0 text-lg"
        aria-label="Close"
      >
        ×
      </button>

      <h3 id="applyTitle" className="font-display text-xl">
        Your setup is ready
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-muted">
        {phone && sens ? (
          <>
            <b className="text-ink">{phone.name}</b> · {phone.screen}&quot; {phone.refresh}Hz
            <br />
            Target: <b className="text-ink">{fpsHz} FPS</b> · Graphics: <b className="text-ink">{fpsGfx}</b>
            <br />
            General <b className="text-ink">{sens.general}</b> · Red Dot <b className="text-ink">{sens.reddot}</b> · 2x{' '}
            <b className="text-ink">{sens.scope2}</b> · 4x <b className="text-ink">{sens.scope4}</b> · AWM{' '}
            <b className="text-ink">{sens.awm}</b> · Fire <b className="text-ink">{sens.fire}%</b>
          </>
        ) : (
          'Pick a phone first to build a setup.'
        )}
      </p>

      <ol className="mt-5 grid gap-2.5">
        {STEPS.map(([n, text]) => (
          <li key={n} className="flex gap-3 rounded-ctl border border-[rgba(180,160,255,.14)] bg-[rgba(180,160,255,.04)] p-3">
            <span className="font-display text-sm font-bold text-orchid">{n}</span>
            <span className="text-sm text-muted">{text}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn btn-primary flex-1"
          onClick={() =>
            launchGame('com.dts.freefiremax', 'https://play.google.com/store/apps/details?id=com.dts.freefiremax')
          }
        >
          Open Free Fire MAX
        </button>
        <button
          type="button"
          className="btn flex-1"
          onClick={() =>
            launchGame('com.dts.freefireth', 'https://play.google.com/store/apps/details?id=com.dts.freefireth')
          }
        >
          Open Free Fire
        </button>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-dim">
        Free Fire shows only the FPS options your device supports. This site cannot add frames or unlock an
        option the game does not offer.
      </p>
    </Modal>
  );
}
