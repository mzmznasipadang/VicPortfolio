import type { Metadata } from 'next';
import { Geist, Geist_Mono, Montserrat } from 'next/font/google';
import { CookieConsent } from '@/components/cookie-consent';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://victorch.dev'),
  title: { default: 'Victor Chandra — iOS Developer', template: '%s | Victor Chandra' },
  description: 'iOS developer building thoughtful mobile products and the services they depend on.',
  alternates: { canonical: '/' },
  icons: { icon: 'favicon.svg' },
  openGraph: {
    title: 'Victor Chandra — iOS Developer',
    description: 'iOS developer building thoughtful mobile products and the services they depend on.',
    url: '/',
    siteName: 'Victor Chandra',
    type: 'website',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Victor Chandra — iOS Developer',
    description: 'iOS developer building thoughtful mobile products and the services they depend on.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} antialiased`}
      >
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
