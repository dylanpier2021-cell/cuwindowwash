import type { Metadata } from 'next';
import './globals.css';
import { siteConfig } from '@/siteConfig';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { localBusinessSchema } from '@/lib/schema';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.businessName} Window Cleaning | ${siteConfig.tagline}`,
    template: `%s`,
  },
  description: siteConfig.shortDescription,
  applicationName: `${siteConfig.businessName} Window Cleaning`,
  authors: [{ name: siteConfig.ownerName }],
  creator: siteConfig.ownerName,
  publisher: siteConfig.businessName,
  keywords: [
    'window cleaning',
    'window washing',
    'Champaign window cleaning',
    'Urbana window cleaning',
    'residential window cleaning',
    'commercial window cleaning',
    'Champaign-Urbana',
  ],
  alternates: { canonical: siteConfig.url },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/icon.svg' }],
  },
  manifest: '/manifest.webmanifest',
};

export const viewport = {
  themeColor: '#06a8f4',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        {/* Sitewide LocalBusiness structured data (service areas + window cleaning) */}
        <JsonLd data={localBusinessSchema()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
