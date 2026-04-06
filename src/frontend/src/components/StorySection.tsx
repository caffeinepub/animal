import { useEffect, useRef } from "react";

const rescueCards = [
  {
    name: "Little Blossom",
    emoji: "🐱",
    before: "Found covered in wounds, eyes full of helplessness…",
    after: "Now purring away in a warm home 💤",
    color: "bg-animal-pink-light",
  },
  {
    name: "Golden",
    emoji: "🐶",
    before: "Wandered the streets for years, coat tangled and matted…",
    after: "Found a loving new home, runs joyfully every day 🏃",
    color: "bg-animal-mint-light",
  },
  {
    name: "Dumpling",
    emoji: "🐼",
    before: "Swallowed a foreign object, needed emergency care…",
    after: "Surgery was a success! Now enjoying bamboo snacks 🎋",
    color: "bg-animal-peach-light",
  },
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" },
    );
    if (!ref.current) return;
    const items = ref.current.querySelectorAll(".fade-in-up");
    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export function StorySection() {
  const sectionRef = useScrollReveal();

  return (
    <section
      id="story"
      ref={sectionRef}
      data-ocid="story.section"
      className="py-20 section-cream relative"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-16 overflow-hidden"
      >
        <svg
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          className="w-full h-full"
          aria-hidden="true"
        >
          <path
            d="M0,30 C200,0 400,60 600,30 C800,0 1000,60 1200,30 L1200,0 L0,0 Z"
            fill="#F6D2B4"
            opacity="0.5"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-black text-animal-brown mb-3">
            ❤️ Our Story
          </h2>
          <p className="text-animal-brown-light font-semibold max-w-lg mx-auto">
            Behind every transaction is a warm life story
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center mb-14">
          <div className="fade-in-up order-2 md:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-warm-lg">
              <img
                src="/assets/generated/story-deer.dim_600x600.jpg"
                alt="A baby deer being gently cared for"
                className="w-full h-80 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent p-5">
                <p className="text-white font-bold text-lg">
                  🦌 It's happy now 💚
                </p>
              </div>
            </div>
          </div>

          <div className="fade-in-up delay-200 order-1 md:order-2 space-y-5">
            <p className="text-lg font-semibold text-animal-brown leading-relaxed">
              We are a group of animal lovers who launched $ANIMAL on Pump.fun
              with one purpose:{" "}
              <strong className="text-animal-pink">
                turning transaction fees into real rescue power.
              </strong>
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-white rounded-2xl p-4 shadow-warm border border-animal-peach-light/60">
                <span className="text-2xl">💛</span>
                <div>
                  <div className="font-bold text-animal-brown">
                    Zero dev tax, zero marketing tax
                  </div>
                  <div className="text-sm text-animal-brown-light">
                    All fees are fully transparent — no team cut, ever
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white rounded-2xl p-4 shadow-warm border border-animal-mint-light/60">
                <span className="text-2xl">💚</span>
                <div>
                  <div className="font-bold text-animal-brown">
                    100% of fees go to animal rescue
                  </div>
                  <div className="text-sm text-animal-brown-light">
                    Every trade directly funds shelters and rescue operations
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white rounded-2xl p-4 shadow-warm border border-animal-pink-light/60">
                <span className="text-2xl">❤️</span>
                <div>
                  <div className="font-bold text-animal-brown">
                    Partnered with Best Friends Animal Society
                  </div>
                  <div className="text-sm text-animal-brown-light">
                    Every donation is verifiable on-chain, open to anyone
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="fade-in-up mb-14">
          <div className="rounded-3xl overflow-hidden shadow-warm-lg">
            <img
              src="/assets/generated/rescue-before-after.dim_800x400.jpg"
              alt="Animal rescue before and after transformation"
              className="w-full h-64 sm:h-80 object-cover"
            />
          </div>
          <p className="text-center mt-3 text-sm font-semibold text-animal-brown-light">
            💕 Every $ANIMAL transaction helps create miracles like these
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {rescueCards.map((card, i) => (
            <div
              key={card.name}
              data-ocid={`story.item.${i + 1}`}
              className={`fade-in-up delay-${(i + 1) * 100} animal-card ${card.color} rounded-3xl p-6 shadow-warm border border-white/70`}
            >
              <div className="text-4xl mb-3 text-center">{card.emoji}</div>
              <h3 className="text-xl font-black text-animal-brown text-center mb-3">
                Rescue Story: {card.name}
              </h3>
              <div className="space-y-2">
                <div className="bg-white/60 rounded-xl p-3">
                  <div className="text-xs font-bold text-animal-brown-light uppercase tracking-wide mb-1">
                    Before
                  </div>
                  <p className="text-sm text-animal-brown">{card.before}</p>
                </div>
                <div className="text-center text-xl">💖</div>
                <div className="bg-white/80 rounded-xl p-3">
                  <div className="text-xs font-bold text-animal-pink uppercase tracking-wide mb-1">
                    Now
                  </div>
                  <p className="text-sm font-semibold text-animal-brown">
                    {card.after}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
