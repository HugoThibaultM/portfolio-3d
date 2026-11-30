import type { Metadata } from 'next';
import {
  Oswald,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const oswald = Oswald({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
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

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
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
  title: 'HUGO THIBAULT — Data, Code & Racing Performance',
  description:
    'Hugo Thibault — Motorsport Telemetry & Data Engineer at Orange. 24h of Daytona Winner, Formula 4 & GT3 Sim-to-Real.',
  openGraph: {
    title: 'HUGO THIBAULT — On Track // Off Track',
    description:
      'Interactive 3D Motorsport & Data Engineering Experience (ES / EN / FR).',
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
      className={`${oswald.variable} ${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-obsidian font-sans text-bone antialiased selection:bg-volt selection:text-obsidian">
        <div
          className="film-grain pointer-events-none fixed inset-0 z-[95] opacity-[0.028] mix-blend-overlay"
          aria-hidden="true"
        />
        {children}
      </body>
    </html>
  );
}
