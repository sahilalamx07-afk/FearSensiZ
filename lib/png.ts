import { ROWS, type PhoneSelection, type Sens } from './engine';
import { downloadBlob, slug } from './export';

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Renders the 1080×1350 share card in the new theme and downloads it. */
export function renderPNG(p: PhoneSelection, s: Sens): void {
  const W = 1080;
  const H = 1350;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d');
  if (!x) return;

  /* background */
  x.fillStyle = '#07050F';
  x.fillRect(0, 0, W, H);

  const glow = x.createRadialGradient(W / 2, 60, 0, W / 2, 60, W * 0.8);
  glow.addColorStop(0, 'rgba(124,77,255,0.42)');
  glow.addColorStop(0.45, 'rgba(229,139,255,0.10)');
  glow.addColorStop(1, 'rgba(7,5,15,0)');
  x.fillStyle = glow;
  x.fillRect(0, 0, W, H);

  /* faint grid */
  x.strokeStyle = 'rgba(180,160,255,0.06)';
  x.lineWidth = 2;
  for (let i = 0; i < W; i += 72) {
    x.beginPath();
    x.moveTo(i, 0);
    x.lineTo(i, H);
    x.stroke();
  }
  for (let j = 0; j < H; j += 72) {
    x.beginPath();
    x.moveTo(0, j);
    x.lineTo(W, j);
    x.stroke();
  }

  /* header */
  x.fillStyle = '#E58BFF';
  x.fillRect(80, 84, 8, 56);
  x.fillStyle = '#F1EEFA';
  x.font = '800 58px "Sora", sans-serif';
  x.fillText('FearSensiZ', 112, 132);
  x.fillStyle = '#9C95B8';
  x.font = '400 24px "Figtree", sans-serif';
  x.fillText('FREE FIRE INDIA + FREE FIRE MAX', 112, 172);

  /* phone card */
  x.fillStyle = 'rgba(17,13,34,0.92)';
  roundRect(x, 80, 230, W - 160, 168, 22);
  x.fill();
  x.strokeStyle = 'rgba(180,160,255,0.2)';
  x.lineWidth = 2;
  roundRect(x, 80, 230, W - 160, 168, 22);
  x.stroke();

  x.fillStyle = '#F1EEFA';
  x.font = '800 44px "Sora", sans-serif';
  const nm = p.name.length > 26 ? p.name.slice(0, 25) + '…' : p.name;
  x.fillText(nm, 112, 300);
  x.fillStyle = '#9C95B8';
  x.font = '400 24px "Figtree", sans-serif';
  x.fillText(
    `${p.brand.toUpperCase()}  ·  ${p.screen}"  ·  ${p.refresh}Hz  ·  TIER ${p.tier}`,
    112,
    346,
  );

  /* sliders */
  let y = 452;
  for (const r of ROWS) {
    const k = r.key;
    const val = s[k];
    x.fillStyle = '#F1EEFA';
    x.font = '600 30px "Sora", sans-serif';
    x.fillText(r.label, 80, y);

    const barX = 400;
    const barW = 520;
    x.fillStyle = 'rgba(180,160,255,0.12)';
    roundRect(x, barX, y - 22, barW, 18, 9);
    x.fill();

    const gg = x.createLinearGradient(barX, 0, barX + barW, 0);
    gg.addColorStop(0, '#7C4DFF');
    gg.addColorStop(1, '#E58BFF');
    x.fillStyle = gg;
    roundRect(x, barX, y - 22, Math.max(18, (barW * val) / 200), 18, 9);
    x.fill();

    x.fillStyle = '#F1EEFA';
    x.font = '700 32px "Sora", sans-serif';
    x.textAlign = 'right';
    x.fillText(k === 'fire' ? val + '%' : String(val), W - 80, y);
    x.textAlign = 'left';
    y += 84;
  }

  /* footer block */
  x.fillStyle = 'rgba(17,13,34,0.9)';
  roundRect(x, 80, 1110, W - 160, 120, 18);
  x.fill();
  x.fillStyle = '#9C95B8';
  x.font = '400 22px "Figtree", sans-serif';
  x.fillText('FPS: ' + s.fps, 108, 1156);
  x.fillText('DPI: ' + s.dpi + '   ·   0-200 slider scale', 108, 1196);

  x.fillStyle = '#E58BFF';
  x.font = '700 24px "Sora", sans-serif';
  x.fillText('youtube.com/@Crownxv2', 80, 1290);

  x.fillStyle = '#6f6890';
  x.font = '400 20px "Figtree", sans-serif';
  x.textAlign = 'right';
  x.fillText('starting point — tune on your phone', W - 80, 1290);
  x.textAlign = 'left';

  c.toBlob((blob) => {
    if (blob) downloadBlob(blob, 'fearsensiz-' + slug(p.name) + '.png');
  }, 'image/png');
}
