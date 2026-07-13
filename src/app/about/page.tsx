import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { buildMetadata } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuoteCTA from '@/components/QuoteCTA';
import { CheckIcon, PhoneIcon, MailIcon, MapPinIcon } from '@/components/icons';

export const metadata: Metadata = buildMetadata({
  title: 'Meet Noah, Owner of CU Window Wash',
  description:
    'Meet Noah Green, the owner and operator behind CU Window Wash. Honest, dependable, detail-oriented window cleaning for Champaign-Urbana homes and businesses.',
  path: '/about',
});

const standards = [
  {
    title: 'Honest from the first quote',
    body: 'You get a clear, fair quote and a straight answer about what is realistic for your glass. No surprises, no pressure.',
  },
  {
    title: 'Detail-oriented work',
    body: 'Corners, edges, tracks, and sills get attention, not just the easy middle of the pane. The details are the job.',
  },
  {
    title: 'Reliable and respectful',
    body: 'On-time arrival, careful work around your home or business, and a tidy finish. I treat your property like it is my own.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />
      <PageHero
        eyebrow="Meet your window cleaner"
        title="Hey, I'm Noah"
        subtitle="Owner of CU Window Wash, and the person who will actually be cleaning your windows."
      />

      <section className="py-16">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="overflow-hidden rounded-5xl bg-white p-3 shadow-soft-lg">
              {/* Licensed stock photo (Pexels) of a clean window, windows only. We do NOT
                  use a stock person here, since presenting a stranger as Noah would
                  be misleading. SWAP POINT: replace with a real professional photo of Noah Green. */}
              <Image
                src="/images/about-windows.jpg"
                alt="A spotless, freshly cleaned window pane with a bright, clear view beyond"
                width={1000}
                height={1000}
                className="h-auto w-full rounded-4xl object-cover"
              />
            </div>
            <div className="mt-6 rounded-3xl border border-sky-100 bg-sky-50/60 p-6">
              <h2 className="text-base font-bold text-slate-900">Business details</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <span className="font-semibold text-slate-800">{siteConfig.businessName}</span>, a sole proprietorship
                  owned and operated by {siteConfig.ownerName}.
                </li>
                <li className="flex items-start gap-2">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                  {siteConfig.serviceAreaShort}
                </li>
                <li className="flex items-center gap-2">
                  <PhoneIcon className="h-4 w-4 text-sky-500" />
                  <a href={`tel:${siteConfig.phoneHref}`} className="font-semibold hover:text-sky-700">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MailIcon className="h-4 w-4 text-sky-500" />
                  <a href={`mailto:${siteConfig.email}`} className="font-semibold hover:text-sky-700">
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
              {/* TODO (Noah to confirm): once insurance is verified, add an
                  "Insured" line here and in the trust band. Do not claim it until confirmed. */}
            </div>
          </div>

          <div className="prose-page">
            <h2>My story</h2>
            <p>
              I started CU Window Wash because I like the kind of work you can see the moment you are done. There is
              something satisfying about pulling a squeegee across a dirty pane and watching the whole room get brighter.
              What began as a careful side job turned into something I am proud to do full time for my neighbors here in
              Champaign-Urbana.
            </p>
            <p>
              I am not a big franchise or a faceless call center. When you call or text, you are talking to me. When the
              truck pulls up, I am the one who gets out and does the work. I think that matters. It means I am personally
              responsible for how your windows look when I leave, and I take that seriously.
            </p>

            <h2>Why I do it this way</h2>
            <p>
              A lot of people have had a frustrating experience with a service that overpromised and underdelivered. I
              wanted to build the opposite of that. My goal is simple. Show up when I say I will, do careful work, charge
              a fair price, and leave your glass genuinely clear. If something is not right, I want to hear about it so I
              can make it right.
            </p>
            <p>
              I also love this area. From the homes near campus to the storefronts downtown and the growing
              neighborhoods out in Savoy and Mahomet, this is home. Helping a local family enjoy more sunlight or helping
              a small business make a sharp first impression is genuinely rewarding work.
            </p>

            <h2>My standard for every visit</h2>
            <ul className="not-prose mt-4 space-y-3">
              {standards.map((item) => (
                <li key={item.title} className="flex items-start gap-3 rounded-2xl border border-grass-100 bg-grass-50/40 p-4">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-grass-600" />
                  <span>
                    <span className="block font-bold text-slate-900">{item.title}</span>
                    <span className="text-sm text-slate-600">{item.body}</span>
                  </span>
                </li>
              ))}
            </ul>

            <h2>Local, and here to stay</h2>
            <p>
              I plan to be cleaning windows in Champaign County for a long time. That is why reputation matters more to me
              than any single job. I would rather earn a customer who calls me every season for years than rush through a
              visit. If you are looking for someone dependable who actually cares about the result, I would love to help.
            </p>
            <p className="not-prose">
              <Link href="/contact" className="btn-primary">
                Get your free quote
              </Link>
            </p>
          </div>
        </div>
      </section>

      <QuoteCTA heading="Ready for brighter windows?" />
    </>
  );
}
