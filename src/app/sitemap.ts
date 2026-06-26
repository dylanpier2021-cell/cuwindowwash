import type { MetadataRoute } from 'next';
import { siteConfig } from '@/siteConfig';
import { services } from '@/lib/services';
import { locations } from '@/lib/locations';
import { posts } from '@/lib/posts';

/**
 * Auto-generated sitemap.xml. Every indexable page is listed exactly once.
 * Adding a service, location, or post to its data file adds it here automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date('2026-06-26');

  const staticPaths: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1.0, freq: 'weekly' },
    { path: '/about', priority: 0.7, freq: 'monthly' },
    { path: '/services', priority: 0.9, freq: 'monthly' },
    { path: '/locations', priority: 0.8, freq: 'monthly' },
    { path: '/blog', priority: 0.8, freq: 'weekly' },
    { path: '/contact', priority: 0.9, freq: 'monthly' },
    { path: '/thank-you', priority: 0.3, freq: 'yearly' },
    { path: '/privacy', priority: 0.3, freq: 'yearly' },
    { path: '/terms', priority: 0.3, freq: 'yearly' },
  ];

  const staticEntries = staticPaths.map((p) => ({
    url: `${base}${p.path === '/' ? '' : p.path}`,
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
  }));

  const serviceEntries = services.map((s) => ({
    url: `${base}${s.path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const locationEntries = locations.map((l) => ({
    url: `${base}${l.path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const postEntries = posts.map((p) => ({
    url: `${base}${p.path}`,
    lastModified: new Date(p.date),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...serviceEntries, ...locationEntries, ...postEntries];
}
