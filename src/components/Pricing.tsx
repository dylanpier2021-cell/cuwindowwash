import Link from 'next/link';
import { CheckIcon } from './icons';

/**
 * Transparent pricing structure.
 *
 * Explains HOW pricing works (what a quote is based on) and the value
 * proposition, rather than hiding the ball. Every quote is free and custom.
 *
 * TODO (Noah to provide): add real starting dollar figures once available, for
 * example "Most homes start around $___" or a small starting-price table. Until
 * then, do NOT show invented numbers. Present the transparent approach only.
 */
const factors = [
  {
    title: 'The size of your property',
    body: 'A cozy bungalow and a large two-story home are different jobs, so your quote reflects the actual work.',
  },
  {
    title: 'How many windows, and what type',
    body: 'Standard windows, large picture windows, divided-light panes, and harder-to-reach windows all factor in.',
  },
  {
    title: 'Interior, exterior, or both',
    body: 'You choose what you want cleaned. Exterior-only costs less than a full interior and exterior visit.',
  },
  {
    title: 'Any add-ons you want',
    body: 'Screens, tracks and sills, and hard water stain treatment can be added depending on your needs.',
  },
  {
    title: 'One-time or recurring',
    body: 'Recurring maintenance plans for homes and businesses are priced to reward a regular schedule.',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-16">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4">Simple, honest pricing</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Fair, custom pricing with no surprises
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Every home and business is different, so every quote is custom. Rather than a one-size-fits-all price, Noah
            looks at your specific property and gives you a clear, fair number up front. Here is what your quote is based
            on.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
          {factors.map((factor) => (
            <div key={factor.title} className="flex items-start gap-3 rounded-2xl border border-sky-100 bg-white p-5 shadow-card">
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-grass-500" />
              <span>
                <span className="block font-bold text-slate-900">{factor.title}</span>
                <span className="mt-1 block text-sm text-slate-600">{factor.body}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-grass-100 bg-grass-50/50 p-6 text-center">
          <p className="text-lg font-bold text-slate-900">Your quote is always free, custom, and yours to keep.</p>
          <p className="mt-2 text-slate-600">
            No obligation and no pressure. Tell Noah about your property and you will get a clear price for exactly what
            you want done.
          </p>
          {/* TODO (Noah): once you set them, add starting price ranges here, e.g.
              "Most homes start around $___ for exterior, $___ for interior and exterior." */}
          <Link href="/contact" className="btn-primary mt-5">
            Get your free quote
          </Link>
        </div>
      </div>
    </section>
  );
}
