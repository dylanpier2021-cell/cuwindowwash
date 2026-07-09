import Image from 'next/image';
import Link from 'next/link';
import type { PostMeta } from '@/lib/posts';
import { posts } from '@/lib/posts';
import Breadcrumbs from './Breadcrumbs';
import JsonLd from './JsonLd';
import QuoteCTA from './QuoteCTA';
import { BlogCard } from './Cards';
import { articleSchema } from '@/lib/schema';

/**
 * Shared chrome for a blog post: breadcrumbs, Article schema, header, hero
 * image, the article body (children), and a related-posts + quote footer.
 * Keeps every post consistent while each body stays unique.
 */
export default function ArticleLayout({ meta, children }: { meta: PostMeta; children: React.ReactNode }) {
  const related = posts.filter((p) => p.slug !== meta.slug);

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: meta.title,
          description: meta.description,
          path: meta.path,
          datePublished: meta.date,
          image: meta.image,
        })}
      />
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: meta.title, path: meta.path },
        ]}
      />

      <article className="py-12">
        <div className="container-page max-w-3xl">
          <header>
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-sky-600">
              <time dateTime={meta.date}>{meta.displayDate}</time>
              <span aria-hidden="true">&middot;</span>
              <span>{meta.readingTime}</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              {meta.title}
            </h1>
          </header>

          <div className="mt-8 overflow-hidden rounded-5xl bg-white p-2 shadow-soft-lg">
            {/* SWAP POINT: replace blog images in /public/images with window-only photos. */}
            <Image
              src={meta.image}
              alt={meta.imageAlt}
              width={960}
              height={540}
              priority
              className="h-auto w-full rounded-4xl object-cover"
            />
          </div>

          <div className="prose-page mt-10">{children}</div>

          <div className="mt-12 rounded-3xl border border-grass-100 bg-grass-50/50 p-6 text-center">
            <p className="text-lg font-bold text-slate-900">Ready for crystal-clear windows?</p>
            <p className="mt-1 text-slate-600">Get a free quote from Noah for your home or business.</p>
            <Link href="/contact" className="btn-primary mt-4">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </article>

      <section className="bg-sky-fade py-16">
        <div className="container-page">
          <h2 className="text-center text-2xl font-extrabold text-slate-900">Keep reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <QuoteCTA />
    </>
  );
}
