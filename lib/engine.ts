import { PHONES, type Phone } from './phones';

/* ============================================================
   The sensitivity engine — ported 1:1 from the original app.
   ============================================================ */

export type DpiMode = 'with' | 'without';

export interface PhoneSelection {
  name: string;
  brand: string;
  screen: number;
  refresh: number;
  tier: number;
  ram: number;
  style?: number;
  src: 'exact' | 'approx' | 'name' | 'custom';
}

export interface Sens {
  general: number;
  reddot: number;
  scope2: number;
  scope4: number;
  awm: number;
  free: number;
  fire: number;
  dpi: string;
  fps: string;
}

export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, Math.round(v)));
}

export function ramForTier(t: number): number {
  return t === 1 ? 3 : t === 2 ? 4 : t === 3 ? 6 : 8;
}

export function buildSens(p: PhoneSelection, dpiMode: DpiMode = 'with'): Sens {
  const baseByTier = [0, 188, 174, 162, 152][p.tier] ?? 172;
  let base = baseByTier;
  const s = p.screen;
  const r = p.refresh;

  if (s < 6.25) base -= 4;
  else if (s > 6.75) base += 6;

  if (r >= 120) base -= 5;
  if (r >= 144) base -= 2;

  const ram = p.ram || 0;
  if (ram) {
    if (ram <= 2) base += 8;
    else if (ram === 3) base += 6;
    else if (ram === 4) base += 4;
    else if (ram === 6) base += 1;
    else if (ram === 8) base -= 2;
    else base -= 4;
  }

  if (p.style) base += p.style;

  let general = clamp(base, 130, 200);
  let reddot = clamp(general + 4, 130, 200);
  let scope2 = clamp(general - 18, 110, 195);
  let scope4 = clamp(general - 35, 90, 190);
  let awm = clamp(general * 0.55, 55, 130);
  let free = clamp(general * 0.5, 55, 160);
  const fire = clamp(s < 6.25 ? 46 : s > 6.75 ? 40 : 43, 36, 48);

  const dpi = p.tier === 1 ? '400 – 440' : p.tier === 2 ? '440 – 480' : '480 – 520';
  const fpsTxt =
    ['',
      'Smooth + High FPS off (stable 30–40)',
      'Standard + High FPS on (45–60)',
      'High/Ultra + High FPS on (60–90)',
      'Ultra + 90 FPS mode',
    ][p.tier] ?? '';

  if (dpiMode === 'without') {
    general = clamp(general + 7, 130, 200);
    reddot = clamp(reddot + 6, 130, 200);
    scope2 = clamp(scope2 + 6, 110, 195);
    scope4 = clamp(scope4 + 5, 90, 190);
    awm = clamp(awm + 4, 55, 130);
    free = clamp(free + 5, 55, 160);
  }

  return { general, reddot, scope2, scope4, awm, free, fire, dpi, fps: fpsTxt };
}

/** The six sliders, in the order shown in the UI. */
export const ROWS: Array<{ key: keyof Pick<Sens, 'general' | 'reddot' | 'scope2' | 'scope4' | 'awm' | 'free' | 'fire'>; label: string; hint: string }> = [
  { key: 'general', label: 'General', hint: 'hip-fire drag' },
  { key: 'reddot', label: 'Red Dot', hint: 'close ADS' },
  { key: 'scope2', label: '2x Scope', hint: 'mid range' },
  { key: 'scope4', label: '4x Scope', hint: 'long range' },
  { key: 'awm', label: 'AWM Scope', hint: 'sniper flick' },
  { key: 'free', label: 'Free Look', hint: 'head glance' },
  { key: 'fire', label: 'Fire Button', hint: 'HUD size' },
];

/* ============================================================
   NAME → SPECS (for phones not in the database)
   ============================================================ */

const BRAND_RULES: Array<[RegExp, string]> = [
  [/redmi|poco|xiaomi|\bmi\b/, 'Xiaomi'],
  [/realme|narzo/, 'Realme'],
  [/iqoo/, 'iQOO'],
  [/vivo/, 'Vivo'],
  [/oppo/, 'Oppo'],
  [/samsung|galaxy/, 'Samsung'],
  [/moto|motorola/, 'Motorola'],
  [/oneplus|nord/, 'OnePlus'],
  [/infinix/, 'Infinix'],
  [/tecno/, 'Tecno'],
  [/lava/, 'Lava'],
  [/itel/, 'itel'],
  [/nothing|cmf/, 'Nothing'],
  [/iphone|apple/, 'Apple'],
  [/pixel|google/, 'Google'],
  [/honor/, 'Honor'],
  [/nokia/, 'Nokia'],
  [/asus|\brog\b/, 'Asus'],
  [/sony|xperia/, 'Sony'],
  [/lenovo/, 'Lenovo'],
  [/micromax/, 'Micromax'],
  [/huawei/, 'Huawei'],
  [/nubia|red magic/, 'Nubia'],
  [/tcl|alcatel/, 'TCL'],
];

