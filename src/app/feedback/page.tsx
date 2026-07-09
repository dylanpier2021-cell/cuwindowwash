import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/siteConfig';
import { SparkleIcon, PhoneIcon, MailIcon } from '@/components/icons';
import FeedbackForm from '@/components/FeedbackForm';

/**
 * /feedback
 * ----------------------------------------------------------------------------
 * The private landing page for anyone who rated 1-3 stars on /review. The goal
 * is simple: hear the problem directly and get a chance to fix it, rather than
 * losing the customer to a public low review.
 *
 * Noindex, like /review. It is a direct-link page only.
 */
export const metadata: Metadata = {
  title: `Share Your Feedback | ${siteConfig.businessName} Window Cleaning`,
  description: `Tell ${siteConfig.businessName} Window Cleaning what went wrong so we can make it right.`,
  alternates: { canonical: `${siteConfig.url}/feedback` },
  robots: { index: false, follow: false },
};

export default function FeedbackPage({ searchParams }: { searchParams: { rating?: string } }) {
  // Only accept the 1-3 range this page is meant for; anything else is treated
  // as "no rating" so the page still works if visited directly.
  const parsed = Number(searchParams.rating);
  const rating = Number.isInteger(parsed) && parsed >= 1 && parsed <= 3 ? parsed : null;

  return (
    <section className="relative overflow-hidden bg-sky-fade">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SparkleIcon className="absolute left-[8%] top-14 h-6 w-6 animate-sparkle text-sky-300" />
        <SparkleIcon className="absolute right-[10%] top-24 h-5 w-5 animate-sparkle text-grass-300" />
      </div>

      <div className="container-page relative py-16 sm:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            We want to make this right
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-lg text-slate-600">
            We are sorry your experience was not five stars. {siteConfig.businessName} is a small local business, and
            your honest feedback goes straight to the owner so it can be fixed.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={`tel:${siteConfig.phoneHref}`} className="btn-primary">
              <PhoneIcon className="h-5 w-5" />
              Call or text {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="btn-ghost">
              <MailIcon className="h-5 w-5" />
              Email us
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-xl">
          <FeedbackForm rating={rating} ownerEmail={siteConfig.email} />
        </div>

        <p className="mx-auto mt-8 max-w-lg text-center text-sm text-slate-500">
          <Link href="/" className="font-semibold text-sky-700 hover:text-sky-800">
            Back to home
          </Link>
        </p>
      </div>
    </section>
  );
}
