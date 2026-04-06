const CONTRACT_ADDRESS = "S8eUST1i3HWfsrLivJrhFYDZ5hP4t4DtG1rDqVppump";
const PUMPFUN_URL = `https://pump.fun/coin/${CONTRACT_ADDRESS}`;

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-animal-brown text-white">
      {/* Hero Footer Top */}
      <div className="bg-gradient-to-r from-animal-pink via-animal-peach to-animal-mint py-10 text-center">
        <div className="text-5xl mb-3">❤️</div>
        <h2 className="text-2xl font-black text-white drop-shadow">
          $ANIMAL — Born from Love
        </h2>
        <p className="text-white/80 mt-2 font-semibold text-sm">
          Every transaction warms the life of a small creature in this world
        </p>
      </div>

      {/* Links Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 gap-10 max-w-2xl mx-auto">
          {/* Quick Links */}
          <div>
            <h3 className="font-black text-animal-peach mb-4 text-base">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Our Story", href: "#story" },
                { label: "Tokenomics", href: "#tokenomics" },
                { label: "Roadmap", href: "#roadmap" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-ocid="nav.link"
                    className="text-white/70 hover:text-animal-mint transition-colors text-sm font-semibold"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    🐾 {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-black text-animal-mint mb-4 text-base">
              Community
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={PUMPFUN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="nav.link"
                  className="text-white/70 hover:text-animal-peach transition-colors text-sm font-semibold"
                >
                  💕 Buy on Pump.fun
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="text-white/50 text-xs">
            © {year} $ANIMAL. 100% of fees go to animal rescue. Fully
            transparent and verifiable on-chain.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-white/70 transition-colors text-xs"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
