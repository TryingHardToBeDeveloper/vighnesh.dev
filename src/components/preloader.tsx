"use client";

import { useEffect, useState } from "react";

const BOOT_LINES = [
  "sys_log: initializing workshop_OS v1.0...",
  "sys_log: mounting /workbench, /stack, /projects...",
  "sys_log: loading models — desk, monitor, server_rack, robotic_arm...",
  "sys_log: warming GSAP timelines...",
  "sys_log: workshop ready.",
];

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    const shouldSkip =
      sessionStorage.getItem("portfolio-intro-seen") === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches;
    if (shouldSkip) {
      setSkip(true);
      return;
    }
    sessionStorage.setItem("portfolio-intro-seen", "true");
    let raf = 0;
    const start = performance.now();
    const duration = 1700;
    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      setLineIndex(Math.min(BOOT_LINES.length - 1, Math.floor((pct / 100) * BOOT_LINES.length)));
      if (pct < 100) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (skip) return null;
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: "16px",
        padding: "0 10vw",
        backgroundColor: "#0d0d0d",
        opacity: done ? 0 : 1,
        pointerEvents: done ? "none" : "auto",
        transition: "opacity 0.6s ease",
      }}
    >
      <div
        style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "#2E8B57" }}
      >
        {BOOT_LINES.slice(0, lineIndex + 1).map((line, index) => (
          <p key={line} style={{ margin: "0 0 6px", opacity: index === lineIndex ? 1 : 0.45 }}>
            {line}
            {index === lineIndex && (
              <span
                className="animate-blink"
                style={{
                  display: "inline-block",
                  width: "7px",
                  height: "13px",
                  backgroundColor: "#2E8B57",
                  marginLeft: "6px",
                  transform: "translateY(1px)",
                }}
              />
            )}
          </p>
        ))}
      </div>
      <div
        style={{
          width: "min(320px,70vw)",
          height: "2px",
          backgroundColor: "rgba(252,252,250,.12)",
          overflow: "hidden",
          marginTop: "8px",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            backgroundColor: "#E67E22",
            transition: "width .1s linear",
          }}
        />
      </div>
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "12px",
          color: "#9C948A",
          margin: 0,
        }}
      >
        {String(progress).padStart(3, "0")}%
      </p>
    </div>
  );
}
