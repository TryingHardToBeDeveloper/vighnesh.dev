"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featuredProjects } from "@/content/projects";

gsap.registerPlugin(ScrollTrigger);

function ProjectFeature({
  project,
  index,
}: {
  project: (typeof featuredProjects)[number];
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const root = ref.current;
      if (!root) return;
      const visual = root.querySelector<HTMLElement>(".project-visual");
      const watermark = root.querySelector<HTMLElement>(".project-watermark");
      const diagram = root.querySelector<HTMLElement>(".project-diagram");
      const copy = root.querySelector<HTMLElement>(".project-copy");
      if (!visual || !watermark || !diagram || !copy) return;

      gsap.from(ref.current, {
        opacity: 0,
        y: 80,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      });
      gsap.fromTo(
        visual,
        { clipPath: "inset(12% 12% 12% 12%)", scale: 1.12, rotate: index % 2 ? 2 : -2 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          rotate: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "center center",
            scrub: 0.7,
          },
        },
      );
      gsap.fromTo(
        watermark,
        { xPercent: index % 2 ? -28 : 28 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
      gsap.to(diagram, {
        rotate: index % 2 ? 32 : -32,
        yPercent: -25,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
      gsap.fromTo(
        copy,
        { y: 70 },
        {
          y: -25,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [index]);

  const move = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${((event.clientX - rect.left) / rect.width) * 100}%`,
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${((event.clientY - rect.top) / rect.height) * 100}%`,
    );
  };

  return (
    <article
      ref={ref}
      className={`project-feature project-feature-${index % 3}`}
      onPointerMove={move}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="project-visual"
        data-cursor-hover
        aria-label={`Read ${project.title} case study`}
      >
        <div className="project-visual-grid" />
        <span className="project-number">0{index + 1}</span>
        <span className="project-watermark">{project.domain[0]}</span>
        <div className="project-diagram" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        {project.metrics?.[0] && (
          <div className="project-result">
            <small>{project.metrics[0].label}</small>
            <strong>{project.metrics[0].value}</strong>
          </div>
        )}
        <span className="project-open">
          VIEW CASE <b>↗</b>
        </span>
      </Link>

      <div className="project-copy">
        <div className="project-meta">
          <span>{project.year}</span>
          <span>{project.role}</span>
          <span>{project.status}</span>
        </div>
        <h3>
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p>{project.summary}</p>
        <div className="project-footer">
          <div className="project-tags">
            {project.domain.slice(0, 3).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <Link href={`/projects/${project.slug}`} className="project-link">
            Full case study <span>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const media = gsap.matchMedia();
    media.add("(min-width: 901px)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance() + window.innerWidth * 0.65}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="work-editorial work-horizontal">
      <header className="work-heading">
        <div>
          <span>02</span>
          <span>SELECTED WORK</span>
        </div>
        <h2>
          Proof, not
          <br />
          <em>promises.</em>
        </h2>
        <p>
          Systems designed, trained, debugged and shipped. Each project is a record of decisions—not
          just a polished final screen.
        </p>
      </header>
      <div ref={trackRef} className="project-list project-list-horizontal">
        {featuredProjects.slice(0, 3).map((project, index) => (
          <ProjectFeature key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
