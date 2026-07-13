import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { buildMetadata } from '@/lib/seo';
import { faqs } from '@/lib/faqs';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import LeadForm from '@/components/LeadForm';
import FaqList from '@/components/FaqList';
import { PhoneIcon, MailIcon, MapPinIcon, CheckIcon } from '@/components/icons';

export const metadata: Metadata = buildMetadata({
  title: 'Contact and Free Quote',
  description:
    'Request a free window cleaning quote from Noah at CU Window Wash for your Champaign-Urbana home or business. Call, text, or fill out the quick form to get started.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />
      <PageHero
        eyebrow="Get in touch"
        title="Get your free quote"
        subtitle="Tell Noah a little about your windows and what you would like cleaned. We will get back to you quickly with your free quote."
      />

      <section className="py-16">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          {/* Contact details */}
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Reach Noah directly</h2>
            <p className="mt-2 text-slate-600">
              Prefer to call or text? Go right ahead. Otherwise, fill out the form and it comes straight to Noah.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3 rounded-2xl border border-sky-100 bg-white p-4 shadow-card">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-600">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-wide text-slate-500">Call or text</span>
                  <a href={`tel:${siteConfig.phoneHref}`} className="text-lg font-bold text-slate-900 hover:text-sky-700">
                    {siteConfig.phone}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-2xl border border-sky-100 bg-white p-4 shadow-card">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-600">
                  <MailIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-wide text-slate-500">Email</span>
                  <a href={`mailto:${siteConfig.email}`} className="text-lg font-bold text-slate-900 hover:text-sky-700">
                    {siteConfig.email}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-2xl border border-sky-100 bg-white p-4 shadow-card">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-600">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-wide text-slate-500">Service area</span>
                  <span className="text-base font-semibold text-slate-800">{siteConfig.serviceAreaShort}</span>
                </span>
              </li>
            </ul>

            <div className="mt-6 rounded-2xl border border-grass-100 bg-grass-50/50 p-5">
              <h3 className="text-base font-bold text-slate-900">What happens next</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass-600" />
                  You send your details with the form.
                </li>
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass-600" />
                  Noah replies with a free quote and confirms scheduling.
                </li>
                <li className="flex gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass-600" />
                  We get your windows crystal clear.
                </li>
              </ul>
              {/* TODO (Noah to confirm): add a specific response-time line once confirmed. */}
            </div>
          </div>

          {/* The single compliant lead form (GHL embed). Handles fields, the two
              consent checkboxes, Privacy/Terms links, and the thank-you redirect. */}
          <div className="rounded-4xl bg-white p-3 shadow-card sm:p-5">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* Full FAQ with structured data */}
      <div id="faq" className="scroll-mt-24">
        <FaqList faqs={faqs} withSchema heading="Questions before you book?" />
      </div>

      <section className="bg-sky-fade py-12">
        <div className="container-page text-center">
          <p className="text-slate-600">
            Want to learn more first? Read{' '}
            <Link href="/about" className="font-semibold text-sky-700 hover:text-sky-800">
              Noah&apos;s story
            </Link>{' '}
            or browse the{' '}
            <Link href="/services" className="font-semibold text-sky-700 hover:text-sky-800">
              services
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
