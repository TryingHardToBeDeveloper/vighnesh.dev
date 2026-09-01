"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/content/experience";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const job = experience[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-exp-reveal]", {
        y: 65,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 68%" },
      });
      gsap.from("[data-exp-line]", {
        scaleX: 0,
        transformOrigin: "left",
        duration: 1.2,
        ease: "power3.inOut",
        scrollTrigger: { trigger: "[data-exp-lines]", start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="experience-editorial">
      <header className="experience-header">
        <div data-exp-reveal>
          <span>04</span>
          <span>IN THE FIELD</span>
        </div>
        <h2 data-exp-reveal>
          Where theory met
          <br />
          <em>production.</em>
        </h2>
      </header>

      <article className="experience-role">
        <div className="experience-company">
          <small data-exp-reveal>
            {job.start}—{job.end} / {job.duration}
          </small>
          <h3 data-exp-reveal>{job.company}</h3>
          <div data-exp-reveal className="experience-role-name">
            <span>{job.role}</span>
            <span>{job.location}</span>
          </div>
        </div>

        <div className="experience-impact">
          <p data-exp-reveal className="experience-lead">
            {job.summary}
          </p>
          <div data-exp-lines className="experience-lines">
            {job.highlights.map((highlight, index) => (
              <div data-exp-line className="experience-line" key={highlight}>
                <span>0{index + 1}</span>
                <p>{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </article>

      <div className="experience-outcome">
        <div>
          <small>SYSTEM</small>
          <strong>
            Live LLM
            <br />
            application
          </strong>
        </div>
        <div>
          <small>INTERVENTION</small>
          <strong>
            Context + memory
            <br />
            architecture
          </strong>
        </div>
        <div className="experience-outcome-accent">
          <small>OUTCOME</small>
          <strong>
            Cost-efficient
            <br />
            behaviour restored
          </strong>
        </div>
      </div>

      <footer className="experience-stack">
        <span>STACK IN PRODUCTION</span>
        <div>
          {job.stack.map((tool) => (
            <i key={tool}>{tool}</i>
          ))}
        </div>
      </footer>
    </section>
  );
}
