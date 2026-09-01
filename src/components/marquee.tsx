interface MarqueeProps {
  items: string[];
  speed?: number;
  bg?: string;
  color?: string;
}

// Pure-CSS marquee: duplicates the item list so the loop is seamless.
export function Marquee({ items, speed = 28, bg = "#262626", color = "#FCFCFA" }: MarqueeProps) {
  const line = items.join("  ·  ") + "  ·  ";
  return (
    <div
      data-cursor-zone="dark"
      style={{
        overflow: "hidden",
        backgroundColor: bg,
        padding: "20px 0",
        whiteSpace: "nowrap",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          animation: `marquee-scroll ${speed}s linear infinite`,
        }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            aria-hidden={i === 1}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(20px, 3vw, 32px)",
              color,
              paddingRight: "1.5rem",
            }}
          >
            {line}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) {
          div[style*="marquee-scroll"] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
