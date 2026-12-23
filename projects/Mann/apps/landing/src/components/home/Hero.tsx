import { FEATURED_TRACK } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Waveform } from '@/components/ui/Waveform';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-glow px-6 pb-16 pt-16 lg:px-10 lg:pb-24 lg:pt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Music is free.
            <br />
            <span className="text-white/90">Artists deserve more.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/55 lg:text-lg">
            Listen to lossless music for free. Support the creators you love directly —
            no subscriptions, no middlemen. 100% of your support goes to the artist.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/waitlist">Download the App</Button>
            <Button href="/#experience" variant="secondary">
              Explore Creators
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-4 rounded-3xl bg-mann-orange/5 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-mann-border bg-mann-card bg-card-glow p-5 shadow-2xl">
            <div
              className={`mb-4 flex h-48 items-end rounded-xl bg-gradient-to-br ${FEATURED_TRACK.gradient} p-4`}
            >
              <Waveform bars={32} className="w-full opacity-90" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{FEATURED_TRACK.title}</p>
                <p className="text-sm text-white/50">{FEATURED_TRACK.artist}</p>
              </div>
              <Button variant="support" className="px-5 py-2 text-xs">
                Support
              </Button>
            </div>
            <p className="mt-3 text-xs text-white/35">
              Streamed by {FEATURED_TRACK.streams} listeners this week
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
