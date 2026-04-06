import { useEffect, useRef, useState } from "react";

const tokenomicsData = [
  {
    label: "Total Supply",
    value: "1 Billion",
    detail: "Fair launch, no pre-mine",
    emoji: "🌟",
    color: "#E97B8E",
  },
  {
    label: "Liquidity",
    value: "100%",
    detail: "Auto-created on Pump.fun and permanently locked",
    emoji: "💧",
    color: "#6FC7BE",
  },
  {
    label: "Transaction Fees",
    value: "100% Donated",
    detail: "Every fee goes to animal rescue",
    emoji: "❤️",
    color: "#E97B8E",
  },
  {
    label: "Dev / Marketing Tax",
    value: "0%",
    detail: "No team cut, ever",
    emoji: "🐾",
    color: "#6FC7BE",
  },
];

const donutSegments = [
  { label: "Liquidity", percent: 80, color: "#6FC7BE", emoji: "💧" },
  { label: "Reserve", percent: 20, color: "#F2A36C", emoji: "🌟" },
];

function DonutChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const radius = 80;
  const cx = 110;
  const cy = 110;
  const strokeWidth = 28;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;
  const segments = donutSegments.map((seg) => {
    const dash = (seg.percent / 100) * circumference;
    const gap = circumference - dash;
    const currentOffset = offset;
    offset += dash;
    return { ...seg, dash, gap, offset: -currentOffset - circumference * 0.25 };
  });

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg
          width="220"
          height="220"
          viewBox="0 0 220 220"
          role="img"
          aria-label="Token distribution chart"
        >
          <title>Token Distribution</title>
          {segments.map((seg, i) => (
            <circle
              key={seg.label}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={hoveredIdx === i ? strokeWidth + 4 : strokeWidth}
              strokeDasharray={`${seg.dash} ${seg.gap}`}
              strokeDashoffset={seg.offset}
              strokeLinecap="round"
              style={{
                transition: "stroke-width 0.2s ease",
                cursor: "pointer",
              }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            />
          ))}
          <text
            x={cx}
            y={cy - 10}
            textAnchor="middle"
            fill="#3B2A22"
            fontSize="13"
            fontWeight="700"
            fontFamily="Nunito"
          >
            $ANIMAL
          </text>
          <text
            x={cx}
            y={cy + 10}
            textAnchor="middle"
            fontSize="11"
            fill="#6A584B"
            fontFamily="Nunito"
          >
            Distribution
          </text>
        </svg>

        {hoveredIdx !== null && (
          <div className="donut-tooltip absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 rounded-2xl px-4 py-2 shadow-warm-lg text-center pointer-events-none z-10">
            <div className="text-lg">{segments[hoveredIdx].emoji}</div>
            <div className="font-black text-animal-brown text-sm">
              {segments[hoveredIdx].label}
            </div>
            <div className="font-bold text-animal-pink text-lg">
              {segments[hoveredIdx].percent}%
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-3 mt-2">
        {segments.map((seg, i) => (
          <div
            key={seg.label}
            className="flex items-center gap-1.5 cursor-pointer"
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: seg.color }}
            />
            <span className="text-xs font-semibold text-animal-brown-light">
              {seg.label} {seg.percent}%
            </span>
          </div>
        ))}
      </div>
    </div>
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
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" },
    );
    if (!ref.current) return;
    const items = ref.current.querySelectorAll(".fade-in-up");
    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export function TokenomicsSection() {
  const sectionRef = useScrollReveal();

  return (
    <section
      id="tokenomics"
      ref={sectionRef}
      data-ocid="tokenomics.section"
      className="py-20 section-mint relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-black text-animal-brown mb-3">
            💰 Tokenomics
          </h2>
          <p className="text-animal-brown-light font-semibold text-lg">
            Transparent, fair, and built with love
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in-up flex flex-col items-center">
            <DonutChart />
            <div className="mt-6 bg-white/80 rounded-2xl p-5 shadow-warm text-center max-w-xs">
              <div className="text-3xl mb-2">❤️</div>
              <h3 className="font-black text-animal-brown mb-2">
                100% Fees to Charity
              </h3>
              <p className="text-sm text-animal-brown-light leading-relaxed">
                Every buy and sell on Pump.fun generates fees — and every single
                one goes directly to animal rescue organizations.
              </p>
            </div>
          </div>

          <div className="fade-in-up delay-200">
            <div className="grid sm:grid-cols-2 gap-4">
              {tokenomicsData.map((item, i) => (
                <div
                  key={item.label}
                  data-ocid={`tokenomics.item.${i + 1}`}
                  className="animal-card bg-white rounded-2xl p-5 shadow-warm border-l-4"
                  style={{ borderLeftColor: item.color }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="font-bold text-animal-brown text-sm">
                      {item.label}
                    </span>
                  </div>
                  <div className="font-black text-xl text-animal-brown mb-1">
                    {item.value}
                  </div>
                  <div className="text-xs text-animal-brown-light leading-snug">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
