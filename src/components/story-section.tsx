"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    year: "01",
    label: "THE INDIFFERENCE",
    title: "At first, code was just another assignment.",
    text: "Finished late, half understood, submitted, forgotten. I wasn’t bad at it—I simply hadn’t found a reason to care.",
  },
  {
    year: "02",
    label: "THE BUG",
    title: "Then one broken loop kept me awake.",
    text: "I stayed until 2 a.m. out of irritation, fixed it, and felt strangely proud. That small win changed ‘I have to’ into ‘let me see if this works.’",
  },
  {
    year: "03",
    label: "THE REAL SYSTEM",
    title: "Curiosity met production pressure.",
    text: "At Reliance Infrastructure, a live LLM application was quietly wasting tokens. I traced the context pipeline, rebuilt it, and watched the cost curve flatten.",
  },
  {
    year: "04",
    label: "THE BUILD",
    title: "I stopped waiting for assignments.",
    text: "I built a real-time interview analysis system end to end—audio, video, WebSockets, model logic and interface—until it reached 80% local classification accuracy.",
  },
  {
    year: "05",
    label: "NOW",
    title: "The work started pulling its own weight.",
    text: "I’m still learning, still debugging, and still staying up too late sometimes. The difference is that now I care what ships—and why it deserves to exist.",
  },
];

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-story-chapter]").forEach((chapter) => {
        gsap.from(chapter.querySelectorAll("[data-story-reveal]"), {
          y: 70,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: chapter, start: "top 72%" },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-label="How this started" className="story-editorial">
      <div className="story-progress">
        <div ref={progressRef} />
      </div>
      <header className="story-header">
        <div>
          <span>ORIGIN STORY</span>
          <span>2019—NOW</span>
        </div>
        <h2>
          I didn&apos;t start with
          <br />
          <em>passion.</em>
        </h2>
        <p>Good. That would make this story far less interesting.</p>
      </header>

      <div className="story-chapters">
        {CHAPTERS.map((chapter, index) => (
          <article data-story-chapter className="story-chapter" key={chapter.year}>
            <div data-story-reveal className="story-year">
              {chapter.year}
            </div>
            <div className="story-copy">
              <small data-story-reveal>{chapter.label}</small>
              <h3 data-story-reveal>{chapter.title}</h3>
              <p data-story-reveal>{chapter.text}</p>
            </div>
            <div
              data-story-reveal
              className={`story-mark story-mark-${index + 1}`}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
            </div>
          </article>
        ))}
      </div>

      <footer className="story-end">
        <span>NO GRAND REVELATION.</span>
        <strong>Just a growing intolerance for work that feels half-done.</strong>
      </footer>
    </section>
  );
}
