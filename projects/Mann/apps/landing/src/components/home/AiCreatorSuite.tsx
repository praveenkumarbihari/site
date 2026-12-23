import { AI_FEATURES } from '@/lib/constants';
import { Button } from '@/components/ui/Button';

export function AiCreatorSuite() {
  return (
    <section id="create" className="border-t border-mann-border px-6 py-20 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold lg:text-4xl">
            Have a feeling?
            <br />
            Turn it into music.
          </h2>
          <p className="mt-5 leading-relaxed text-white/50">
            Our AI-native creator suite combines ideation tools with human-mastered
            recording — so you go from prompt to publishable track in one workflow.
          </p>
          <ul className="mt-8 space-y-3">
            {AI_FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm text-white/70">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mann-orange/20 text-xs text-mann-orange">
                  ✓
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-mann-border bg-mann-card p-6 lg:p-8">
          <p className="text-sm font-medium text-white/45">Prompt to Sound Studio</p>
          <div className="mt-4 rounded-xl border border-white/10 bg-mann-dark p-4">
            <p className="text-sm leading-relaxed text-white/60">
              Melancholic lo-fi hip hop synthesizer with heavy reverb, soft female vocals,
              acoustic guitar undertones — late night drive through Mumbai.
            </p>
          </div>
          <div className="mt-4 flex h-16 items-end gap-1 px-2">
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={i}
                className="flex-1 rounded-full bg-mann-orange/60"
                style={{ height: `${25 + ((i * 3) % 70)}%` }}
              />
            ))}
          </div>
          <Button href="/waitlist" className="mt-6 w-full">
            Launch Studio in App
          </Button>
        </div>
      </div>
    </section>
  );
}
