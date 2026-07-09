import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { SparkleIcon } from '@/components/icons';
import StarRating from '@/components/StarRating';

/**
 * /review
 * ----------------------------------------------------------------------------
 * The star funnel customers reach from a review card, text, or email. Five
 * stars, nothing else: 4-5 go to the public Google review page, 1-3 go to the
 * private /feedback page.
 *
 * Deliberately noindex. This is a direct-link landing page, not something we
 * want competing in search results, and Google discourages indexing
 * review-gating pages.
 */
export const metadata: Metadata = {
  title: `Leave a Review | ${siteConfig.businessName} Window Cleaning`,
  description: `Tell us how ${siteConfig.businessName} Window Cleaning did. It takes just a few seconds.`,
  alternates: { canonical: `${siteConfig.url}/review` },
  robots: { index: false, follow: false },
};

export default function ReviewPage() {
  return (
    <section className="relative overflow-hidden bg-sky-fade">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SparkleIcon className="absolute left-[10%] top-12 h-7 w-7 animate-sparkle text-sky-300" />
        <SparkleIcon className="absolute right-[12%] top-20 h-6 w-6 animate-sparkle text-grass-300" />
        <SparkleIcon className="absolute left-[44%] bottom-10 h-5 w-5 animate-sparkle text-sky-200" />
      </div>

      <div className="container-page relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <span className="eyebrow mb-4">{siteConfig.businessName} Window Cleaning</span>
        <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
          How did we do?
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          Your feedback means the world to a small, local business. Tap a star to rate your experience.
        </p>

        <div className="mt-10">
          <StarRating googleReviewUrl={siteConfig.googleReviewUrl} />
        </div>
      </div>
    </section>
  );
}
