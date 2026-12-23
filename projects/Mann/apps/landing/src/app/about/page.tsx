export const metadata = {
  title: 'About — Mann',
  description: 'Mann is a creator-first music economy built for India.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold">About Mann</h1>
        <blockquote className="mt-10 font-serif text-2xl leading-snug text-white/80">
          &ldquo;Music isn&apos;t just something you hear. It&apos;s something you feel.&rdquo;
        </blockquote>
        <p className="mt-8 text-lg leading-relaxed text-white/50">
          Mann is an India-first music platform where listening is free and creators
          earn directly from the people who discover and love their music.
        </p>
        <p className="mt-4 leading-relaxed text-white/50">
          We&apos;re building a counter-culture to algorithmic streaming fatigue — a place
          where independent artists own their audience, and listeners discover music
          that actually moves them.
        </p>
        <h2 className="mt-12 text-2xl font-semibold">Where we start</h2>
        <p className="mt-4 text-white/50">
          Independent Indian artists — indie pop, hip-hop, regional music, electronic,
          and bedroom creators. Discover tomorrow&apos;s artists before everyone else.
        </p>
      </div>
    </main>
  );
}
