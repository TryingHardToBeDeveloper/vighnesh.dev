"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Magnetic } from "./magnetic";

gsap.registerPlugin(ScrollTrigger);

interface HeroMonitorProps {
  tagline: string;
  location: string;
}

const STATS = [
  { value: "+96%", label: "RL agent improvement" },
  { value: "80%", label: "Local classification accuracy" },
  { value: "57", label: "Automated tests shipped" },
];

export function HeroMonitor({ tagline, location }: HeroMonitorProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        yPercent: 110,
        opacity: 0,
        duration: 1,
        stagger: 0.07,
        ease: "power4.out",
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        })
        .to("[data-hero-word]", { xPercent: -18, scale: 1.08, ease: "none" }, 0)
        .to("[data-hero-portrait]", { yPercent: -10, xPercent: 8, scale: 1.08, ease: "none" }, 0)
        .to("[data-hero-copy]", { xPercent: -18, opacity: 0, ease: "none" }, 0.12)
        .to("[data-hero-stats]", { xPercent: 22, opacity: 0, ease: "none" }, 0.12)
        .to("[data-hero-meta]", { opacity: 0, ease: "none" }, 0.2);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const moveField = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    fieldRef.current?.style.setProperty("--x", `${event.clientX - rect.left}px`);
    fieldRef.current?.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  return (
    <section ref={sectionRef} id="index" className="portrait-hero" onPointerMove={moveField}>
      <div className="portrait-hero-stage">
        <div ref={fieldRef} className="portrait-hero-field" aria-hidden="true" />

        <div data-hero-meta className="portrait-hero-meta">
          <span>AI/ML ENGINEER · FULL-STACK BUILDER</span>
          <span>{location}</span>
          <span className="portrait-hero-available">
            <i /> AVAILABLE FOR WORK
          </span>
        </div>

        <div data-hero-word className="portrait-hero-word" aria-hidden="true">
          VIGHNESH
        </div>

        <div data-hero-portrait className="portrait-hero-person">
          <Image
            src="/images/vighnesh-portrait.png"
            alt="Vighnesh Devarukhkar wearing a black suit"
            fill
            priority
            sizes="(max-width: 700px) 90vw, 54vw"
          />
        </div>

        <div data-hero-copy className="portrait-hero-copy">
          <p className="portrait-hero-script">
            <span data-hero-reveal>Hello, I&apos;m</span>
          </p>
          <h1>
            <span>
              <span data-hero-reveal>Vighnesh</span>
            </span>
            <span>
              <span data-hero-reveal>Devarukhkar.</span>
            </span>
          </h1>
          <h2 data-hero-reveal>I build intelligent systems that work beyond the demo.</h2>
          <p data-hero-reveal className="portrait-hero-intro">
            {tagline}
          </p>
          <div data-hero-reveal className="portrait-hero-actions">
            <Magnetic strength={0.2}>
              <a href="#work" data-cursor-hover>
                SELECTED WORK <b>↘</b>
              </a>
            </Magnetic>
            <a href="#about" data-cursor-hover>
              ABOUT ME ↗
            </a>
          </div>
        </div>

        <aside data-hero-stats className="portrait-hero-stats" aria-label="Selected outcomes">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </aside>

        <div className="portrait-hero-scroll">
          SCROLL TO ACTIVATE <span>↓</span>
        </div>
      </div>
    </section>
  );
}
