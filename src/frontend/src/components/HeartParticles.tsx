import { useEffect, useRef } from "react";

interface Particle {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
}

export function HeartParticles() {
  const containerRef = useRef<HTMLDivElement>(null);

  const particles: Particle[] = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: (i * 5.5 + Math.random() * 5) % 100,
    delay: (i * 1.1) % 12,
    duration: 8 + (i % 6),
    size: 12 + (i % 8),
  }));

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute select-none"
          style={{
            left: `${p.x}%`,
            bottom: "-10px",
            fontSize: `${p.size}px`,
            animationName: "floatUp",
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            opacity: 0.7,
            color:
              p.id % 3 === 0
                ? "#E97B8E"
                : p.id % 3 === 1
                  ? "#F2A36C"
                  : "#6FC7BE",
          }}
        >
          {p.id % 4 === 0
            ? "💕"
            : p.id % 4 === 1
              ? "🐾"
              : p.id % 4 === 2
                ? "❤️"
                : "✨"}
        </span>
      ))}
    </div>
  );
}
