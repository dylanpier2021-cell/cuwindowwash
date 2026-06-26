const steps = [
  {
    number: '1',
    title: 'Request your free quote',
    body: 'Fill out the quick form or call or text Noah. Share your address and what you would like cleaned.',
  },
  {
    number: '2',
    title: 'Noah confirms scheduling',
    body: 'You get a free quote and pick a time that works. Noah confirms the visit and what is included.',
  },
  {
    number: '3',
    title: 'Enjoy crystal-clear windows',
    body: 'Noah does the work with care, cleans up, and leaves your glass bright and streak-free.',
  },
];

/** Simple, friendly 3-step "how it works" matching the real intake flow. */
export default function HowItWorks() {
  return (
    <section className="bg-white py-16">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4">Simple from start to shine</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">How it works</h2>
          <p className="mt-3 text-lg text-slate-600">Three easy steps to brighter windows.</p>
        </div>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="relative rounded-3xl border border-grass-100 bg-grass-50/50 p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-grass-500 text-xl font-extrabold text-white shadow-soft">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>
        {/* TODO (Noah to confirm): add a specific response-time line here once Noah
            decides what he can commit to, e.g. "Most quotes answered same day." */}
      </div>
    </section>
  );
}
