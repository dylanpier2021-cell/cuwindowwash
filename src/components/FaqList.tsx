import Link from 'next/link';
import type { Faq } from '@/lib/faqs';
import JsonLd from './JsonLd';
import { faqSchema } from '@/lib/schema';

type FaqListProps = {
  faqs: Faq[];
  /** Show only the first N (used for the homepage teaser). */
  limit?: number;
  heading?: string;
  /** Emit FAQPage structured data. Use on one page per question set. */
  withSchema?: boolean;
  showAllLink?: boolean;
};

/**
 * Accessible FAQ accordion built on native <details>/<summary> so it works with
 * zero JavaScript. Used as a homepage teaser and in full on the contact page.
 */
export default function FaqList({ faqs, limit, heading = 'Frequently asked questions', withSchema = false, showAllLink = false }: FaqListProps) {
  const shown = limit ? faqs.slice(0, limit) : faqs;

  return (
    <section className="py-16">
      {withSchema && <JsonLd data={faqSchema(faqs)} />}
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4">Good questions</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{heading}</h2>
        </div>
        <div className="mx-auto mt-8 max-w-3xl space-y-3">
          {shown.map((faq) => (
            <details key={faq.question} className="group rounded-2xl border border-sky-100 bg-white p-5 shadow-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-bold text-slate-900">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sky-100 text-sky-600 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
        {showAllLink && (
          <div className="mt-8 text-center">
            <Link href="/contact#faq" className="btn-ghost">
              See all FAQs
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
