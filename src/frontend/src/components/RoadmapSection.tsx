import { useEffect, useRef } from "react";

const phases = [
  {
    quarter: "Q2 2026",
    title: "🚀 Fair Launch",
    items: [
      "Fair launch on Pump.fun",
      "Website goes live",
      "First donation records published",
    ],
    status: "In Progress",
    statusColor: "bg-animal-mint text-white",
    cardColor: "border-animal-teal",
    bgColor: "bg-animal-mint-light",
  },
  {
    quarter: "Q3 2026",
    title: "🌟 Community Growth",
    items: [
      "Listed on DexScreener",
      "Telegram & Discord communities",
      "First rescue impact report",
    ],
    status: "Coming Soon",
    statusColor: "bg-animal-peach text-white",
    cardColor: "border-animal-peach",
    bgColor: "bg-animal-peach-light",
  },
  {
    quarter: "Q4 2026",
    title: "🎗️ Official Partnership",
    items: [
      "Official charity partnership confirmed",
      "Launch NFT rescue certificates",
      "Holders receive donation acknowledgments",
    ],
    status: "Planned",
    statusColor: "bg-purple-400 text-white",
    cardColor: "border-purple-300",
    bgColor: "bg-purple-50",
  },
  {
    quarter: "2027",
    title: "🏆 1,000 Animals Rescued",
    items: [
      "Target: 1,000 animals rescued",
      "Launch 'Animal Guardian' membership",
      "Annual rescue gala event",
    ],
    status: "Planned",
    statusColor: "bg-yellow-400 text-animal-brown",
    cardColor: "border-yellow-300",
    bgColor: "bg-yellow-50",
  },
];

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

export function RoadmapSection() {
  const sectionRef = useScrollReveal();

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      data-ocid="roadmap.section"
      className="py-20 section-mint relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-black text-animal-brown mb-3">
            🐾 Roadmap
          </h2>
          <p className="text-animal-brown-light font-semibold text-lg">
            Every step, a paw print of love
          </p>
        </div>

        <div className="fade-in-up mb-12 rounded-3xl overflow-hidden shadow-warm-lg">
          <img
            src="/assets/generated/roadmap-paws.dim_1200x500.jpg"
            alt="Roadmap with paw print path and animal milestones"
            className="w-full h-48 sm:h-64 object-cover"
          />
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-animal-teal via-animal-peach to-animal-pink rounded-full -translate-y-1/2 z-0"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {phases.map((phase, i) => (
              <div
                key={phase.quarter}
                data-ocid={`roadmap.item.${i + 1}`}
                className={`fade-in-up delay-${i * 100} animal-card ${phase.bgColor} rounded-3xl p-6 shadow-warm border-t-4 ${phase.cardColor}`}
              >
                <div className="mb-4">
                  <span
                    className={`inline-block text-xs font-black px-3 py-1.5 rounded-full ${phase.statusColor}`}
                  >
                    {phase.status}
                  </span>
                </div>

                <div className="text-xs font-bold text-animal-brown-light uppercase tracking-wider mb-1">
                  {phase.quarter}
                </div>

                <h3 className="text-lg font-black text-animal-brown mb-4">
                  {phase.title}
                </h3>

                <ul className="space-y-2">
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-animal-brown"
                    >
                      <span className="text-animal-pink mt-0.5 flex-shrink-0">
                        🐾
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex justify-center">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-black text-white shadow-warm"
                    style={{
                      background: ["#6FC7BE", "#F2A36C", "#A78BFA", "#FBBF24"][
                        i
                      ],
                    }}
                  >
                    {i + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
