import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import AppShell from '@/components/AppShell';
import { BASE_PATH } from '@/lib/asset';

export const metadata: Metadata = {
  title: {
    default: 'FearSensiZ — Phone-wise Free Fire India & MAX Sensitivity',
    template: '%s · FearSensiZ',
  },
  description:
    'Apne phone ka model chuno aur Free Fire India / Free Fire MAX ke liye tested sensitivity settings paao. Headshot-friendly preset, TXT aur PNG me download karo.',
  applicationName: 'FearSensiZ',
  keywords: [
    'Free Fire sensitivity',
    'Free Fire MAX sensitivity',
    'Free Fire India',
    'sensitivity settings',
    'headshot sensitivity',
    'DPI',
    'FPS boost',
  ],
  authors: [{ name: 'Crown X FF' }],
  icons: { icon: `${BASE_PATH}/favicon.png`, apple: `${BASE_PATH}/favicon.png` },
  openGraph: {
    title: 'FearSensiZ — Phone-wise Free Fire India & MAX Sensitivity',
    description:
      'Pick your phone, get a sensitivity preset built from its screen size, refresh rate and power tier.',
    type: 'website',
    siteName: 'FearSensiZ',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07050F',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Figtree:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
