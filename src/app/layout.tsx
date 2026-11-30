import type { Metadata } from 'next';
import {
  Syne,
  Instrument_Serif,
  Space_Grotesk,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HUGO THIBAULT // Motorsport Telemetry & Data Engineering',
  description:
    'Hugo Thibault — Computer Engineering, CX Cockpit Analytics at Orange Spain, 24h of Daytona Winner, Formula 4 & GT3 Sim-to-Real.',
  openGraph: {
    title: 'HUGO THIBAULT // HT°24 — Telemetry & Data Systems',
    description:
      'Original 3D Interactive Motorsport Telemetry & Real-Time Data Engineering Portfolio (ES / EN / FR).',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${syne.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-glacier font-sans text-graphite antialiased selection:bg-signal selection:text-glacier">
        {children}
      </body>
    </html>
  );
}
