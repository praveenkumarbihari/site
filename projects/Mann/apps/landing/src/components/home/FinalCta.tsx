import { Button } from '@/components/ui/Button';

export function FinalCta() {
  return (
    <section className="px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-4xl font-bold lg:text-5xl">Experience the future of sound.</h2>
        <p className="mt-5 text-lg text-white/45">
          Free listening. Direct support. Creator-first discovery.
          Join thousands discovering India&apos;s next generation of artists.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/waitlist" className="min-w-[180px]">
            App Store
          </Button>
          <Button href="/waitlist" variant="secondary" className="min-w-[180px]">
            Google Play
          </Button>
        </div>
        <p className="mt-6">
          <Button href="/waitlist" variant="ghost" className="text-mann-orange hover:text-mann-orange">
            Join the waitlist →
          </Button>
        </p>
      </div>
    </section>
  );
}
