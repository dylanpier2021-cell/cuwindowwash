import Link from 'next/link';
import { siteConfig } from '@/siteConfig';
import { StarIcon } from './icons';

/**
 * REAL CUSTOMER TESTIMONIALS.
 * ----------------------------------------------------------------------------
 * These are genuine reviews left for Noah on the CU Window Wash Google Business
 * Profile, quoted verbatim. Names are shown exactly as the reviewers posted them
 * publicly on Google. Add new ones here as they come in, and keep the quote text
 * unchanged so nothing is misrepresented.
 * ----------------------------------------------------------------------------
 */
type Testimonial = {
  quote: string;
  /** Reviewer name exactly as shown on the public Google review. */
  name: string;
  rating: number;
};

const testimonials: Testimonial[] = [
  {
    quote:
      'They did a fantastic job on my windows. Communication was great, they showed up on time, and finished very quickly. Will definitely use them again.',
    name: 'Jen Savener',
    rating: 5,
  },
  {
    quote:
      'Just had Noah do all my windows inside and out. What a great job. Very nice and hard working entrepreneur! Waiting for him to come do all our windows at our dealership!',
    name: 'Lori Shields',
    rating: 5,
  },
  {
    quote: 'Noah did an awesome job! Our windows have never been cleaner!',
    name: 'Ben Leitschuh',
    rating: 5,
  },
  {
    quote: 'Noah did a great job on our windows and was professional!',
    name: 'I Riggs',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-sky-fade py-16">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4">Kind words</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            What neighbors are saying
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Real reviews from folks around Champaign-Urbana, straight from our Google page.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <figure key={i} className="flex flex-col rounded-3xl border border-sky-100 bg-white p-6 shadow-card">
              <div className="flex items-center gap-1 text-grass-500" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, s) => (
                  <StarIcon key={s} className="h-4 w-4" />
                ))}
                <span className="ml-auto text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Google review
                </span>
              </div>
              <blockquote className="mt-4 flex-1 text-slate-700">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-slate-900">{t.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href={siteConfig.googleReviewUrl} className="btn-ghost" target="_blank" rel="noopener noreferrer">
            <StarIcon className="h-4 w-4 text-grass-500" />
            Leave a review on Google
          </Link>
        </div>
      </div>
    </section>
  );
}
