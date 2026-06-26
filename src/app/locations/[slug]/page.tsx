import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { buildMetadata } from '@/lib/seo';
import { locations } from '@/lib/locations';
import { getLocationContent } from '@/lib/locationsContent';
import { services } from '@/lib/services';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuoteCTA from '@/components/QuoteCTA';
import { LocationCard } from '@/components/Cards';
import { CheckIcon, MapPinIcon, PhoneIcon } from '@/components/icons';

/** Statically generate one page per service-area community. */
export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const content = getLocationContent(params.slug);
  if (!content) return {};
  return buildMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: `/locations/${content.slug}`,
  });
}

export default function LocationPage({ params }: { params: { slug: string } }) {
  const content = getLocationContent(params.slug);
  if (!content) notFound();

  const otherLocations = locations.filter((l) => l.slug !== content.slug);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Service Area', path: '/locations' },
          { name: content.name, path: `/locations/${content.slug}` },
        ]}
      />
      <PageHero
        eyebrow={`Window cleaning in ${content.name}, IL`}
        title={`Window Cleaning in ${content.name}`}
        subtitle={content.heroSubtitle}
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">
            Get a Free Quote
          </Link>
          <a href={`tel:${siteConfig.phoneHref}`} className="btn-ghost">
            <PhoneIcon className="h-5 w-5" />
            {siteConfig.phone}
          </a>
        </div>
      </PageHero>

      <section className="py-16">
        <div className="container-page grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="prose-page">
            <h2>Your local window cleaner in {content.name}</h2>
            {content.intro.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <h2>Homes in {content.name}</h2>
            <p>{content.residential}</p>

            <h2>Businesses in {content.name}</h2>
            <p>{content.commercial}</p>

            <div className="not-prose mt-6 flex flex-wrap gap-3">
              {services.map((s) => (
                <Link key={s.slug} href={s.path} className="btn-ghost">
                  {s.shortName} window cleaning
                </Link>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-sky-100 bg-sky-50/60 p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <MapPinIcon className="h-5 w-5 text-sky-500" />
                {content.landmarksHeading}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {content.landmarks.map((spot) => (
                  <li key={spot} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass-500" />
                    <span>{spot}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-grass-100 bg-grass-50/50 p-6">
              <p className="text-slate-700">{content.closing}</p>
              <Link href="/contact" className="btn-primary mt-4">
                Get your free quote
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-sky-fade py-16">
        <div className="container-page">
          <h2 className="text-center text-2xl font-extrabold text-slate-900">Other areas we serve</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherLocations.map((location) => (
              <LocationCard key={location.slug} location={location} />
            ))}
          </div>
        </div>
      </section>

      <QuoteCTA heading={`Brighter windows in ${content.name}`} />
    </>
  );
}
