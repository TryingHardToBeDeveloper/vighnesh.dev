"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Magnetic } from "./magnetic";

gsap.registerPlugin(ScrollTrigger);

interface HeroMonitorProps {
  tagline: string;
  location: string;
}

const ROLES = ["AI systems", "full-stack products", "useful intelligence", "production software"];

export function HeroMonitor({ tagline, location }: HeroMonitorProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = reduceMotion
      ? undefined
      : setInterval(() => setRole((value) => (value + 1) % ROLES.length), 2200);
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        yPercent: 110,
        duration: 1,
        stagger: 0.08,
        ease: "power4.out",
        delay: 0.15,
      });
      gsap.to("[data-hero-content]", {
        yPercent: -10,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".signal-heading > span:nth-child(1)", {
        xPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      gsap.to(".signal-heading > span:nth-child(2)", {
        xPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      gsap.to(".signal-heading > span:nth-child(3)", {
        xPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      gsap.to(".signal-proof-one", {
        yPercent: -90,
        rotate: 8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
      gsap.to(".signal-proof-two", {
        yPercent: 65,
        rotate: -7,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    }, sectionRef);
    return () => {
      if (timer) clearInterval(timer);
      ctx.revert();
    };
  }, []);

  const moveField = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (fieldRef.current) {
      fieldRef.current.style.setProperty("--x", `${x}px`);
      fieldRef.current.style.setProperty("--y", `${y}px`);
    }
  };

  return (
    <section ref={sectionRef} id="index" className="signal-hero" onPointerMove={moveField}>
      <div ref={fieldRef} className="signal-field" aria-hidden="true" />
      <div className="signal-orbit signal-orbit-one" aria-hidden="true" />
      <div className="signal-orbit signal-orbit-two" aria-hidden="true" />

      <div data-hero-content className="signal-content">
        <div className="signal-meta">
          <span>{location}</span>
        </div>

        <div className="signal-heading-wrap">
          <p className="signal-kicker">
            <span data-hero-reveal>Engineer × builder × curious human</span>
          </p>
          <h1 className="signal-heading" aria-label="I make machines feel useful">
            <span>
              <span data-hero-reveal>I make</span>
            </span>
            <span className="signal-heading-shift">
              <span data-hero-reveal>machines feel</span>
            </span>
            <span>
              <span data-hero-reveal className="signal-accent">
                useful.
              </span>
            </span>
          </h1>
        </div>

        <div className="signal-bottom">
          <div className="signal-intro">
            <p>{tagline}</p>
            <div className="signal-actions">
              <Magnetic strength={0.25}>
                <a href="#work" className="signal-button signal-button-dark" data-cursor-hover>
                  Explore selected work <b>↘</b>
                </a>
              </Magnetic>
              <a href="#about" className="signal-text-link" data-cursor-hover>
                My story ↗
              </a>
            </div>
          </div>

          <div className="signal-console">
            <div className="signal-console-top">
              <span>LIVE SIGNAL</span>
              <span>VD—26</span>
            </div>
            <p>
              I build <strong aria-live="polite">{ROLES[role]}</strong>
            </p>
            <div className="signal-bars" aria-hidden="true">
              {Array.from({ length: 18 }, (_, index) => (
                <i key={index} style={{ height: `${22 + ((index * 17) % 62)}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="signal-proof signal-proof-one">
        <small>MODEL RESULT</small>
        <strong>+96%</strong>
        <span>agent improvement</span>
      </div>
      <div className="signal-proof signal-proof-two">
        <small>PRODUCTION</small>
        <strong>80%</strong>
        <span>classification accuracy</span>
      </div>
      <div className="signal-scroll">
        SCROLL TO ENTER <span>↓</span>
      </div>
    </section>
  );
}
