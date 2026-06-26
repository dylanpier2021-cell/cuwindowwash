import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { buildMetadata } from '@/lib/seo';
import { services } from '@/lib/services';
import { ServiceCard } from '@/components/Cards';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import HowItWorks from '@/components/HowItWorks';
import Pricing from '@/components/Pricing';
import QuoteCTA from '@/components/QuoteCTA';
import { CheckIcon } from '@/components/icons';

export const metadata: Metadata = buildMetadata({
  title: 'Window Cleaning Services',
  description:
    'Residential and commercial window cleaning across Champaign-Urbana. Interior and exterior glass, screens, tracks, sills, and recurring plans for businesses.',
  path: '/services',
});

const included = [
  'Interior and exterior glass',
  'Screens gently cleaned',
  'Window tracks and sills',
  'Hard water stain treatment',
  'Careful, tidy work',
  'A clear, fair quote first',
];

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />
      <PageHero
        eyebrow="Our services"
        title="Window cleaning done with care"
        subtitle={`Whether it is your home or your business, ${siteConfig.businessName} brings the same detail-oriented approach to every pane in ${siteConfig.serviceAreaRegion}.`}
      />

      <section className="py-16">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="bg-sky-fade py-16">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-4">What is included</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              More than a quick wipe-down
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              A real window cleaning is about the whole window, not just the glass. Here is what Noah pays attention to on
              a typical visit.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-2xl border border-sky-100 bg-white p-4 shadow-card">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-grass-500" />
                <span className="font-semibold text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Pricing />

      <HowItWorks />

      <section className="py-12">
        <div className="container-page rounded-4xl border border-sky-100 bg-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-extrabold text-slate-900">Not sure which service you need?</h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-600">
            Tell Noah a little about your property and he will point you in the right direction with a free quote.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/services/residential-window-cleaning" className="btn-ghost">
              Residential
            </Link>
            <Link href="/services/commercial-window-cleaning" className="btn-ghost">
              Commercial
            </Link>
            <Link href="/contact" className="btn-primary">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

      <QuoteCTA />
    </>
  );
}
