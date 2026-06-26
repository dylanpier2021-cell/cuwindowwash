import Link from 'next/link';
import { siteConfig } from '@/siteConfig';
import { SparkleIcon, PhoneIcon } from '@/components/icons';

export default function NotFound() {
  return (
    <section className="bg-sky-fade">
      <div className="container-page py-24 text-center">
        <SparkleIcon className="mx-auto h-10 w-10 animate-sparkle text-sky-400" />
        <p className="mt-4 text-sm font-bold uppercase tracking-widest text-sky-600">Page not found</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          That window looks a little foggy
        </h1>
        <p className="mx-auto mt-3 max-w-md text-slate-600">
          We could not find the page you were looking for. Let us get you back to something clear.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
          <Link href="/services" className="btn-ghost">
            View services
          </Link>
          <a href={`tel:${siteConfig.phoneHref}`} className="btn-ghost">
            <PhoneIcon className="h-5 w-5" />
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
