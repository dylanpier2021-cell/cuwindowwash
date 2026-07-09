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

const service = getService('residential-window-cleaning')!;

export const metadata: Metadata = buildMetadata({
  title: 'Residential Window Cleaning',
  description:
    'Residential window cleaning in Champaign-Urbana: interior and exterior glass, screens, tracks, sills, and hard water stain removal. Brighter rooms, streak-free results.',
  path: service.path,
  image: '/images/service-residential.jpg',
});

const includes = [
  { title: 'Interior and exterior glass', body: 'Both sides of your windows cleaned to a clear, streak-free finish.' },
  { title: 'Screens', body: 'Screens removed, gently cleaned, and put back so airflow and views stay fresh.' },
  { title: 'Tracks and sills', body: 'The dirt, dead bugs, and grime that collect in tracks and on sills wiped out.' },
  { title: 'Hard water stain removal', body: 'Mineral spots from sprinklers and runoff treated and reduced where possible.' },
];

const goodFor = [
  'Spring and fall refreshes',
  'Getting your home ready to sell or show',
  'Welcoming guests for the holidays',
  'After construction or remodeling dust',
  'Anyone who just misses the sunshine indoors',
];

export default function ResidentialPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: 'Residential Window Cleaning',
          description:
            'Interior and exterior residential window cleaning including screens, tracks, sills, and hard water stain removal across the Champaign-Urbana area.',
          path: service.path,
          serviceType: 'Residential window cleaning',
        })}
      />
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Residential', path: service.path },
        ]}
      />
      <PageHero
        eyebrow="For your home"
        title="Residential Window Cleaning"
        subtitle="Brighter rooms, clearer views, and a home that just feels freshly cared for — inside and out."
      />

      <section className="py-16">
        <div className="container-page grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose-page">
            <h2>Let the sunshine back in</h2>
            <p>
              Over a season, your windows quietly collect rain spots, pollen, dust, fingerprints, and the film that builds
              up from everyday life. You often do not notice how much light you are losing until it is gone. A
              professional cleaning brings it all back. Rooms feel bigger and brighter, and the view out your favorite
              window looks the way it should.
            </p>
            <p>
              I clean both sides of the glass by hand with the right tools for a finish that is genuinely clear, not just
              smeared around. Then I take care of the parts most people skip. Screens, tracks, and sills all get
              attention, because a clean window is the whole window, not just the pane.
            </p>

            <h2>What is included</h2>
            <ul className="not-prose grid gap-3 sm:grid-cols-2">
              {includes.map((item) => (
                <li key={item.title} className="rounded-2xl border border-sky-100 bg-white p-4 shadow-card">
                  <span className="flex items-center gap-2 font-bold text-slate-900">
                    <CheckIcon className="h-5 w-5 text-grass-500" />
                    {item.title}
                  </span>
                  <span className="mt-1 block text-sm text-slate-600">{item.body}</span>
                </li>
              ))}
            </ul>

            <h2>Who it is for</h2>
            <p>Residential cleaning is a great fit for so many moments. A few of the most popular:</p>
            <ul>
              {goodFor.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>

            <h2>Seasonal value</h2>
            <p>
              In central Illinois, windows take a beating from pollen in spring, storms and dust in summer, and that fine
              grit that blows around in fall. Many homeowners book a cleaning once or twice a year to stay ahead of it,
              often in spring and again in autumn. I am happy to recommend a rhythm that fits your home and your budget,
              with no pressure to sign up for anything.
            </p>
            <p className="not-prose">
              <Link href="/contact" className="btn-primary">
                Get your free home quote
              </Link>
            </p>
          </div>

          <aside className="space-y-6">
            <div className="overflow-hidden rounded-5xl bg-white p-3 shadow-soft-lg">
              {/* Licensed stock photo (Pexels), windows only. SWAP POINT: real photo of a clean home window. */}
              <Image
                src="/images/service-residential.jpg"
                alt="A charming home with large, clean, multi-pane windows"
                width={1200}
                height={900}
                className="h-auto w-full rounded-4xl object-cover"
              />
            </div>
            <div className="rounded-3xl border border-grass-100 bg-grass-50/50 p-6">
              <h2 className="text-lg font-bold text-slate-900">Quick facts</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass-600" />
                  Interior, exterior, or both
                </li>
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass-600" />
                  One-time or seasonal visits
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

      <QuoteCTA heading="Brighter windows are one quick form away" />
    </>
  );
}
