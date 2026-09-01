"use client";

import { useId } from "react";

interface ArcTextProps {
  text: string;
  radius?: number;
  fontSize?: number;
  color?: string;
  className?: string;
  spin?: boolean;
  spinDuration?: number;
}

// Renders repeating text along a circular path — decorative only (aria-hidden).
// spin=true gives it Oryzo/Karl's slow-rotating badge feel; respects reduced motion via CSS.
export function ArcText({
  text,
  radius = 90,
  fontSize = 13,
  color = "#262626",
  className,
  spin = true,
  spinDuration = 18,
}: ArcTextProps) {
  const id = useId().replace(/[:]/g, "");
  const size = radius * 2 + fontSize * 2;
  const cx = size / 2;
  const cy = size / 2;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
      style={{
        animation: spin ? `arc-spin ${spinDuration}s linear infinite` : undefined,
      }}
    >
      <path
        id={id}
        d={`M ${cx - radius},${cy} a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 ${-radius * 2},0`}
        fill="none"
      />
      <text
        fill={color}
        fontFamily="'Inter', sans-serif"
        fontSize={fontSize}
        fontWeight={500}
        letterSpacing="0.08em"
      >
        <textPath href={`#${id}`} startOffset="0%">
          {text}
        </textPath>
      </text>
      <style>{`
        @keyframes arc-spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          svg { animation: none !important; }
        }
      `}</style>
    </svg>
  );
}
