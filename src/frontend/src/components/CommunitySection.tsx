import { CheckCheck, Copy, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CONTRACT_ADDRESS = "S8eUST1i3HWfsrLivJrhFYDZ5hP4t4DtG1rDqVppump";
const PUMPFUN_URL = `https://pump.fun/coin/${CONTRACT_ADDRESS}`;
const SOLSCAN_URL = `https://solscan.io/token/${CONTRACT_ADDRESS}`;

const animalWelcome = [
  { emoji: "🦊", key: "fox" },
  { emoji: "🐱", key: "cat" },
  { emoji: "🐶", key: "dog" },
  { emoji: "🐼", key: "panda" },
  { emoji: "🐧", key: "penguin" },
  { emoji: "🦌", key: "deer" },
  { emoji: "🐰", key: "rabbit" },
  { emoji: "🦔", key: "hedgehog" },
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
      { threshold: 0.1 },
    );
    if (!ref.current) return;
    const items = ref.current.querySelectorAll(".fade-in-up");
    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function CommunityContractBox() {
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
      data-ocid="community.card"
      className="fade-in-up mt-6 bg-white/80 backdrop-blur rounded-3xl px-5 py-4 shadow-warm border border-animal-pink-light/50 max-w-xs w-full"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-bold text-animal-brown-light uppercase tracking-wider">
          Contract Address
        </span>
        <a
          href={SOLSCAN_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="community.link"
          className="ml-auto flex items-center gap-1 text-xs font-semibold text-animal-pink hover:text-animal-brown transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          Solscan
        </a>
      </div>
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs text-animal-brown flex-1 select-all">
          {shortAddress}
        </span>
        <button
          type="button"
          data-ocid="community.button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 shadow-warm flex-shrink-0"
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
      <a
        href={PUMPFUN_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="community.link"
        className="flex items-center justify-center gap-1.5 w-full py-2 rounded-full text-xs font-bold text-white transition-all duration-200"
        style={{ background: "linear-gradient(135deg, #E97B8E, #F2A36C)" }}
      >
        <ExternalLink className="w-3 h-3" />
        Buy directly on Pump.fun
      </a>
    </div>
  );
}

export function CommunitySection() {
  const sectionRef = useScrollReveal();

  return (
    <section
      id="community"
      ref={sectionRef}
      data-ocid="community.section"
      className="py-20 section-cream relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="text-center text-3xl sm:text-4xl mb-2 select-none"
      >
        {animalWelcome.map((a, i) => (
          <span
            key={a.key}
            className="inline-block mx-1"
            style={{
              animationName: "heartbeat",
              animationDuration: `${1.5 + i * 0.2}s`,
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
            }}
          >
            {a.emoji}
          </span>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-black text-animal-brown mb-3">
            Become a Guardian of Animals 🐾
          </h2>
          <p className="text-animal-brown-light font-semibold text-lg max-w-xl mx-auto">
            Join a global family of animal lovers — spreading warmth and love
            with every transaction
          </p>
        </div>

        <div className="flex flex-col items-center">
          <a
            href={PUMPFUN_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="community.item.pumpfun"
            className="fade-in-up animal-card bg-animal-pink-light rounded-3xl p-8 shadow-warm border border-animal-pink flex flex-col items-center text-center no-underline group max-w-xs w-full"
          >
            <span className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-200">
              🐼
            </span>

            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 shadow-warm"
              style={{ backgroundColor: "#E97B8E" }}
            >
              <span className="text-2xl">🐾</span>
            </div>

            <h3 className="font-black text-animal-brown text-lg mb-2">
              Pump.fun
            </h3>
            <p className="text-sm text-animal-brown-light leading-relaxed mb-4 flex-1">
              Buy $ANIMAL now and start your guardian journey
            </p>

            <span
              className="px-5 py-2 rounded-full text-sm font-bold shadow-warm inline-block text-white"
              style={{
                background: "linear-gradient(135deg, #E97B8E, #F2A36C)",
              }}
            >
              🚀 Buy Now
            </span>
          </a>

          <CommunityContractBox />
        </div>
      </div>
    </section>
  );
}
