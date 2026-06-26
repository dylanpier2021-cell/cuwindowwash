import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';

type BuildMetadataArgs = {
  title: string;
  description: string;
  /** Path beginning with "/", e.g. "/about". Use "/" for the homepage. */
  path: string;
  /** Optional override for the social share image. */
  image?: string;
};

/**
 * Builds a consistent, fully indexable Metadata object for any page:
 * unique title + description, canonical URL, Open Graph, and Twitter tags.
 * No page uses noindex. All values trace back to siteConfig.
 */
export function buildMetadata({ title, description, path, image }: BuildMetadataArgs): Metadata {
  const canonical = path === '/' ? siteConfig.url : `${siteConfig.url}${path}`;
  const ogImage = image ?? siteConfig.ogImage;
  const fullTitle = path === '/' ? title : `${title} | ${siteConfig.businessName} Window Cleaning`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: `${siteConfig.businessName} Window Cleaning`,
      title: fullTitle,
      description,
      locale: 'en_US',
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${siteConfig.businessName} Window Cleaning` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
