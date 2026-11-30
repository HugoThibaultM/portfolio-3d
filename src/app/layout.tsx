import type { Metadata } from 'next';
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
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
  title: 'Hugo Thibault // Motorsport Telemetry & Data Engineer',
  description:
    'Bridging high-frequency motorsport telemetry (24h Daytona Winner, F4 & GT3 Sim-to-Real) with enterprise real-time data pipelines and CX Cockpit Analytics at Orange.',
  keywords: [
    'Hugo Thibault',
    'Data Engineer',
    'Motorsport Telemetry',
    'Software Engineer',
    'Orange CX Analytics',
    'Python FastF1',
    'MoTeC i2',
    'Power BI',
    'Madrid',
  ],
  openGraph: {
    title: 'Hugo Thibault // Pit-Wall & Data OS',
    description:
      'Interactive 3D Motorsport Telemetry & Real-Time Data Engineering Portfolio (ES / EN / FR).',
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
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-carbon-950 font-sans text-titanium-100 antialiased selection:bg-papaya selection:text-carbon-950">
        {/* Subtle atmospheric Pit-Wall radial light + optical calibration grid */}
        <div
          className="pointer-events-none fixed inset-0 z-0 bg-pit-radial"
          aria-hidden="true"
        />
        <div
          className="pit-grid-backdrop pointer-events-none fixed inset-0 z-0"
          aria-hidden="true"
        />
        {/* Cinema 2% optical film grain */}
        <div
          className="film-grain pointer-events-none fixed inset-0 z-[90] opacity-[0.03] mix-blend-overlay"
          aria-hidden="true"
        />
        {children}
      </body>
    </html>
  );
}
