import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import './wander.css';

export const metadata: Metadata = {
  title: {
    default: 'Wander Tech · Design e tecnologia além do comum',
    template: '%s · Wander Tech',
  },
  description:
    'Wander Tech: design e tecnologia para marcas que querem ir além. Sites, sistemas e produtos digitais com identidade própria.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    siteName: 'Wander Tech',
    locale: 'pt_BR',
    title: 'Wander Tech · Design e tecnologia além do comum',
    description: 'Sites, sistemas e produtos digitais sob medida.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wander Tech · Design e tecnologia além do comum',
  },
};
export const viewport: Viewport = { themeColor: '#050608' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Readex+Pro:wght@160..700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
