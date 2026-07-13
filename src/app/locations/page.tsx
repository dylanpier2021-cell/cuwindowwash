import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { buildMetadata } from '@/lib/seo';
import { locations } from '@/lib/locations';
import { LocationCard } from '@/components/Cards';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuoteCTA from '@/components/QuoteCTA';

export const metadata: Metadata = buildMetadata({
  title: 'Service Area',
  description:
    'CU Window Wash provides window cleaning across Champaign, Urbana, Savoy, Mahomet, St. Joseph, and Monticello. Find your community and get a free quote.',
  path: '/locations',
});

export default function LocationsPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Service Area', path: '/locations' },
        ]}
      />
      <PageHero
        eyebrow="Where we work"
        title="Serving Champaign-Urbana and beyond"
        subtitle={`${siteConfig.businessName} cleans windows for homes and businesses across these central-Illinois communities. ${siteConfig.serviceAreaShort}`}
      />

      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => (
              <LocationCard key={location.slug} location={location} />
            ))}
          </div>
          <p className="mt-8 text-center text-slate-600">
            Don&apos;t see your town? You might still be in range &mdash; just ask, I&apos;m happy to check.
          </p>
        </div>
      </section>

      <QuoteCTA />
    </>
  );
}
