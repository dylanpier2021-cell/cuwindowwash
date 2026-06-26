import LeadForm from './LeadForm';

type QuoteCTAProps = {
  /** Optional id so on-page "Get a Free Quote" buttons can anchor-scroll here. */
  id?: string;
  heading?: string;
  subheading?: string;
};

/**
 * The free-quote call to action. Wraps the single reusable <LeadForm /> in a
 * friendly card. Drop this anywhere a quote request belongs (home, contact,
 * location pages). The GHL form inside handles fields, the two consent
 * checkboxes, the Privacy/Terms links, and the thank-you redirect.
 */
export default function QuoteCTA({
  id = 'quote',
  heading = 'Get your free quote',
  subheading = 'Tell Noah a little about your windows. We will get back to you quickly with your free quote.',
}: QuoteCTAProps) {
  return (
    <section id={id} className="scroll-mt-24 bg-sky-fade py-16">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow mb-4">Free, no pressure</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{heading}</h2>
          <p className="mt-3 text-lg text-slate-600">{subheading}</p>
        </div>
        <div className="mx-auto mt-8 max-w-2xl rounded-4xl bg-white p-3 shadow-card sm:p-5">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
