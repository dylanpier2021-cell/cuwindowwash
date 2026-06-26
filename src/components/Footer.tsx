import Link from 'next/link';
import { siteConfig, activeSocialLinks, currentYear } from '@/siteConfig';
import { services } from '@/lib/services';
import { locations } from '@/lib/locations';
import Logo from './Logo';
import { PhoneIcon, MailIcon, MapPinIcon } from './icons';

const socialLabels: Record<string, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  nextdoor: 'Nextdoor',
  googleBusiness: 'Google Business',
};

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-sky-100 bg-sky-50/60">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + contact (phone, email, service area on every page) */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">{siteConfig.shortDescription}</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="inline-flex items-center gap-2 font-semibold text-slate-700 hover:text-sky-700"
                >
                  <PhoneIcon className="h-4 w-4 text-sky-500" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 font-semibold text-slate-700 hover:text-sky-700"
                >
                  <MailIcon className="h-4 w-4 text-sky-500" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-600">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                <span>{siteConfig.serviceAreaShort}</span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services" className="text-slate-600 hover:text-sky-700">
                  All Services
                </Link>
              </li>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={s.path} className="text-slate-600 hover:text-sky-700">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service area */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">Service Area</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link href={l.path} className="text-slate-600 hover:text-sky-700">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company + legal */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-slate-600 hover:text-sky-700">
                  About Noah
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-slate-600 hover:text-sky-700">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-600 hover:text-sky-700">
                  Get a Free Quote
                </Link>
              </li>
              <li>
                <Link href={siteConfig.privacyPath} className="text-slate-600 hover:text-sky-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href={siteConfig.termsPath} className="text-slate-600 hover:text-sky-700">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>

            {activeSocialLinks.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {activeSocialLinks.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      className="font-semibold text-sky-700 hover:text-sky-800"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {socialLabels[s.key] ?? s.key}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-sky-100 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {siteConfig.businessName}. All rights reserved.
          </p>
          <p>
            {siteConfig.businessName} is locally owned and operated, serving {siteConfig.serviceAreaRegion}.
          </p>
        </div>
      </div>
    </footer>
  );
}
