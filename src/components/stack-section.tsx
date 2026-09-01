"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillGroups } from "@/content/skills";

gsap.registerPlugin(ScrollTrigger);

const LEVEL = { learning: 1, working: 2, proficient: 3, expert: 4 } as const;

export function StackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const group = skillGroups[active];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-stack-reveal]", {
        y: 70,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="stack" className="stack-editorial">
      <header className="stack-header">
        <div data-stack-reveal className="stack-label">
          <span>03</span>
          <span>CAPABILITY MAP</span>
        </div>
        <h2 data-stack-reveal>
          Tools change.
          <br />
          <em>Thinking scales.</em>
        </h2>
        <p data-stack-reveal>
          I choose technology by the problem it solves—not by what happens to be trending this week.
        </p>
      </header>

      <div data-stack-reveal className="stack-interface">
        <nav aria-label="Skill categories" className="stack-nav">
          {skillGroups.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActive(index)}
              className={active === index ? "is-active" : ""}
              data-cursor-hover
            >
              <span>0{index + 1}</span>
              <strong>{item.title}</strong>
              <i>↗</i>
            </button>
          ))}
        </nav>

        <div className="stack-panel" key={group.id}>
          <div className="stack-panel-head">
            <span>ACTIVE MODULE / 0{active + 1}</span>
            <span>{group.skills.length} CAPABILITIES</span>
          </div>
          <h3>{group.title}</h3>
          <p>
            {group.summary ||
              "Core technical foundations used to reason clearly about complex systems."}
          </p>

          <div className="stack-skills">
            {group.skills.map((skill, index) => (
              <div
                className="stack-skill"
                key={skill.name}
                style={{ animationDelay: `${index * 45}ms` }}
              >
                <span>{skill.name}</span>
                <div aria-label={`${skill.level} level`} className="stack-level">
                  {Array.from({ length: 4 }, (_, dot) => (
                    <i key={dot} className={dot < LEVEL[skill.level] ? "filled" : ""} />
                  ))}
                </div>
                <small>{skill.level}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="stack-legend">
        <span>LEARNING</span>
        <i />
        <span>WORKING</span>
        <i />
        <span>PROFICIENT</span>
        <i />
        <span>EXPERT</span>
        <strong>Depth over decoration.</strong>
      </footer>
    </section>
  );
}
