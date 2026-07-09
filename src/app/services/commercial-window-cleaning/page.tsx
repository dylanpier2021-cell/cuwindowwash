import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { buildMetadata } from '@/lib/seo';
import { getService } from '@/lib/services';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuoteCTA from '@/components/QuoteCTA';
import JsonLd from '@/components/JsonLd';
import { serviceSchema } from '@/lib/schema';
import { CheckIcon } from '@/components/icons';

const service = getService('commercial-window-cleaning')!;

export const metadata: Metadata = buildMetadata({
  title: 'Commercial Window Cleaning',
  description:
    'Commercial window cleaning in Champaign-Urbana for storefronts, offices, and small business properties. Recurring maintenance plans and flexible, low-disruption scheduling.',
  path: service.path,
  image: '/images/service-commercial.jpg',
});

const properties = [
  { title: 'Storefronts and retail', body: 'Spotless display windows that pull people in and show you care about the details.' },
  { title: 'Offices and professional suites', body: 'Clean glass and clear views that make a sharp impression on clients and staff.' },
  { title: 'Small business and multi-unit', body: 'Cafes, salons, clinics, and small plazas kept looking their best.' },
  { title: 'Entryways and glass doors', body: 'The first thing customers touch and see, kept clean and inviting.' },
];

const planPerks = [
  'Recurring maintenance plans (monthly, quarterly, or seasonal)',
  'Flexible scheduling around your busy hours',
  'Low-disruption visits, in and out cleanly',
  'A consistent point of contact in Noah',
];

export default function CommercialPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: 'Commercial Window Cleaning',
          description:
            'Commercial window cleaning for storefronts, offices, and small business properties in the Champaign-Urbana area, with recurring maintenance plans and flexible scheduling.',
          path: service.path,
          serviceType: 'Commercial window cleaning',
        })}
      />
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Commercial', path: service.path },
        ]}
      />
      <PageHero
        eyebrow="For your business"
        title="Commercial Window Cleaning"
        subtitle="Bright, welcoming glass that makes a great first impression — on a schedule that fits how you actually work."
      />

      <section className="py-16">
        <div className="container-page grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose-page">
            <h2>Your windows are your first impression</h2>
            <p>
              Before a customer reads your sign or talks to your team, they see your windows. Streaky, dusty glass quietly
              tells people you might be cutting corners elsewhere too. Clean, bright windows do the opposite. They signal
              that you run a sharp, cared-for business, and they make your whole storefront feel more inviting.
            </p>
            <p>
              I work with local businesses across Champaign-Urbana to keep their glass looking professional without
              getting in the way of the workday. Whether you need a one-time refresh before a big event or a regular
              schedule that you never have to think about, I can build something that fits.
            </p>

            <h2>Properties I clean</h2>
            <ul className="not-prose grid gap-3 sm:grid-cols-2">
              {properties.map((item) => (
                <li key={item.title} className="rounded-2xl border border-sky-100 bg-white p-4 shadow-card">
                  <span className="flex items-center gap-2 font-bold text-slate-900">
                    <CheckIcon className="h-5 w-5 text-grass-500" />
                    {item.title}
                  </span>
                  <span className="mt-1 block text-sm text-slate-600">{item.body}</span>
                </li>
              ))}
            </ul>

            <h2>Recurring maintenance plans</h2>
            <p>
              The easiest way to keep a great first impression is to never let it slip in the first place. A recurring
              plan keeps your windows consistently clean so you do not have to remember to book it. We pick a rhythm that
              matches your foot traffic and your storefront, and I take it from there.
            </p>
            <ul>
              {planPerks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>

            <h2>Flexible, low-disruption scheduling</h2>
            <p>
              I know a crowded entrance or a distracted lobby is the last thing you need during business hours. We can
              schedule around your open and close times, slower parts of the week, or whatever works for your space. The
              goal is simple. Clean windows, zero hassle for you and your customers.
            </p>
            <p className="not-prose">
              <Link href="/contact" className="btn-primary">
                Request a commercial quote
              </Link>
            </p>
          </div>

          <aside className="space-y-6">
            <div className="overflow-hidden rounded-5xl bg-white p-3 shadow-soft-lg">
              {/* Licensed stock photo (Pexels), windows only. SWAP POINT: real photo of a clean storefront or office. */}
              <Image
                src="/images/service-commercial.jpg"
                alt="A sunlit storefront with large, spotless glass windows under a bright blue sky"
                width={1200}
                height={900}
                className="h-auto w-full rounded-4xl object-cover"
              />
            </div>
            <div className="rounded-3xl border border-grass-100 bg-grass-50/50 p-6">
              <h2 className="text-lg font-bold text-slate-900">Great for</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass-600" />
                  Downtown and Campustown storefronts
                </li>
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass-600" />
                  Offices and professional suites
                </li>
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass-600" />
                  Serving {siteConfig.serviceAreaRegion}
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <QuoteCTA heading="Let us keep your storefront sharp" />
    </>
  );
}
