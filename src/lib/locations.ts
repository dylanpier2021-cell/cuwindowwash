export type LocationSummary = {
  slug: string;
  path: string;
  name: string;
  /** Unique one-line teaser used on cards and the locations list. No two are alike. */
  teaser: string;
};

/**
 * The six service-area communities. Each has its own page with original,
 * non-duplicate copy (local context, neighborhoods, and landmarks where natural).
 * Add Tolono, Rantoul, etc. here later if Noah expands.
 */
export const locations: LocationSummary[] = [
  {
    slug: 'champaign',
    path: '/locations/champaign',
    name: 'Champaign',
    teaser: 'From Midtown bungalows to West Champaign new builds and busy Campustown storefronts.',
  },
  {
    slug: 'urbana',
    path: '/locations/urbana',
    name: 'Urbana',
    teaser: 'Historic homes near Crystal Lake Park and downtown shops that deserve to shine.',
  },
  {
    slug: 'savoy',
    path: '/locations/savoy',
    name: 'Savoy',
    teaser: 'Newer subdivisions and growing business plazas just south of campus.',
  },
  {
    slug: 'mahomet',
    path: '/locations/mahomet',
    name: 'Mahomet',
    teaser: 'Lake-view homes and Main Street businesses out by the Sangamon River.',
  },
  {
    slug: 'st-joseph',
    path: '/locations/st-joseph',
    name: 'St. Joseph',
    teaser: 'Friendly small-town homes and storefronts just east of Urbana.',
  },
  {
    slug: 'monticello',
    path: '/locations/monticello',
    name: 'Monticello',
    teaser: 'Classic homes near the Allerton Park area and a charming historic square.',
  },
];

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}
