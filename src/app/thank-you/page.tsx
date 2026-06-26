import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { buildMetadata } from '@/lib/seo';
import { posts } from '@/lib/posts';
import { BlogCard } from '@/components/Cards';
import { CheckIcon, PhoneIcon, SparkleIcon } from '@/components/icons';

export const metadata: Metadata = buildMetadata({
  title: 'Thank You',
  description:
    'Thank you for reaching out to Noah Green Window Cleaning. Your request has been received and Noah will get back to you quickly with your free quote.',
  path: '/thank-you',
});

export default function ThankYouPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-sky-fade">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <SparkleIcon className="absolute left-[10%] top-12 h-7 w-7 animate-sparkle text-sky-300" />
          <SparkleIcon className="absolute right-[12%] top-20 h-6 w-6 animate-sparkle text-grass-300" />
          <SparkleIcon className="absolute left-[44%] bottom-10 h-5 w-5 animate-sparkle text-sky-200" />
        </div>
        <div className="container-page relative py-20 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-grass-500 text-white shadow-soft">
            <CheckIcon className="h-8 w-8" />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Thank you. Your request is in.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
            Thanks for reaching out to {siteConfig.businessName}. We have received your details and Noah will get back to
            you quickly with your free quote.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">
              Back to home
            </Link>
            <a href={`tel:${siteConfig.phoneHref}`} className="btn-ghost">
              <PhoneIcon className="h-5 w-5" />
              Call or text {siteConfig.phone}
            </a>
          </div>
          <p className="mx-auto mt-6 max-w-md text-sm text-slate-500">
            Need anything sooner, or want to add a detail? Call or text the number above, or email{' '}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold text-sky-700 hover:text-sky-800">
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <h2 className="text-center text-2xl font-extrabold text-slate-900">While you wait, a little reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
