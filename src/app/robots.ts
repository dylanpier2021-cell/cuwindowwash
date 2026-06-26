import type { MetadataRoute } from 'next';
import { siteConfig } from '@/siteConfig';

/**
 * Auto-generated robots.txt. The whole site is crawlable and indexable (no
 * noindex anywhere). Points crawlers to the sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
