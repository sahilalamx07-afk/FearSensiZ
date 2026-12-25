import data from './lang-data.json';
import meta from './lang-meta.json';

export const LANG_DATA = data as Record<string, Record<string, string>>;
export const LANG_CODES = meta.codes as string[];
export const LANG_NAMES = meta.names as Record<string, string>;

export function tr(lang: string, key: string): string {
  const d = LANG_DATA[lang] || LANG_DATA.en;
  return d?.[key] ?? LANG_DATA.en[key] ?? key;
}

export const RTL_LANGS = ['ar'];
