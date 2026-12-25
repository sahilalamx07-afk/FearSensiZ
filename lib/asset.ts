export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** Prefix a public file path with the deploy base path (GitHub Pages needs it). */
export function asset(p: string): string {
  return `${BASE_PATH}${p}`;
}
