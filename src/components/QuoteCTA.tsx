import Link from 'next/link';
import { siteConfig } from '@/siteConfig';
import { PhoneIcon, SparkleIcon } from './icons';

type QuoteCTAProps = {
  /** Optional id so on-page anchor links can scroll to this band. */
  id?: string;
  heading?: string;
  subheading?: string;
};

/**
 * Free-quote call to action band.
 *
 * IMPORTANT: This does NOT embed the lead form. There is exactly ONE form on the
 * entire site, and it lives only on the Contact page (/contact). This band is a
 * button that sends visitors to that single form. Reuse it anywhere you want a
 * "Get a Free Quote" prompt without duplicating the form.
 */
export default function QuoteCTA({
  id = 'quote',
  heading = 'Ready for windows you can actually see through?',
  subheading = 'Tell me about your place and I’ll send over a free, no-pressure quote. I’ll get back to you fast.',
}: QuoteCTAProps) {
  return (
    <section id={id} className="scroll-mt-24 bg-sky-fade py-16">
      <div className="container-page">
        <div className="relative mx-auto max-w-2xl overflow-hidden rounded-5xl border border-sky-100 bg-white p-8 text-center shadow-soft-lg sm:p-12">
          <SparkleIcon aria-hidden="true" className="absolute right-6 top-6 h-6 w-6 animate-sparkle text-sky-200" />
          <SparkleIcon aria-hidden="true" className="absolute left-7 bottom-7 h-5 w-5 animate-sparkle text-grass-200" />
          <span className="eyebrow mb-4">Free, no pressure</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{heading}</h2>
          <p className="mt-3 text-lg text-slate-600">{subheading}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-primary btn-lg">
              Get my free quote
            </Link>
            <a href={`tel:${siteConfig.phoneHref}`} className="btn-ghost btn-lg">
              <PhoneIcon className="h-5 w-5" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
