"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/content/profile";
import { certifications } from "@/content/certifications";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-about-line]", {
        yPercent: 110,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 68%" },
      });
      gsap.from("[data-about-card]", {
        y: 55,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-about-cards]", start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="about-editorial">
      <div className="about-index">
        <span>01</span>
        <span>ABOUT THE HUMAN</span>
        <i />
      </div>

      <div className="about-statement">
        <p>THE SHORT VERSION</p>
        <h2>
          <span>
            <span data-about-line>I care about the space</span>
          </span>
          <span>
            <span data-about-line>
              between a model that <em>works</em>
            </span>
          </span>
          <span>
            <span data-about-line>
              and a product people <em>use.</em>
            </span>
          </span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-bio">
          <span className="about-drop">V</span>
          <p>{profile.bio}</p>
        </div>
        <aside className="about-aside">
          <p>
            Based in {profile.location}. Currently finishing B.Sc. IT and looking for the next
            difficult thing worth shipping.
          </p>
          <a href="#contact" data-cursor-hover>
            Let&apos;s build something <span>↗</span>
          </a>
        </aside>
      </div>

      <div data-about-cards className="about-facts">
        <article data-about-card className="about-fact about-fact-accent">
          <small>HOW I THINK</small>
          <strong>
            Systems
            <br />
            before
            <br />
            screens.
          </strong>
          <span>Architecture, data flow and constraints first. Polish follows purpose.</span>
        </article>
        <article data-about-card className="about-fact">
          <small>CURRENT SIGNAL</small>
          <strong>
            Mumbai
            <br />→ anywhere
          </strong>
          <span>{profile.availability}</span>
        </article>
        <article data-about-card className="about-fact">
          <small>LEARNING MODE</small>
          <strong>{certifications.length.toString().padStart(2, "0")}</strong>
          <span>
            certifications completed, with React, TypeScript and cloud-native deployment currently
            in focus.
          </span>
        </article>
        <article data-about-card className="about-fact about-fact-dark">
          <small>OPERATING PRINCIPLE</small>
          <blockquote>“Make it work. Understand why. Then make it feel inevitable.”</blockquote>
          <span>My preferred order of operations.</span>
        </article>
      </div>
    </section>
  );
}
