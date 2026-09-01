"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type CSSProperties, type MutableRefObject } from "react";
import { Hero3DErrorBoundary } from "./hero-error-boundary";

const HeroCanvas = dynamic(() => import("./hero-canvas").then((m) => m.HeroCanvas), { ssr: false });

interface HeroShowcaseProps {
  progressRef: MutableRefObject<number>;
  style?: CSSProperties;
  className?: string;
}

export function HeroShowcase({ progressRef, style, className }: HeroShowcaseProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [quality, setQuality] = useState<"high" | "low">("high");
  const [offsetX, setOffsetX] = useState(0);
  const [motionEnabled, setMotionEnabled] = useState(true);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const narrow = window.innerWidth < 768;
    setQuality(coarse || narrow ? "low" : "high");
    // The name block occupies the left/center of the hero; the right side is
    // empty on wide viewports, so the object shifts there. On mobile it stays
    // centered — shifting it would just push it half off-screen.
    setOffsetX(narrow ? 0 : 1.5);
    setMotionEnabled(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="An icosahedral glass shell that opens on scroll to reveal a glowing neural lattice inside — representing the interface and the intelligence behind it"
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(circle at 72% 38%, rgba(63,114,175,0.16) 0%, rgba(246,241,232,0) 60%)",
        ...style,
      }}
    >
      {/* Soft CSS glow behind the canvas, standing in for post-processing
          bloom without the extra WebGL pipeline / failure surface. */}
      <div
        aria-hidden="true"
        className={motionEnabled ? "hero-glow-pulse" : undefined}
        style={{
          position: "absolute",
          top: "44%",
          left: "72%",
          width: "clamp(220px, 26vw, 420px)",
          height: "clamp(220px, 26vw, 420px)",
          borderRadius: "50%",
          backgroundColor: "#E67E22",
          filter: "blur(90px)",
          opacity: 0.22,
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      {visible ? (
        <Hero3DErrorBoundary>
          <HeroCanvas
            quality={quality}
            progressRef={progressRef}
            pointerTilt={motionEnabled}
            idleSpin={motionEnabled}
            offsetX={offsetX}
          />
        </Hero3DErrorBoundary>
      ) : null}

      <style>{`
        @keyframes hero-glow-pulse-kf {
          0%, 100% { opacity: 0.28; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.42; transform: translate(-50%, -50%) scale(1.15); }
        }
        .hero-glow-pulse {
          animation: hero-glow-pulse-kf 3.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
