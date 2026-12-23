'use client';

import Link from 'next/link';
import { useState } from 'react';
import { NAV_LINKS, SITE } from '@/lib/constants';
import { Button } from '@/components/ui/Button';

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-mann-border bg-mann-dark/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="text-2xl font-bold lowercase tracking-tight text-mann-orange">
          {SITE.name}
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="/waitlist" className="px-6 py-2.5 text-sm">
            Download the App
          </Button>
        </div>

        <button
          type="button"
          className="text-white/70 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div className="border-t border-mann-border px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/70"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button href="/waitlist" className="w-full">
              Download the App
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
