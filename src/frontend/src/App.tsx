import { CommunitySection } from "./components/CommunitySection";
import { DonationSection } from "./components/DonationSection";
import { Footer } from "./components/Footer";
import { HeartParticles } from "./components/HeartParticles";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { RoadmapSection } from "./components/RoadmapSection";
import { StorySection } from "./components/StorySection";
import { TokenomicsSection } from "./components/TokenomicsSection";
import { useStats, useStories } from "./hooks/useQueries";

export default function App() {
  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: stories } = useStories();

  return (
    <div className="relative min-h-screen font-nunito">
      {/* Background heart particles (z-0, pointer-events-none) */}
      <HeartParticles />

      {/* All content above particles */}
      <div className="relative z-10">
        <Navbar />

        <main>
          <HeroSection stats={stats} isLoading={statsLoading} />
          <StorySection />
          <TokenomicsSection />
          <DonationSection
            stats={stats}
            stories={stories}
            isLoading={statsLoading}
          />
          <RoadmapSection />
          <CommunitySection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
