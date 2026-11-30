import type { Metadata } from 'next';
import {
  Archivo,
  Playfair_Display,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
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
  title: 'Hugo Thibault — Official Website | Motorsport & Data Engineering',
  description:
    'Hugo Thibault — Motorsport Telemetry & CX Cockpit Data Engineer at Orange. 24h Daytona Winner, Formula 4 & GT3 Sim-to-Real.',
  openGraph: {
    title: 'Hugo Thibault — On Track & Off Track',
    description:
      'Interactive 3D Motorsport Telemetry & Data Engineering Experience (ES / EN / FR).',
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
      className={`${archivo.variable} ${playfair.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-cream font-sans text-ink antialiased selection:bg-lime selection:text-ink">
        {children}
      </body>
    </html>
  );
}
