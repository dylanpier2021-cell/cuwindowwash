export type PostMeta = {
  slug: string;
  path: string;
  title: string;
  description: string;
  excerpt: string;
  /** ISO date for Article schema and <time> tags. */
  date: string;
  /** Human-friendly date for display. */
  displayDate: string;
  readingTime: string;
  image: string;
  imageAlt: string;
};

/**
 * Blog post metadata. The full body of each post lives in its own page.tsx so
 * the writing and its Article schema stay together. This list powers the blog
 * index, related links, the sitemap, and Open Graph tags.
 */
export const posts: PostMeta[] = [
  {
    slug: 'how-often-should-you-clean-your-windows',
    path: '/blog/how-often-should-you-clean-your-windows',
    title: 'How Often Should You Have Your Windows Professionally Cleaned?',
    description:
      'A practical guide to how often homes and businesses in Champaign-Urbana should schedule professional window cleaning, and the factors that change the answer.',
    excerpt:
      'Once a year? Twice? Every quarter? The honest answer depends on your home, your landscaping, and the kind of building you have. Here is how to decide.',
    date: '2026-05-12',
    displayDate: 'May 12, 2026',
    readingTime: '4 min read',
    image: '/images/blog-how-often.svg',
    imageAlt: 'A bright living room window letting in clean, clear sunlight after a professional cleaning.',
  },
  {
    slug: 'why-clean-windows-matter',
    path: '/blog/why-clean-windows-matter',
    title: 'Why Clean Windows Matter for Champaign-Urbana Homes and Businesses',
    description:
      'Clean windows do more than look nice. Here is how they affect curb appeal, natural light, glass lifespan, and first impressions for local homes and businesses.',
    excerpt:
      'Spotless glass is about more than appearances. It protects your windows, brightens your rooms, and tells customers you sweat the details.',
    date: '2026-05-26',
    displayDate: 'May 26, 2026',
    readingTime: '4 min read',
    image: '/images/blog-why-matter.svg',
    imageAlt: 'A clean storefront window reflecting a bright central-Illinois sky.',
  },
  {
    slug: 'what-to-expect-from-a-professional-visit',
    path: '/blog/what-to-expect-from-a-professional-visit',
    title: 'What to Expect From a Professional Window Cleaning Visit',
    description:
      'From the first quote to the final wipe-down, here is exactly what happens during a professional window cleaning visit with Noah Green in Champaign-Urbana.',
    excerpt:
      'Never hired a window cleaner before? Here is a friendly walk-through of the whole visit, so you know exactly what to expect from start to finish.',
    date: '2026-06-09',
    displayDate: 'June 9, 2026',
    readingTime: '5 min read',
    image: '/images/blog-what-to-expect.svg',
    imageAlt: 'A professional window cleaner wiping a home window to a streak-free shine.',
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
