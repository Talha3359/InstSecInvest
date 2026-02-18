import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'InstSecInvest - Institutional Securities & Investment Platform',
  description:
    'Premium investment platform providing access to ETPs, institutional-grade products, market insights, and comprehensive research for sophisticated investors.',
  keywords: [
    'investment platform',
    'ETPs',
    'institutional investing',
    'securities',
    'market research',
    'portfolio management',
  ],
  authors: [{ name: 'InstSecInvest' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://instsecinvest.com',
    siteName: 'InstSecInvest',
    title: 'InstSecInvest - Institutional Securities & Investment Platform',
    description:
      'Premium investment platform for sophisticated investors',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'InstSecInvest',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InstSecInvest - Institutional Securities & Investment Platform',
    description:
      'Premium investment platform for sophisticated investors',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
