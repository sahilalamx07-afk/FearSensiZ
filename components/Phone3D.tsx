'use client';

import { useEffect, useRef } from 'react';
import type { PhoneSelection } from '@/lib/engine';

const PALETTE: Record<string, [string, string]> = {
  Xiaomi: ['#2b2340', '#0e0a1c'],
  Realme: ['#3a2440', '#120a1c'],
  Samsung: ['#232a44', '#0a0d1a'],
  Vivo: ['#233a4a', '#0a1420'],
  Oppo: ['#2a3448', '#0b1020'],
  Apple: ['#2a2a32', '#0d0d12'],
  iQOO: ['#2a2440', '#0d0a1c'],
  Motorola: ['#24303a', '#0a1014'],
  Infinix: ['#302440', '#100a18'],
  Tecno: ['#2c2440', '#0d0a1a'],
  OnePlus: ['#33243a', '#120a14'],
};

/** Camera + notch variants so each brand looks a little different. */
function variants(p: PhoneSelection): { cam: string; cut: string } {
  let cam = 'cam-vertical';
  let cut = 'punch';
  if (p.brand === 'Apple') {
    cam = 'cam-square';
    cut = 'notch-wide';
  } else if (p.brand === 'Samsung') {
    cam = 'cam-vertical';
    cut = 'punch';
  } else if (p.brand === 'Xiaomi' || p.brand === 'Realme' || p.brand === 'iQOO') {
    cam = p.tier >= 3 ? 'cam-square' : 'cam-circle';
    cut = 'punch';
  } else if (p.brand === 'Vivo' || p.brand === 'Oppo') {
    cam = 'cam-circle';
    cut = 'punch';
  } else if (p.brand === 'Motorola') {
    cam = 'cam-square';
    cut = 'punch';
  } else if (p.brand === 'OnePlus') {
    cam = 'cam-circle';
    cut = 'punch';
  } else {
    cam = 'cam-bar';
    cut = 'notch-wide';
  }
  if (p.screen && p.screen < 5.6) cut = 'notch-wide';
  return { cam, cut };
}

export default function Phone3D({ phone }: { phone: PhoneSelection }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const rot = useRef({ x: -8, y: -22 });
  const drag = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const apply = () => {
      body.style.transform = `rotateX(${rot.current.x}deg) rotateY(${rot.current.y}deg)`;
    };
    apply();

    const onDown = (e: PointerEvent) => {
      drag.current = true;
      last.current = { x: e.clientX, y: e.clientY };
      body.classList.add('dragging');
      try {
        body.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!drag.current) return;
      rot.current.y += (e.clientX - last.current.x) * 0.6;
      rot.current.x -= (e.clientY - last.current.y) * 0.4;
      rot.current.x = Math.max(-28, Math.min(28, rot.current.x));
      last.current = { x: e.clientX, y: e.clientY };
      apply();
    };
    const onUp = () => {
      drag.current = false;
      body.classList.remove('dragging');
    };

    body.addEventListener('pointerdown', onDown);
    body.addEventListener('pointermove', onMove);
    body.addEventListener('pointerup', onUp);
    body.addEventListener('pointerleave', onUp);
    body.addEventListener('pointercancel', onUp);

    let idle: number | undefined;
    if (!reduced) {
      idle = window.setInterval(() => {
        if (drag.current) return;
        rot.current.y += 0.35;
        apply();
      }, 40);
    }

    return () => {
      if (idle) window.clearInterval(idle);
      body.removeEventListener('pointerdown', onDown);
      body.removeEventListener('pointermove', onMove);
      body.removeEventListener('pointerup', onUp);
      body.removeEventListener('pointerleave', onUp);
      body.removeEventListener('pointercancel', onUp);
    };
  }, []);

  const v = variants(phone);
  const pal = PALETTE[phone.brand] || ['#2a2340', '#0d0a1a'];
  const name = phone.name.length > 22 ? phone.name.slice(0, 21) + '…' : phone.name;

  return (
    <div className="p3-wrap">
      <div className="p3-stage">
        <div
          ref={bodyRef}
          className={`p3-body ${v.cam} ${v.cut}`}
          style={{ ['--p3c1' as string]: pal[0], ['--p3c2' as string]: pal[1] }}
        >
          <div className="p3-face p3-front">
            <div className="p3-screen">
              <span className="p3-notch" />
              <div className="p3-inner">
                <b>{name}</b>
                <span>
                  {phone.screen}&quot; · {phone.refresh}Hz
                </span>
                <div className="p3-bars">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
          <div className="p3-face p3-back">
            <div className="p3-cam">
              <i />
              <i />
            </div>
            <span className="p3-brand">{(phone.brand || 'FF').toUpperCase().slice(0, 6)}</span>
          </div>
          <span className="p3-side p3-sL" />
          <span className="p3-side p3-sR" />
          <span className="p3-side p3-sT" />
          <span className="p3-side p3-sB" />
        </div>
      </div>
      <p className="p3-hint">Drag the phone</p>
    </div>
  );
}
