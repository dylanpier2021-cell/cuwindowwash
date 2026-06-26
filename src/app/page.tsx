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
  title: `${siteConfig.businessName} Window Cleaning | ${siteConfig.tagline}`,
  description:
    'Friendly, dependable window cleaning for homes and businesses in Champaign, Urbana, and the surrounding area. Get a free quote from Noah Green today.',
  path: '/',
});

const heroPoints = ['Homes and businesses', 'Inside and out', 'Locally owned and operated'];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-sky-fade">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <SparkleIcon className="absolute left-[6%] top-16 h-7 w-7 animate-sparkle text-sky-300" />
          <SparkleIcon className="absolute right-[40%] top-10 h-5 w-5 animate-sparkle text-grass-300" />
        </div>
        <div className="container-page relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-5">
              <SparkleIcon className="h-4 w-4" />
              Champaign-Urbana window cleaning
            </span>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Crystal-clear windows for Champaign-Urbana homes and businesses
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Hi, I am Noah. I clean windows the careful way, inside and out, so your home or business shines. Friendly,
              dependable, and proudly local.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-700">
              {heroPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-grass-500" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-primary">
                Get a Free Quote
              </Link>
              <a href={`tel:${siteConfig.phoneHref}`} className="btn-ghost">
                <PhoneIcon className="h-5 w-5" />
                {siteConfig.phone}
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-500">{siteConfig.serviceAreaShort}</p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-4xl bg-white p-3 shadow-soft">
              {/* Licensed stock photo (Pexels). SWAP POINT: replace with a real photo of Noah's work. */}
              <Image
                src="/images/hero-window-cleaning.jpg"
                alt="A professional cleaning a window to a clear, streak-free shine"
                width={1600}
                height={1080}
                priority
                className="h-auto w-full rounded-3xl object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-6 hidden rounded-2xl bg-grass-500 px-4 py-3 text-sm font-bold text-white shadow-soft sm:block">
              Bright, streak-free glass
            </div>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-16">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mb-4">What we clean</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Window cleaning for homes and businesses
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Two focused services, done with the same care and attention to detail.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/services" className="btn-ghost">
              See all services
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
              Serving Champaign County
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Noah cleans windows across these central-Illinois communities and the areas in between.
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
