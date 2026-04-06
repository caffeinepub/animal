import { useEffect, useState } from "react";

const CONTRACT_ADDRESS = "S8eUST1i3HWfsrLivJrhFYDZ5hP4t4DtG1rDqVppump";
const PUMPFUN_URL = `https://pump.fun/coin/${CONTRACT_ADDRESS}`;

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "Impact", href: "#donation" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Community", href: "#community" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      data-ocid="nav.panel"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-warm" : ""
      } glass-nav`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            data-ocid="nav.link"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-2 flex-shrink-0 bg-transparent border-none cursor-pointer p-0"
          >
            <img
              src="/assets/generated/fox-logo-transparent.dim_200x200.png"
              alt="$ANIMAL Fox Mascot"
              className="h-10 w-10 object-contain animate-wag-tail"
            />
            <span className="font-black text-xl gradient-text-pink tracking-tight">
              $ANIMAL
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                data-ocid="nav.link"
                onClick={() => handleNavClick(link.href)}
                className="px-3 py-2 rounded-xl text-sm font-semibold text-animal-brown hover:text-animal-pink hover:bg-animal-pink-light/40 transition-all duration-200 bg-transparent border-none cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={PUMPFUN_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="nav.primary_button"
              className="btn-pink-gradient px-4 py-2 rounded-full text-sm font-bold shadow-warm flex items-center gap-1.5"
            >
              🐾 Buy on Pump.fun
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            data-ocid="nav.toggle"
            className="md:hidden p-2 rounded-xl text-animal-brown hover:bg-animal-pink-light/40 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          data-ocid="nav.modal"
          className="md:hidden glass-nav border-t border-animal-pink-light/30 px-4 pb-4 pt-2"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                data-ocid="nav.link"
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-animal-brown hover:text-animal-pink hover:bg-animal-pink-light/40 transition-all text-left bg-transparent border-none cursor-pointer w-full"
              >
                {link.label}
              </button>
            ))}
            <a
              href={PUMPFUN_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="nav.primary_button"
              className="btn-pink-gradient mt-2 px-4 py-3 rounded-full text-sm font-bold text-center shadow-warm"
            >
              🐾 Buy on Pump.fun
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
