import { WaitlistForm } from '@/components/ui/WaitlistForm';

export const metadata = {
  title: 'Download — Mann',
  description: 'Get early access to Mann — free music, direct artist support.',
};

export default function WaitlistPage() {
  return (
    <main className="flex min-h-[70vh] items-center bg-hero-glow px-6 py-24">
      <div className="mx-auto max-w-lg text-center">
        <h1 className="text-4xl font-bold">Download the App</h1>
        <p className="mt-4 text-white/50">
          Join the waitlist for early access — free listening, direct artist support,
          creator-first discovery.
        </p>
        <div className="mt-10">
          <WaitlistForm />
        </div>
      </div>
    </main>
  );
}
