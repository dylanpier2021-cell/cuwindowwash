import { siteConfig, activeSocialLinks } from '@/siteConfig';

/**
 * JSON-LD structured data builders. Each returns a plain object that is rendered
 * by the <JsonLd /> component. Keeping these here ensures the business facts
 * always match siteConfig (carriers and search engines both read this site).
 */

export function localBusinessSchema() {
  const sameAs = activeSocialLinks.map((s) => s.href);
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteConfig.url}/#business`,
    name: `${siteConfig.businessName} Window Cleaning`,
    description: siteConfig.shortDescription,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    priceRange: '$$',
    areaServed: siteConfig.serviceAreaCities.map((city) => ({
      '@type': 'City',
      name: `${city}, IL`,
    })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Champaign',
      addressRegion: 'IL',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    knowsAbout: ['Window cleaning', 'Residential window cleaning', 'Commercial window cleaning'],
    makesOffer: {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Window Cleaning',
        serviceType: 'Window cleaning',
      },
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function serviceSchema(args: { name: string; description: string; path: string; serviceType: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: args.name,
    serviceType: args.serviceType,
    description: args.description,
    url: `${siteConfig.url}${args.path}`,
    provider: {
      '@type': 'LocalBusiness',
      name: `${siteConfig.businessName} Window Cleaning`,
      telephone: siteConfig.phone,
      email: siteConfig.email,
      url: siteConfig.url,
    },
    areaServed: siteConfig.serviceAreaCities.map((city) => ({ '@type': 'City', name: `${city}, IL` })),
  };
}

export function articleSchema(args: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: args.title,
    description: args.description,
    datePublished: args.datePublished,
    dateModified: args.datePublished,
    image: `${siteConfig.url}${args.image ?? siteConfig.ogImage}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteConfig.url}${args.path}` },
    author: { '@type': 'Person', name: siteConfig.ownerName },
    publisher: {
      '@type': 'Organization',
      name: `${siteConfig.businessName} Window Cleaning`,
      url: siteConfig.url,
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}
