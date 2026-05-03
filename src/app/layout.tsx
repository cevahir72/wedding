import React from 'react';
import type { Metadata, Viewport } from 'next';
import { DM_Serif_Display, Plus_Jakarta_Sans } from 'next/font/google';
import '../styles/tailwind.css';

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Adalina Event Hall — Ankara Söz, Nişan & Kına Salonu',
  description: 'Ankara Etimesgut\'ta 40–100 kişilik kolonsuz butik salon. Söz, nişan ve kına organizasyonlarınız için profesyonel ve sıcak hizmet.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${dmSerifDisplay.variable} ${plusJakartaSans.variable}`}>
      <body className={plusJakartaSans.className}>
        {children}
</body>
    </html>
  );
}