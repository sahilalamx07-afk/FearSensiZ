/**
 * FearSensiZ — static export.
 *
 * The site is fully static (no server), so it deploys to Render as a static
 * site and to GitHub Pages from the same `out/` folder.
 *
 * GitHub Pages project sites live under /<repo>/, so the GitHub workflow sets
 * NEXT_PUBLIC_BASE_PATH=/FearSensiZ at build time. Render leaves it empty.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