const T4 = /(ultra|pro max|fold|flip|gt neo|gt 6|gt 2|iphone 1[2-6] pro|\bs2[2-5]\b|x1?00|x200|pixel [6-9]|edge 50 pro|rog phone|zenfone|neo 9|neo 7)/;
const T3 = /(pro|plus|\bneo\b|\bce\b|\bt[1-3]\b|\bv2\d\b|\bv3\d\b|reno|edge|agni|zero 3\d|note 1[3-4]|z[5-9]\b)/;
const T1 = /(smart|spark|\bhot\b|\by1\d\b|\by2\d\b|itel|blaze|yuva|pova [23]|redmi \d+a\b|redmi a\d|moto e|\be\d\d\b|\ba0\d\b|galaxy a1\d|c\d{1,2}\b|narzo 5\da|\b5a\b)/;

export function titleCase(str: string): string {
  return str
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\S+/g, (w) => w.charAt(0).toUpperCase() + w.slice(1));
}

export function guessSpecs(raw: string): { brand: string; screen: number; refresh: number; tier: number } {
  const n = ' ' + (raw || '').toLowerCase().replace(/\s+/g, ' ') + ' ';
  let brand = 'Other';
  for (const [re, name] of BRAND_RULES) {
    if (re.test(n)) {
      brand = name;
      break;
    }
  }

  let tier = 2;
  if (T4.test(n)) tier = 4;
  else if (T3.test(n)) tier = 3;
  else if (T1.test(n)) tier = 1;

  const isApple = brand === 'Apple';
  if (isApple) {
    if (/\bse\b/.test(n)) tier = 3;
    else if (/1[1-6]/.test(n)) tier = 4;
  }

  let screen = 6.6;
  let refresh = tier >= 3 ? 120 : 90;

  if (isApple) {
    if (/\bse\b/.test(n)) {
      screen = 4.7;
      refresh = 60;
    } else if (/pro max|plus|xs max/.test(n)) {
      screen = 6.7;
      refresh = 120;
    } else {
      screen = 6.1;
      refresh = /pro/.test(n) ? 120 : 60;
    }
    return { brand, screen, refresh, tier };
  }

  if (/fold/.test(n)) screen = 7.6;
  else if (/flip|razr/.test(n)) screen = 6.7;
  else if (/mini/.test(n)) screen = 5.4;
  else if (/\b(a0\d|a1\d|c\d{1,2}|smart|spark|hot|itel|yuva|pova [23])\b/.test(n)) screen = 6.5;

  if (tier === 1 && /(smart|spark|hot|\b9a\b|itel|yuva)/.test(n)) refresh = 60;

  return { brand, screen, refresh, tier };
}

/* ============================================================
   Search helpers
   ============================================================ */

export function tokens(q: string): string[] {
  return q.toLowerCase().split(/\s+/).filter(Boolean);
}

export function matchList(q: string): Phone[] {
  const t = tokens(q);
  if (!t.length) return [];
  const out = PHONES.filter((p) => {
    const n = p.name.toLowerCase();
    return t.every((k) => n.indexOf(k) !== -1);
  });
  out.sort((a, b) => {
    const an = a.name.toLowerCase();
    const bn = b.name.toLowerCase();
    const as = an.indexOf(t[0]) === 0 ? 0 : 1;
    const bs = bn.indexOf(t[0]) === 0 ? 0 : 1;
    if (as !== bs) return as - bs;
    return an.length - bn.length;
  });
  return out;
}

export function selectionFromPhone(p: Phone): PhoneSelection {
  return {
    name: p.name,
    brand: p.brand,
    screen: p.screen,
    refresh: p.refresh,
    tier: p.tier,
    ram: ramForTier(p.tier),
    src: p.approx ? 'approx' : 'exact',
  };
}

export function selectionFromName(raw: string): PhoneSelection | null {
  const name = titleCase(raw);
  if (!name) return null;
  const g = guessSpecs(name);
  return {
    name,
    brand: g.brand,
    screen: g.screen,
    refresh: g.refresh,
    tier: g.tier,
    ram: ramForTier(g.tier),
    src: 'name',
  };
}

/* ============================================================
   FPS target + graphics verdict (same rules as the original)
   ============================================================ */
export interface Verdict {
  warn: boolean;
  lead: string;
  rest: string;
}

export function fpsVerdict(tier: number, hz: number, fpsHz: number, gfx: string): Verdict {
  if (fpsHz > hz) {
    return {
      warn: true,
      lead: `${hz}Hz screen.`,
      rest: `${fpsHz} FPS will not show on this phone. Pick ${hz} FPS for a true match.`,
    };
  }
  if (gfx !== 'Smooth' && gfx !== 'Standard' && fpsHz >= 120 && tier <= 2) {
    return {
      warn: true,
      lead: 'Not realistic.',
      rest: `${gfx} graphics with ${fpsHz} FPS needs a flagship chip. Use Smooth or Standard on this phone.`,
    };
  }
  if (gfx === 'Ultra' && tier < 4) {
    return {
      warn: true,
      lead: 'Too heavy.',
      rest: `Ultra graphics on a tier ${tier} phone drops frames. ${tier >= 3 ? 'High' : 'Standard'} is the safe pick.`,
    };
  }
  return {
    warn: false,
    lead: 'Realistic.',
    rest: `${gfx} graphics with ${fpsHz} FPS suits this phone. Keep High FPS on and shadows off.`,
  };
}
