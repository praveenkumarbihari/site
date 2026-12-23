export function QuoteSection() {
  return (
    <section className="px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <blockquote className="font-serif text-3xl leading-snug text-white/90 sm:text-4xl lg:text-5xl">
          &ldquo;Music isn&apos;t just something you hear.
          <br className="hidden sm:block" />
          It&apos;s something you feel.&rdquo;
        </blockquote>
        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/45 lg:text-lg">
          We&apos;re building a counter-culture to algorithmic streaming fatigue — a place
          where independent Indian artists own their audience, and listeners discover
          music that actually moves them.
        </p>
      </div>
    </section>
  );
}
