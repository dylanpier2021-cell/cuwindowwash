'use client';

import { useState } from 'react';

/**
 * FeedbackForm
 * ----------------------------------------------------------------------------
 * The private side of the /review funnel. A visitor who tapped 1-3 stars lands
 * here so their concern reaches the owner directly instead of a public review.
 *
 * There is no backend on this static marketing site, so submitting composes an
 * email (with the star rating prefilled) and hands off to the visitor's mail
 * app. The prominent call / text buttons on the page are the faster path and
 * exist for anyone who would rather not email.
 */

export default function FeedbackForm({
  rating,
  ownerEmail,
}: {
  rating: number | null;
  ownerEmail: string;
}) {
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');

  const ratingLabel = rating ? `${rating} of 5 stars` : 'not given';

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = `Website feedback (${ratingLabel})`;
    const bodyLines = [
      `Rating: ${ratingLabel}`,
      `Name: ${name || 'Not provided'}`,
      `Best way to reach me: ${contact || 'Not provided'}`,
      '',
      'What happened:',
      message || '(no details entered)',
    ];

    const href = `mailto:${ownerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join('\n'),
    )}`;
    window.location.href = href;
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-4xl border border-sky-100 bg-white p-6 shadow-card sm:p-8">
      <label htmlFor="fb-message" className="block text-left text-sm font-semibold text-slate-700">
        What went wrong, and how can we make it right?
      </label>
      <textarea
        id="fb-message"
        required
        rows={5}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell us what happened. We read every message."
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-200"
      />

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fb-name" className="block text-left text-sm font-semibold text-slate-700">
            Your name <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="fb-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-200"
          />
        </div>
        <div>
          <label htmlFor="fb-contact" className="block text-left text-sm font-semibold text-slate-700">
            Phone or email <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="fb-contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="So we can follow up"
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-200"
          />
        </div>
      </div>

      <button type="submit" className="btn-primary mt-6 w-full justify-center">
        Send feedback privately
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">
        This goes straight to the owner and is never posted publicly.
      </p>
    </form>
  );
}
