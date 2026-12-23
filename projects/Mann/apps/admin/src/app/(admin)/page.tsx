'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function DashboardPage() {
  const [stats, setStats] = useState<{
    users: number;
    artists: number;
    tracks: number;
    publishedTracks: number;
    listenEvents: number;
    totalPlays: number;
  } | null>(null);

  useEffect(() => {
    api.dashboard().then(setStats).catch(console.error);
  }, []);

  const cards = stats
    ? [
        { label: 'Users', value: stats.users, color: 'text-blue-400' },
        { label: 'Artists', value: stats.artists, color: 'text-purple-400' },
        { label: 'Total Tracks', value: stats.tracks, color: 'text-mann-orange' },
        { label: 'Published', value: stats.publishedTracks, color: 'text-green-400' },
        { label: 'Listen Events', value: stats.listenEvents, color: 'text-cyan-400' },
        { label: 'Total Plays', value: stats.totalPlays, color: 'text-mann-magenta' },
      ]
    : [];

  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-1 text-sm text-white/50">Platform overview</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {!stats
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-xl bg-mann-card" />
            ))
          : cards.map((card) => (
              <div key={card.label} className="rounded-xl border border-mann-border bg-mann-card p-6">
                <p className="text-sm text-white/50">{card.label}</p>
                <p className={`mt-2 text-3xl font-bold ${card.color}`}>{card.value}</p>
              </div>
            ))}
      </div>
    </div>
  );
}
