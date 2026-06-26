'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/siteConfig';
import Logo from './Logo';
import { PhoneIcon } from './icons';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/locations', label: 'Service Area' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={`${siteConfig.businessName} Window Cleaning home`} className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                isActive(link.href) ? 'bg-sky-100 text-sky-800' : 'text-slate-600 hover:bg-sky-50 hover:text-sky-700'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.phoneHref}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-sky-700"
          >
            <PhoneIcon className="h-4 w-4 text-sky-500" />
            {siteConfig.phone}
          </a>
          <Link href="/contact" className="btn-primary !px-5 !py-2.5 text-sm">
            Get a Free Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-sky-100 bg-white lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-base font-semibold ${
                  isActive(link.href) ? 'bg-sky-100 text-sky-800' : 'text-slate-700 hover:bg-sky-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-base font-bold text-slate-700"
            >
              <PhoneIcon className="h-5 w-5 text-sky-500" />
              {siteConfig.phone}
            </a>
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-1">
              Get a Free Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
