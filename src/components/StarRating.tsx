'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { StarIcon } from './icons';

/**
 * StarRating
 * ----------------------------------------------------------------------------
 * The interactive part of the /review funnel. Shows five stars. When a visitor
 * picks a rating we route them one of two ways:
 *   - 4 or 5 stars  -> straight to the public Google review page (happy path).
 *   - 1, 2, or 3    -> the private /feedback page, so a rough experience reaches
 *                      the owner directly instead of a public one-star review.
 *
 * The Google URL is passed in from the server page so it stays sourced from
 * siteConfig (single source of truth).
 */

const STARS = [1, 2, 3, 4, 5] as const;
const POSITIVE_THRESHOLD = 4;

export default function StarRating({ googleReviewUrl }: { googleReviewUrl: string }) {
  const router = useRouter();
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(0);
  const [busy, setBusy] = useState(false);

  // How many stars appear filled: whatever the pointer is over, otherwise the
  // locked-in choice while we redirect.
  const active = hovered || selected;

  function choose(rating: number) {
    if (busy) return;
    setBusy(true);
    setSelected(rating);

    if (rating >= POSITIVE_THRESHOLD) {
      window.location.href = googleReviewUrl;
    } else {
      router.push(`/feedback?rating=${rating}`);
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div
        className="flex items-center gap-2 sm:gap-3"
        role="radiogroup"
        aria-label="Rate your experience from 1 to 5 stars"
        onMouseLeave={() => setHovered(0)}
      >
        {STARS.map((rating) => {
          const filled = rating <= active;
          return (
            <button
              key={rating}
              type="button"
              role="radio"
              aria-checked={selected === rating}
              aria-label={`${rating} ${rating === 1 ? 'star' : 'stars'}`}
              disabled={busy}
              onMouseEnter={() => setHovered(rating)}
              onFocus={() => setHovered(rating)}
              onBlur={() => setHovered(0)}
              onClick={() => choose(rating)}
              className="rounded-full p-1 transition-transform duration-150 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 disabled:cursor-wait"
            >
              <StarIcon
                className={`h-12 w-12 drop-shadow-sm transition-colors duration-150 sm:h-14 sm:w-14 ${
                  filled ? 'text-amber-400' : 'text-slate-200'
                }`}
              />
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-6 h-6 text-sm font-semibold text-sky-700">
        {busy
          ? 'Thank you. Taking you there now...'
          : active
            ? `${active} ${active === 1 ? 'star' : 'stars'}`
            : 'Tap a star to begin'}
      </p>
    </div>
  );
}
