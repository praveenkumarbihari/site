import { UNDERGROUND_ARTISTS } from '@/lib/constants';

export function UndergroundVoices() {
  return (
    <section className="border-t border-mann-border bg-mann-surface/50 px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold lg:text-4xl">Discover Underground Voices</h2>
        <p className="mt-3 max-w-xl text-white/45">
          Rising artists from across India — before the algorithms find them.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {UNDERGROUND_ARTISTS.map((artist) => (
            <div
              key={artist.name}
              className="rounded-2xl border border-mann-border bg-mann-card p-6"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${artist.gradient} text-lg font-bold`}
                >
                  {artist.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{artist.name}</p>
                  <p className="text-sm text-white/45">{artist.location}</p>
                </div>
                <span className="ml-auto rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400">
                  {artist.growth}
                </span>
              </div>
              <p className="mt-5 text-sm italic leading-relaxed text-white/55">
                &ldquo;{artist.quote}&rdquo;
              </p>
              <button
                type="button"
                className="mt-5 w-full rounded-full border border-white/15 py-2.5 text-sm font-medium transition hover:bg-white/5"
              >
                Follow Artist
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
