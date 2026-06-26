import { StarIcon } from './icons';

/**
 * PLACEHOLDER TESTIMONIALS.
 * ----------------------------------------------------------------------------
 * These are sample reviews written as examples ONLY. Swap each one for a real,
 * verifiable customer review before relying on them. Do not present placeholder
 * text as a genuine review in production.
 * TODO (Noah): replace name, city, and quote with real customer reviews.
 */
const placeholderTestimonials = [
  {
    quote: 'Our windows have not looked this clear in years. Friendly, on time, and the glass is spotless.',
    name: 'Sample Customer',
    city: 'Champaign, IL',
  },
  {
    quote: 'Noah did a great job on our storefront. The difference out front was night and day.',
    name: 'Sample Customer',
    city: 'Urbana, IL',
  },
  {
    quote: 'Easy to schedule, fair price, and he cleaned the tracks and screens too. Highly recommend.',
    name: 'Sample Customer',
    city: 'Savoy, IL',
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
          <p className="mt-3 text-sm font-semibold text-sky-700">
            Sample reviews shown below. Real customer reviews coming soon.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {placeholderTestimonials.map((t, i) => (
            <figure key={i} className="flex flex-col rounded-3xl border border-sky-100 bg-white p-6 shadow-card">
              <div className="flex gap-1 text-grass-500" aria-label="Five stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <StarIcon key={s} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-slate-700">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-slate-900">
                {t.name}
                <span className="block text-xs font-normal text-slate-500">{t.city}</span>
                <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wide text-sky-500">
                  Sample review
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
