import { CheckCheck, Copy, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { AnimalRescueStats } from "../backend.d";

const CONTRACT_ADDRESS = "S8eUST1i3HWfsrLivJrhFYDZ5hP4t4DtG1rDqVppump";
const PUMPFUN_URL = `https://pump.fun/coin/${CONTRACT_ADDRESS}`;
const SOLSCAN_URL = `https://solscan.io/token/${CONTRACT_ADDRESS}`;

interface HeroSectionProps {
  stats?: AnimalRescueStats;
  isLoading?: boolean;
}

function useCountUp(target: number, duration = 2000, enabled = true) {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!enabled || startedRef.current || target === 0) return;
    startedRef.current = true;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, enabled]);

  return count;
}

const TICKER_ITEMS = [
  "🐾 Just now, a transaction helped rescue a stray kitten… it's soaking up the sunshine 🌞",
  "💕 Every $ANIMAL trade is a warm hug for a furry friend",
  "❤️ Each buy or sell is an act of love — join us as a guardian of animals",
  "🐶 Golden is home! Thank you to all $ANIMAL guardians 🏠",
  "🌟 100% of fees go to animal rescue — no dev tax, ever",
  "🐾 Transparent on-chain records — every donation is verifiable",
];

function ContractAddressBox() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const shortAddress = `${CONTRACT_ADDRESS.slice(0, 8)}...${CONTRACT_ADDRESS.slice(-8)}`;

  return (
    <div
      data-ocid="hero.card"
      className="mt-4 bg-white/80 backdrop-blur rounded-3xl px-5 py-4 shadow-warm-lg border border-animal-pink-light/50 max-w-lg mx-auto w-full"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-bold text-animal-brown-light uppercase tracking-wider">
          Contract Address
        </span>
        <a
          href={SOLSCAN_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="hero.link"
          className="ml-auto flex items-center gap-1 text-xs font-semibold text-animal-pink hover:text-animal-brown transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          Solscan
        </a>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs sm:text-sm text-animal-brown flex-1 select-all">
          <span className="hidden sm:inline">{CONTRACT_ADDRESS}</span>
          <span className="sm:hidden">{shortAddress}</span>
        </span>
        <button
          type="button"
          data-ocid="hero.button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 shadow-warm"
          style={{
            background: copied
              ? "linear-gradient(135deg, #6BCB8B, #4CAF7A)"
              : "linear-gradient(135deg, #E97B8E, #F2A36C)",
            color: "white",
          }}
          aria-label={copied ? "Copied!" : "Copy contract address"}
        >
          {copied ? (
            <>
              <CheckCheck className="w-3.5 h-3.5" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function HeroSection({ stats, isLoading }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const rescuedCount = Number(stats?.totalAnimalsRescued ?? 1247);
  const animatedCount = useCountUp(rescuedCount, 2000, isVisible && !isLoading);

  const tickerText = TICKER_ITEMS.join("   ✦   ");

  return (
    <section
      id="home"
      ref={heroRef}
      data-ocid="hero.section"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-animals.dim_1400x800.jpg"
          alt="Cartoon animals on a sunny meadow"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#BFE7E3]/70 via-[#F6D2B4]/50 to-[#F7F1E6]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 pb-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="animate-breathe mb-6">
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-animal-brown"
                style={{ textShadow: "0 2px 20px rgba(233,123,142,0.35)" }}
              >
                Every Heartbeat
                <br />
                <span className="gradient-text-pink">Rescues an Animal</span>
              </h1>
            </div>

            <p className="text-base sm:text-lg font-semibold text-animal-brown-light mb-8 max-w-2xl mx-auto leading-relaxed">
              $ANIMAL — buy once, give a furry life a second chance.
              <br />
              <span className="text-animal-pink font-bold">
                100% of fees go directly to animal rescue
              </span>
              , making every transaction the purest act of love.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <a
                href={PUMPFUN_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="hero.primary_button"
                className="btn-pink-gradient px-8 py-4 rounded-full text-base font-black shadow-warm-lg w-full sm:w-auto text-center"
              >
                Buy on Pump.fun 🐾
              </a>
              <button
                type="button"
                data-ocid="hero.secondary_button"
                onClick={() => {
                  document
                    .getElementById("donation")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-mint-outline px-8 py-4 rounded-full text-base font-black w-full sm:w-auto text-center"
              >
                See Real-Time Impact 💚
              </button>
            </div>

            <div
              data-ocid="hero.card"
              className="inline-flex items-center gap-3 bg-white/80 backdrop-blur rounded-3xl px-8 py-4 shadow-warm-lg border border-animal-pink-light/50"
            >
              <span className="text-3xl animate-heartbeat">🐾</span>
              <div className="text-left">
                <div className="text-xs font-bold text-animal-brown-light uppercase tracking-wider">
                  Animals Rescued
                </div>
                <div className="text-3xl font-black gradient-text-pink animate-heartbeat">
                  {isLoading ? "..." : animatedCount.toLocaleString()}
                </div>
              </div>
              <span className="text-2xl ml-2">💕</span>
            </div>

            <ContractAddressBox />
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="relative z-10 bg-animal-pink/90 backdrop-blur py-2.5 overflow-hidden">
        <div className="ticker-content flex">
          <span className="text-white text-sm font-semibold px-4 whitespace-nowrap">
            {tickerText}&nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;{tickerText}
          </span>
        </div>
      </div>
    </section>
  );
}
