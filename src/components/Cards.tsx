import Link from 'next/link';
import Image from 'next/image';
import type { ServiceSummary } from '@/lib/services';
import type { LocationSummary } from '@/lib/locations';
import type { PostMeta } from '@/lib/posts';
import { CheckIcon, HomeIcon, StoreIcon, MapPinIcon, SparkleIcon } from './icons';

const serviceIcons: Record<string, typeof HomeIcon> = {
  'residential-window-cleaning': HomeIcon,
  'commercial-window-cleaning': StoreIcon,
};

export function ServiceCard({ service }: { service: ServiceSummary }) {
  const Icon = serviceIcons[service.slug] ?? HomeIcon;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-5xl border border-sky-100 bg-white p-8 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <SparkleIcon
        aria-hidden="true"
        className="absolute right-5 top-5 h-6 w-6 text-sky-200 transition group-hover:animate-sparkle group-hover:text-sky-300"
      />
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-soft">
        <Icon className="h-7 w-7" />
      </span>
      <h3 className="mt-5 text-xl font-bold text-slate-900">{service.name}</h3>
      <p className="mt-2 text-slate-600">{service.blurb}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-600">
        {service.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass-500" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <Link
        href={service.path}
        className="mt-6 inline-flex items-center gap-1 font-semibold text-sky-700 group-hover:gap-2"
      >
        Learn more
        <span aria-hidden="true">&rarr;</span>
      </Link>
    </article>
  );
}

export function LocationCard({ location }: { location: LocationSummary }) {
  return (
    <Link
      href={location.path}
      className="group flex items-start gap-4 rounded-4xl border border-sky-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-grass-100 text-grass-600 transition group-hover:bg-grass-500 group-hover:text-white">
        <MapPinIcon className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-lg font-bold text-slate-900">{location.name}</span>
        <span className="mt-1 block text-sm text-slate-600">{location.teaser}</span>
      </span>
    </Link>
  );
}

export function BlogCard({ post }: { post: PostMeta }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-5xl border border-sky-100 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <Link href={post.path} className="block overflow-hidden">
        {/* SWAP POINT: replace post images in /public/images with window-only photos. */}
        <Image
          src={post.image}
          alt={post.imageAlt}
          width={640}
          height={360}
          className="aspect-[16/9] w-full object-cover transition group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-sky-600">
          <time dateTime={post.date}>{post.displayDate}</time>
          <span aria-hidden="true">&middot;</span>
          <span>{post.readingTime}</span>
        </div>
        <h3 className="mt-2 text-lg font-bold text-slate-900">
          <Link href={post.path} className="hover:text-sky-700">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
        <Link href={post.path} className="mt-4 inline-flex items-center gap-1 font-semibold text-sky-700 group-hover:gap-2">
          Read post
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
