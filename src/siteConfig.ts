/**
 * siteConfig.ts
 * ----------------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for all business and legal information.
 *
 * Every page, form, footer, legal document, and piece of structured data reads
 * from this file. Change a value here and it updates everywhere at once. This
 * matters for A2P / 10DLC: carriers (Twilio) reject SMS campaigns when business
 * details are inconsistent across the website, so nothing should be hardcoded
 * elsewhere.
 *
 * BRAND NAME:
 * The public brand is "CU Window Wash". The business is a sole proprietorship
 * owned and operated by Noah Green (his legal name). `businessName` is the
 * customer-facing brand; `ownerName` is the real person behind it, used in the
 * owner's-note voice and as the human contact in legal/SMS sections. Change a
 * value here and the whole site updates. Do NOT scatter the name anywhere else.
 * ----------------------------------------------------------------------------
 */

export const siteConfig = {
  // --- Brand / identity -----------------------------------------------------
  /** Public-facing business name shown everywhere (logo, titles, footer, schema). */
  businessName: 'CU Window Wash',
  /** Owner's real name — the neighbor behind the brand. Used in the owner's note and legal/SMS sections. */
  ownerName: 'Noah Green',
  /**
   * Exact legal description for Privacy Policy and Terms. The business is a sole
   * proprietorship, NOT an LLC or corporation. Do not reference a corporation or partners.
   */
  legalEntity: 'CU Window Wash, a sole proprietorship owned and operated by Noah Green',
  tagline: 'Crystal-clear windows for Champaign-Urbana homes and businesses',
  shortDescription:
    'Friendly, dependable, locally owned window cleaning for homes and businesses across Champaign, Urbana, and the surrounding area.',

  // --- Contact --------------------------------------------------------------
  /** Public phone number. Used in header, footer, contact page, forms, and the HELP line in legal SMS sections. */
  phone: '+1 217-393-3601',
  /** Same number, digits only, for tel: links. */
  phoneHref: '+12173933601',
  /** Branded contact email. Used everywhere an email appears. */
  email: 'noahzgreen1@gmail.com',

  // --- Web ------------------------------------------------------------------
  /** Canonical production domain (no trailing slash). */
  url: 'https://cuwindowwash.com',
  domainLabel: 'cuwindowwash.com',
  /** Google Business Profile "leave a review" deep link. Used by the /review star funnel. */
  googleReviewUrl: 'https://g.page/r/CSJmZCIpnXBHEAE/review',
  /** Default Open Graph / Twitter share image (stored locally, swap for a real photo). */
  ogImage: '/images/og-cu-window-washing.jpg',

  // --- Service area ---------------------------------------------------------
  /** Short line used in the footer and contact page. No street address (home-based sole proprietor). */
  serviceAreaShort: 'Serving Champaign, Urbana, and the surrounding area, by appointment.',
  serviceAreaRegion: 'Champaign County, Illinois',
  serviceAreaCities: ['Champaign', 'Urbana', 'Savoy', 'Mahomet', 'St. Joseph', 'Monticello'],
  geo: {
    // Approximate center of the Champaign-Urbana service area (for LocalBusiness schema).
    latitude: 40.1106,
    longitude: -88.2073,
  },

  // --- Legal ----------------------------------------------------------------
  governingState: 'Illinois',
  /** Year shown in the copyright line and legal "last updated" dates. */
  legalEffectiveDate: 'June 26, 2026',
  privacyPath: '/privacy',
  termsPath: '/terms',

  // --- Social ---------------------------------------------------------------
  /**
   * Live social profiles. Empty strings are omitted cleanly from the footer and
   * the structured-data sameAs list. Add Google Business Profile here once it exists.
   */
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61591652750691',
    instagram: 'https://instagram.com/cuwindowwash',
    nextdoor: 'https://nextdoor.com/page/cu-window-washing-champaign-il',
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Live social links only (filters out the empty placeholders above). */
export const activeSocialLinks = Object.entries(siteConfig.social)
  .filter(([, href]) => href.length > 0)
  .map(([key, href]) => ({ key, href }));

export const currentYear = 2026;
