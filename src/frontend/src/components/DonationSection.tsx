import { useEffect, useRef } from "react";
import type { AnimalRescueStats, RescueStory } from "../backend.d";

const SAMPLE_STORIES: RescueStory[] = [
  {
    animalName: "Little Orange",
    storyText:
      "Found beside a dumpster, after 3 months of care she is now a healthy, playful big tabby cat!",
    status: "Found a new home",
    timestamp: BigInt(Date.now()),
  },
  {
    animalName: "Doudou",
    storyText:
      "A Shiba Inu hit by a car — after surgery and rehab, he now runs happily in the park every day.",
    status: "Recovering",
    timestamp: BigInt(Date.now() - 86400000),
  },
  {
    animalName: "Snowball",
    storyText:
      "Found frozen in a blizzard, this little white cat fought through it. She is now the most beloved fluffball in the neighborhood!",
    status: "Found a new home",
    timestamp: BigInt(Date.now() - 172800000),
  },
  {
    animalName: "Fufu",
    storyText:
      "A puppy with a severe eye infection — after treatment her sight fully recovered. Those bright eyes now say thank you to every guardian.",
    status: "Found a new home",
    timestamp: BigInt(Date.now() - 259200000),
  },
];

function StatusBadge({ status }: { status: string }) {
  const isHome = status.toLowerCase().includes("home");
  const isRecovering = status.toLowerCase().includes("recover");
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full ${
        isHome
          ? "bg-animal-mint-light text-animal-teal"
          : isRecovering
            ? "bg-animal-peach-light text-amber-700"
            : "bg-animal-pink-light text-animal-pink"
      }`}
    >
      {isHome ? "🏠" : isRecovering ? "🌱" : "💕"} {status}
    </span>
  );
}

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    if (!ref.current) return;
    const items = ref.current.querySelectorAll(".fade-in-up");
    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, []);
  return ref;
}

interface DonationSectionProps {
  stats?: AnimalRescueStats;
  stories?: RescueStory[];
  isLoading?: boolean;
}

export function DonationSection({
  stats,
  stories,
  isLoading,
}: DonationSectionProps) {
  const sectionRef = useScrollReveal();

  const displayStories =
    stories && stories.length > 0 ? stories : SAMPLE_STORIES;

  const weeklyDonated = stats?.weeklySoldDonated ?? 12.5;
  const totalDonated = stats?.totalSoldDonated ?? 87.3;
  const totalRescued = Number(stats?.totalAnimalsRescued ?? 1247);

  return (
    <section
      id="donation"
      ref={sectionRef}
      data-ocid="donation.section"
      className="py-20 section-cream relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-black text-animal-brown mb-3">
            ❤️ Your Love Is Making a Real Difference
          </h2>
          <p className="text-animal-brown-light font-semibold max-w-lg mx-auto">
            Every donation is recorded on-chain and open for anyone to verify
          </p>
        </div>

        {/* Stats Grid */}
        <div className="fade-in-up delay-100 grid grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {[
            {
              label: "Donated This Week",
              value: `${weeklyDonated.toFixed(1)} SOL`,
              emoji: "💚",
              color: "bg-animal-mint-light",
            },
            {
              label: "Total Donated",
              value: `${totalDonated.toFixed(1)} SOL`,
              emoji: "❤️",
              color: "bg-animal-pink-light",
            },
            {
              label: "Animals Rescued",
              value: `${totalRescued.toLocaleString()}`,
              emoji: "🐾",
              color: "bg-animal-peach-light",
            },
          ].map((stat, i) => (
            <div
              key={stat.label}
              data-ocid={`donation.item.${i + 1}`}
              className={`animal-card ${stat.color} rounded-2xl p-5 text-center shadow-warm`}
            >
              {isLoading ? (
                <div
                  data-ocid="donation.loading_state"
                  className="h-8 w-3/4 mx-auto bg-white/60 rounded animate-pulse mb-2"
                />
              ) : (
                <div className="text-xl font-black text-animal-brown mb-1 animate-heartbeat">
                  {stat.value}
                </div>
              )}
              <div className="text-xs font-semibold text-animal-brown-light">
                {stat.emoji} {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Rescue Stories Wall */}
        <div className="fade-in-up delay-300">
          <h3 className="text-2xl font-black text-animal-brown text-center mb-7">
            🐾 Rescue Story Wall
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayStories.slice(0, 4).map((story, i) => (
              <div
                key={`${story.animalName}-${i}`}
                data-ocid={`donation.item.${i + 1}`}
                className="animal-card bg-white rounded-2xl p-5 shadow-warm border border-animal-pink-light/30"
              >
                <div className="text-3xl text-center mb-3">
                  {["🐱", "🐶", "🐰", "🦊"][i % 4]}
                </div>
                <h4 className="font-black text-animal-brown text-center mb-2">
                  {story.animalName}
                </h4>
                <p className="text-xs text-animal-brown-light leading-relaxed mb-3 line-clamp-3">
                  {story.storyText}
                </p>
                <div className="text-center">
                  <StatusBadge status={story.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
