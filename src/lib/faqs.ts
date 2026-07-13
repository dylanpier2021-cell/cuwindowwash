export type Faq = { question: string; answer: string };

/** Shared FAQ list. Used on the home FAQ teaser and the contact page, and feeds FAQ schema. */
export const faqs: Faq[] = [
  {
    question: 'What areas do you serve?',
    answer:
      'CU Window Wash serves Champaign, Urbana, Savoy, Mahomet, St. Joseph, Monticello, and the surrounding Champaign County area. All work is by appointment.',
  },
  {
    question: 'Do you clean both the inside and outside of windows?',
    answer:
      'Yes. A standard residential visit covers interior and exterior glass, plus screens, tracks, and sills. You can also request exterior-only if you prefer.',
  },
  {
    question: 'How do I get a free quote?',
    answer:
      'Fill out the quick quote form on the website or call or text the number listed on the site. Share your address and what you would like cleaned, and Noah will get back to you with a free quote.',
  },
  {
    question: 'How often should I have my windows cleaned?',
    answer:
      'Most homes look their best with a cleaning once or twice a year. Storefronts and offices often choose monthly or quarterly visits to keep a sharp first impression. Noah can recommend a schedule that fits your property.',
  },
  {
    question: 'Will texting me cost anything?',
    answer:
      'Message and data rates may apply depending on your mobile plan. Message frequency varies. You can reply STOP at any time to opt out, or HELP for help. Consent to texts is never required to get a quote or book service.',
  },
  {
    question: 'Do you remove hard water stains?',
    answer:
      'In many cases, yes. Hard water spots from sprinklers and runoff can often be reduced or removed. Severe, long-term mineral etching varies case by case, and Noah will tell you honestly what to expect before starting.',
  },
];
