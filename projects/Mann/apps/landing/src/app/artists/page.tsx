import { ARTIST_FEATURES, FLYWHEEL_STEPS } from '@/lib/constants';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'For Artists — Mann',
  description: 'Upload, publish, grow, and earn directly from your fans on Mann.',
};

export default function ArtistsPage() {
  return (
    <main className="min-h-screen">
      <section className="bg-hero-glow px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-widest text-mann-orange">For creators</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold lg:text-5xl">
            Your music. Your fans. Your income.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/50">
            Upload in minutes, reach real listeners, earn directly when fans support you —
            95% goes to you.
          </p>
          <div className="mt-8">
            <Button href="/waitlist">Create artist account</Button>
          </div>
        </div>
      </section>

      <section className="border-t border-mann-border px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2">
          {ARTIST_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-mann-border bg-mann-card p-8"
            >
              <h2 className="text-xl font-semibold">{feature.title}</h2>
              <p className="mt-2 text-white/50">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-mann-border bg-mann-surface/30 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold">Publish in minutes</h2>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {FLYWHEEL_STEPS.slice(0, 5).map((step, i) => (
              <div key={step.title} className="flex items-center gap-3">
                <span className="rounded-full bg-mann-orange/15 px-4 py-2 text-sm font-medium text-mann-orange">
                  {step.title}
                </span>
                {i < 4 && <span className="text-white/20">→</span>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
