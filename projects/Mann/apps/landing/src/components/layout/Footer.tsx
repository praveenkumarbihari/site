import Link from 'next/link';
import { FOOTER_LINKS, SITE } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="border-t border-mann-border bg-mann-dark px-6 py-14 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:justify-between">
        <div>
          <p className="text-2xl font-bold lowercase text-mann-orange">{SITE.name}</p>
          <p className="mt-3 max-w-xs text-sm text-white/40">
            A creator-first music economy. Listen free. Support directly.
          </p>
        </div>
        <div className="flex gap-16 text-sm text-white/50">
          <div className="flex flex-col gap-3">
            {FOOTER_LINKS.company.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            {FOOTER_LINKS.legal.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-center text-xs text-white/25">
        © {new Date().getFullYear()} Mann Music Platform. All rights reserved.
      </p>
    </footer>
  );
}
