'use client';

import { useState } from 'react';
import { SUPPORT_AMOUNTS } from '@/lib/constants';

export function SupportSection() {
  const [selected, setSelected] = useState(50);

  return (
    <section id="support" className="px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-3xl border border-mann-border bg-mann-card bg-card-glow">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <h2 className="text-3xl font-bold lg:text-4xl">
                Support the creators directly
              </h2>
              <p className="mt-4 leading-relaxed text-white/50">
                When you send ₹50, the artist receives ₹45 — you see exactly where every
                rupee goes. No hidden fees. Instant UPI transfer.
              </p>
              <p className="mt-6 text-sm font-medium text-mann-orange">
                95% of every tip goes straight to the artist.
              </p>
            </div>

            <div className="border-t border-mann-border bg-mann-surface/50 p-8 lg:border-l lg:border-t-0 lg:p-12">
              <p className="mb-4 text-sm text-white/45">Choose an amount</p>
              <div className="flex flex-wrap gap-3">
                {SUPPORT_AMOUNTS.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setSelected(amount)}
                    className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                      selected === amount
                        ? 'bg-mann-orange text-white'
                        : 'border border-white/15 text-white/60 hover:border-white/30'
                    }`}
                  >
                    ₹{amount}
                  </button>
                ))}
                <button
                  type="button"
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/60 hover:border-white/30"
                >
                  Custom
                </button>
              </div>
              <button
                type="button"
                className="mt-6 w-full rounded-full bg-mann-magenta py-4 text-sm font-semibold shadow-lg shadow-mann-magenta/20 transition hover:bg-mann-magenta-hover"
              >
                Support Arjun (₹{selected})
              </button>
              <p className="mt-3 text-center text-xs text-white/30">
                Secured via UPI · Instant transfer
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
