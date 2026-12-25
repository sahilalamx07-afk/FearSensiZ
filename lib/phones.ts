import raw from './phones-data.json';

/** Raw database row: [name, brand, screenInches, refreshHz, powerTier, approxFlag?] */
export type PhoneRow = [string, string, number, number, number] | [string, string, number, number, number, number];

export interface Phone {
  id: number;
  name: string;
  brand: string;
  screen: number;
  refresh: number;
  tier: number;
  approx: boolean;
}

export const PHONES: Phone[] = (raw as PhoneRow[]).map((r, i) => ({
  id: i,
  name: r[0],
  brand: r[1],
  screen: r[2],
  refresh: r[3],
  tier: r[4],
  approx: Boolean(r[5]),
}));

export const BRANDS: string[] = ['all'].concat(
  Array.from(new Set(PHONES.map((p) => p.brand))).sort(),
);

export const DEFAULT_PHONE_NAME = 'Redmi Note 13';
