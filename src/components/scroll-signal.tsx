"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  ["about", "INPUT / HUMAN"],
  ["stack", "PROCESS / CAPABILITY"],
  ["work", "OUTPUT / WORK"],
  ["experience", "DEPLOY / EXPERIENCE"],
  ["contact", "CONNECT / START"],
] as const;

export function ScrollSignal() {
  const rootRef = useRef<HTMLDivElement>(null);
  const puckRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 900px)").matches) return;
    const root = rootRef.current;
    const puck = puckRef.current;
    if (!root || !puck) return;

    gsap.set(root, { autoAlpha: 0 });
    const main = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: ({ progress }) => {
        const visible = progress > 0.075 && progress < 0.955;
        gsap.to(root, { autoAlpha: visible ? 1 : 0, duration: 0.25, overwrite: true });
        const wave = Math.sin(progress * Math.PI * 5) * 32;
        gsap.set(root, { y: `${12 + progress * 66}vh`, x: wave });
        gsap.set(puck, {
          rotate: progress * 1800,
          scale: 0.82 + Math.sin(progress * Math.PI * 10) * 0.12,
        });
      },
    });

    const stageTriggers = STAGES.map(([id, label], index) => {
      const section = document.getElementById(id);
      if (!section) return null;
      return ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        onToggle: ({ isActive }) => {
          if (!isActive || !labelRef.current) return;
          labelRef.current.textContent = label;
          root.dataset.stage = String(index);
          gsap.fromTo(
            labelRef.current,
            { opacity: 0, x: 12 },
            { opacity: 1, x: 0, duration: 0.35 },
          );
          gsap.fromTo(
            puck,
            { scale: 1.45 },
            { scale: 1, duration: 0.65, ease: "elastic.out(1,.45)" },
          );
        },
      });
    });

    return () => {
      main.kill();
      stageTriggers.forEach((trigger) => trigger?.kill());
    };
  }, []);

  return (
    <div ref={rootRef} className="scroll-signal" aria-hidden="true">
      <span ref={labelRef}>INPUT / HUMAN</span>
      <div className="scroll-signal-track" />
      <div ref={puckRef} className="scroll-signal-puck">
        <i />
        <b>VD</b>
      </div>
    </div>
  );
}
