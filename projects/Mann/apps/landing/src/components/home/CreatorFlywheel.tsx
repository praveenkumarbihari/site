import { FLYWHEEL_STEPS } from '@/lib/constants';

export function CreatorFlywheel() {
  return (
    <section className="border-t border-mann-border bg-mann-surface/30 px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold lg:text-4xl">The Creator Flywheel</h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-white/45">
          From idea to income — one ecosystem, five steps.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FLYWHEEL_STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-mann-border bg-mann-card p-6 text-center"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-mann-orange/15 text-sm font-bold text-mann-orange">
                {step.num}
              </div>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/45">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
