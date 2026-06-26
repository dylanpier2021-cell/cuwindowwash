import { SparkleIcon } from './icons';

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
};

/**
 * Inner-page header band with the friendly sky-fade background and a subtle
 * sparkle motif. Renders the single <h1> for the page.
 */
export default function PageHero({ eyebrow, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-sky-fade">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SparkleIcon className="absolute right-[8%] top-10 h-8 w-8 animate-sparkle text-sky-300" />
        <SparkleIcon className="absolute left-[6%] top-24 h-5 w-5 animate-sparkle text-grass-300" />
        <SparkleIcon className="absolute right-[22%] bottom-8 h-6 w-6 animate-sparkle text-sky-200" />
      </div>
      <div className="container-page relative py-12 sm:py-16">
        {eyebrow && <span className="eyebrow mb-4">{eyebrow}</span>}
        <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-slate-600">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
