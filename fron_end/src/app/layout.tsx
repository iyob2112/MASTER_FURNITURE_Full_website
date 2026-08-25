import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MASTER FURNITURE | Luxury Italian Furniture & Bespoke Architecture',
  description: 'Discover handcrafted luxury furniture, solid walnut sectionals, marble dining suites, and master bedroom collections by MASTER FURNITURE. Experience white-glove custom craftsmanship.',
  keywords: ['luxury furniture', 'bespoke interior design', 'Italian leather sofa', 'marble dining table', 'solid walnut furniture', 'high end interior'],
  authors: [{ name: 'MASTER FURNITURE Atelier' }],
  openGraph: {
    title: 'MASTER FURNITURE | Luxury Italian Furniture & Bespoke Architecture',
    description: 'Bespoke luxury furniture and high-end interior architecture.',
    images: ['/images/mesterimage/photo_1_2026-08-25_17-40-51.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} dark scroll-smooth`}>
      <body className="bg-[#0B0D10] text-[#F8F7F4] min-h-screen flex flex-col font-sans antialiased selection:bg-[#D4AF37]/30 selection:text-[#F3E5AB]">
        {children}
      </body>
    </html>
  );
}
