import { Hero } from '@/components/home/Hero';
import { PlayerBar } from '@/components/home/PlayerBar';
import { QuoteSection } from '@/components/home/QuoteSection';
import { MannExperience } from '@/components/home/MannExperience';
import { UndergroundVoices } from '@/components/home/UndergroundVoices';
import { SupportSection } from '@/components/home/SupportSection';
import { AiCreatorSuite } from '@/components/home/AiCreatorSuite';
import { CreatorFlywheel } from '@/components/home/CreatorFlywheel';
import { FinalCta } from '@/components/home/FinalCta';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <PlayerBar />
      <QuoteSection />
      <MannExperience />
      <UndergroundVoices />
      <SupportSection />
      <AiCreatorSuite />
      <CreatorFlywheel />
      <FinalCta />
    </main>
  );
}
