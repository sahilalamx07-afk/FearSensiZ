import type { DpiMode, PhoneSelection, Sens } from './engine';

/** Plain-text export of a setup — same layout the original app produced. */
export function settingsText(
  p: PhoneSelection,
  s: Sens,
  dpiMode: DpiMode,
  hudNote: string,
): string {
  const src = p.src === 'exact' ? 'database match' : p.src === 'name' ? 'estimated from name' : 'custom specs';
  return [
    'FEARSENSI Z — FREE FIRE INDIA / FREE FIRE MAX SENSITIVITY',
    `Phone: ${p.name} (${p.brand})`,
    `Specs: ${p.screen}" · ${p.refresh}Hz · tier ${p.tier} · RAM ${p.ram || '-'}GB (${src})`,
    '',
    `General      : ${s.general}`,
    `Red Dot      : ${s.reddot}`,
    `2x Scope     : ${s.scope2}`,
    `4x Scope     : ${s.scope4}`,
    `AWM Scope    : ${s.awm}`,
    `Free Look    : ${s.free}`,
    `Fire Button  : ${s.fire}%`,
    '',
    `FPS setting  : ${s.fps}`,
    `DPI mode     : ${dpiMode === 'without' ? 'DPI OFF (no custom DPI)' : 'DPI ON'}`,
    `DPI range    : ${s.dpi}`,
    `HUD tip      : ${hudNote}`,
    '',
    'Tip: play 2-3 matches, then adjust General by +/-5. Change one slider at a time.',
    'Channel: youtube.com/@Crownxv2',
  ].join('\n');
}

export function slug(t: string): string {
  return String(t)
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
