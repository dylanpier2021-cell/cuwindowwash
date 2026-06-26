import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { posts } from '@/lib/posts';
import { BlogCard } from '@/components/Cards';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuoteCTA from '@/components/QuoteCTA';

export const metadata: Metadata = buildMetadata({
  title: 'Window Cleaning Blog',
  description:
    'Tips and friendly advice on window cleaning for Champaign-Urbana homes and businesses, from how often to clean to what to expect from a professional visit.',
  path: '/blog',
});

export default function BlogIndexPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]}
      />
      <PageHero
        eyebrow="The blog"
        title="Tips for brighter windows"
        subtitle="Honest, plain-spoken advice about caring for your windows, from someone who cleans them for a living."
      />

      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <QuoteCTA />
    </>
  );
}
