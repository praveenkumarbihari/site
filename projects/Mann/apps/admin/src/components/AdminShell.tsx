'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { clearAuth, getUser, isAuthenticated, type AdminUser } from '@/lib/auth';

const NAV = [
  { href: '/', label: 'Dashboard', icon: '📊' },
  { href: '/tracks', label: 'Tracks', icon: '🎵' },
  { href: '/tracks/upload', label: 'Upload', icon: '⬆️' },
  { href: '/artists', label: 'Artists', icon: '🎤' },
  { href: '/users', label: 'Users', icon: '👥' },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace('/login');
      return;
    }
    setUser(getUser());
  }, [router]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-white/50">Loading...</p>
      </div>
    );
  }

  function logout() {
    clearAuth();
    router.replace('/login');
  }

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 shrink-0 flex-col border-r border-mann-border bg-mann-surface">
        <div className="border-b border-mann-border px-5 py-5">
          <Link href="/" className="text-xl font-bold lowercase text-mann-orange">
            mann
          </Link>
          <p className="mt-1 text-xs text-white/40">Admin Panel</p>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {NAV.map((item) => {
            const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  active ? 'bg-mann-orange/15 text-mann-orange' : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-mann-border p-4">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="truncate text-xs text-white/40">{user.email}</p>
          <button
            type="button"
            onClick={logout}
            className="mt-3 w-full rounded-lg border border-white/10 py-2 text-xs text-white/60 hover:bg-white/5"
          >
            Sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto p-8">{children}</main>
    </div>
  );
}
