import { SparkleIcon, MapPinIcon, CheckIcon, StarIcon } from './icons';

/**
 * Why-choose-Noah trust band. NOTE: We deliberately do NOT claim "fully insured"
 * yet. An unverified claim can read as deceptive and risk the A2P review.
 * TODO (Noah to confirm): once insurance is verified, add an "Fully insured"
 * item here and the matching line on the About and Services pages.
 */
const trustItems = [
  {
    icon: MapPinIcon,
    title: 'Locally owned',
    body: 'Noah lives and works right here in the Champaign-Urbana area. You are hiring a neighbor, not a call center.',
  },
  {
    icon: CheckIcon,
    title: 'Reliable and on time',
    body: 'Clear communication, on-time arrival, and tidy work. We show up when we say we will.',
  },
  {
    icon: StarIcon,
    title: 'Satisfaction focused',
    body: 'Detail-oriented work and an honest standard. If something is not right, we make it right.',
  },
  {
    icon: SparkleIcon,
    title: 'Streak-free results',
    body: 'The right tools and technique for glass that is genuinely clear, not just wiped down.',
  },
];

export default function TrustBand() {
  return (
    <section className="py-16">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4">Why choose Noah</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            A neighbor you can count on
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Honest, dependable, detail-oriented window cleaning from someone who cares about doing it right.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div key={item.title} className="rounded-3xl border border-sky-100 bg-white p-6 shadow-card">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-100 text-sky-600">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
