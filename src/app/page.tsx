import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { buildMetadata } from '@/lib/seo';
import { services } from '@/lib/services';
import { locations } from '@/lib/locations';
import { posts } from '@/lib/posts';
import { faqs } from '@/lib/faqs';
import { ServiceCard, LocationCard, BlogCard } from '@/components/Cards';
import TrustBand from '@/components/TrustBand';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import FaqList from '@/components/FaqList';
import QuoteCTA from '@/components/QuoteCTA';
import { SparkleIcon, PhoneIcon, CheckIcon } from '@/components/icons';

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.businessName} | ${siteConfig.tagline}`,
  description:
    'Friendly, dependable window cleaning for homes and businesses in Champaign, Urbana, and the surrounding area. Get a free quote from Noah at CU Window Wash today.',
  path: '/',
});

const heroPoints = ['Homes & businesses', 'Inside & out', 'Owned by an actual neighbor'];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-sky-fade">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <SparkleIcon className="absolute left-[6%] top-16 h-7 w-7 animate-sparkle text-sky-300" />
          <SparkleIcon className="absolute right-[40%] top-10 h-5 w-5 animate-sparkle text-grass-300" />
          <SparkleIcon className="absolute left-[45%] bottom-12 h-4 w-4 animate-sparkle text-sky-200" />
        </div>
        <div className="container-page relative grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-5">
              <SparkleIcon className="h-4 w-4" />
              Champaign-Urbana window cleaning
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
              Windows so clear you&apos;ll{' '}
              <span className="text-sky-500">check twice</span> for glass
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Hey, I&apos;m Noah &mdash; and CU Window Wash is my little local shop. I clean windows the careful way
              &mdash; glass, screens, tracks, the works &mdash; so more sunshine gets in and your place looks bright and
              happy again. Friendly, dependable, and proudly Champaign-Urbana.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-slate-700">
              {heroPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-grass-500" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-primary btn-lg">
                Get my free quote
              </Link>
              <a href={`tel:${siteConfig.phoneHref}`} className="btn-ghost btn-lg">
                <PhoneIcon className="h-5 w-5" />
                {siteConfig.phone}
              </a>
            </div>
            <p className="mt-4 text-sm font-medium text-slate-500">{siteConfig.serviceAreaShort}</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-sky-700 ring-1 ring-sky-100">
              <SparkleIcon className="h-3.5 w-3.5" />
              Fun fact: clean windows can let in up to a third more daylight. Cheaper than a new lamp.
            </p>
          </div>

          <div className="relative animate-floaty">
            <div className="mx-auto max-w-sm overflow-hidden rounded-5xl bg-white p-3 shadow-soft-lg">
              {/* Real photo of Noah Green, the owner, provided by the owner. */}
              <Image
                src="/images/noah-owner.jpg"
                alt="Noah Green, owner of CU Window Wash, giving a thumbs up and holding his window-cleaning brush outside a Champaign-Urbana home"
                width={360}
                height={640}
                priority
                className="h-auto w-full rounded-4xl object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-6 hidden rounded-2xl bg-grass-500 px-4 py-3 text-sm font-extrabold text-white shadow-soft animate-floaty-slow sm:flex sm:items-center sm:gap-2">
              <SparkleIcon className="h-4 w-4" />
              Hi, I&apos;m Noah
            </div>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-16">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mb-4">What I clean</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Homes and businesses, same sparkle
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Two focused services. Same careful, slightly obsessive clean either way.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/services" className="btn-ghost">
              See everything I do
            </Link>
          </div>
        </div>
      </section>

      <TrustBand />
      <HowItWorks />

      {/* Service area */}
      <section className="bg-sky-fade py-16">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mb-4">Proudly local</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              I clean windows all over the county
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              From Champaign to Mahomet and the towns in between &mdash; if you&apos;re nearby, I&apos;ve probably got you.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => (
              <LocationCard key={location.slug} location={location} />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* FAQ teaser */}
      <FaqList faqs={faqs} limit={4} showAllLink />

      {/* Blog teaser */}
      <section className="bg-sky-fade py-16">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mb-4">From the blog</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Tips for brighter windows
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Free-quote CTA band. The single lead form lives only on /contact. */}
      <QuoteCTA />
    </>
  );
}
