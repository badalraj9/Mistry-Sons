import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mistry & Sons — Mumbai Bespoke Tailoring',
  description:
    'Unhurried bespoke and made-to-measure tailoring in South Mumbai. Transparent cloth and making charges, tropical high-twist wool craft, and private patron sittings.',
  openGraph: {
    title: 'Mistry & Sons — Mumbai Bespoke Tailoring',
    description:
      'Unhurried bespoke and made-to-measure tailoring in South Mumbai. Transparent cloth and making charges, tropical high-twist wool craft, and private patron sittings.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mistry & Sons — Mumbai Bespoke Tailoring',
    description:
      'Unhurried bespoke and made-to-measure tailoring in South Mumbai. Transparent cloth and making charges, tropical high-twist wool craft, and private patron sittings.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#F4F2ED] text-[#1C1F22] selection:bg-[#7A5C43]/20 selection:text-[#1C1F22]"
      >
        {children}
      </body>
    </html>
  );
}
