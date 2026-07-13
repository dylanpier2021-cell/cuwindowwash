import { siteConfig } from '@/siteConfig';
import { SparkleIcon } from './icons';

/**
 * Wordmark logo. The brand name comes from siteConfig.businessName so a rename
 * updates the logo too. The mark is a simple clean-glass square with a sparkle.
 */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-soft">
        <span className="absolute inset-[5px] rounded-md border-2 border-white/70" aria-hidden="true" />
        <SparkleIcon className="relative h-4 w-4" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-slate-900">{siteConfig.businessName}</span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-600">
          Champaign&ndash;Urbana
        </span>
      </span>
    </span>
  );
}
