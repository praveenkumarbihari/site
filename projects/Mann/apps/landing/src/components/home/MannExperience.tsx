'use client';

import { useState } from 'react';
import { EXPERIENCE_TABS, FEATURED_TRACKS } from '@/lib/constants';

export function MannExperience() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="experience" className="border-t border-mann-border px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-bold lg:text-4xl">The Mann Experience</h2>
          <div className="flex flex-wrap gap-2">
            {EXPERIENCE_TABS.map((tab, i) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(i)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  activeTab === i
                    ? 'bg-mann-orange text-white'
                    : 'bg-white/5 text-white/50 hover:text-white/80'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_TRACKS.map((track) => (
            <div
              key={track.title}
              className="group overflow-hidden rounded-2xl border border-mann-border bg-mann-card transition hover:border-white/20"
            >
              <div className={`aspect-[3/4] bg-gradient-to-br ${track.gradient} p-4`}>
                <div className="flex h-full flex-col justify-end">
                  <div className="flex h-8 items-end gap-0.5 opacity-60">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-0.5 rounded-full bg-white/80"
                        style={{ height: `${20 + ((i * 5) % 60)}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="font-semibold">{track.title}</p>
                <p className="text-sm text-white/45">{track.artist}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-white/35">{track.supporters} supporters</span>
                  <button
                    type="button"
                    className="text-xs font-medium text-mann-magenta hover:underline"
                  >
                    Support →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
