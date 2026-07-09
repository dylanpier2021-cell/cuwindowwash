export type ServiceSummary = {
  slug: string;
  path: string;
  name: string;
  shortName: string;
  blurb: string;
  bullets: string[];
};

/** Used by the Services parent page, home overview, nav, sitemap, and footer. */
export const services: ServiceSummary[] = [
  {
    slug: 'residential-window-cleaning',
    path: '/services/residential-window-cleaning',
    name: 'Residential Window Cleaning',
    shortName: 'Residential',
    blurb:
      'Your whole house, brighter. I clean the glass, screens, tracks, and sills — inside and out — so every room feels a little sunnier.',
    bullets: [
      'Interior and exterior glass',
      'Screens, tracks, and sills',
      'Hard water stain removal',
      'Seasonal and one-time visits',
    ],
  },
  {
    slug: 'commercial-window-cleaning',
    path: '/services/commercial-window-cleaning',
    name: 'Commercial Window Cleaning',
    shortName: 'Commercial',
    blurb:
      'Spotless storefronts and offices that make a great first impression — on a schedule that fits how you actually work.',
    bullets: [
      'Storefronts and offices',
      'Small business and multi-unit properties',
      'Recurring maintenance plans',
      'Flexible, low-disruption scheduling',
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
