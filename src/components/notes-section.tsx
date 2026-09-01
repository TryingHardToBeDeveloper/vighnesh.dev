"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certifications } from "@/content/certifications";
import { posts } from "@/content/blog";

gsap.registerPlugin(ScrollTrigger);

export function NotesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-notes-reveal]", {
        y: 60,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="notes" className="notes-editorial">
      <header className="notes-header">
        <div data-notes-reveal>
          <span>05</span>
          <span>NOTES + LEARNING</span>
        </div>
        <h2 data-notes-reveal>
          Always
          <br />
          <em>in beta.</em>
        </h2>
        <p data-notes-reveal>
          Credentials are checkpoints, not finish lines. The useful part is what survives contact
          with a real problem.
        </p>
      </header>

      <div className="notes-layout">
        <div className="notes-archive">
          <div className="notes-archive-head">
            <span>CREDENTIAL ARCHIVE</span>
            <span>{certifications.length.toString().padStart(2, "0")} ENTRIES</span>
          </div>
          {certifications.map((cert, index) => (
            <article data-notes-reveal className="credential-row" key={cert.id}>
              <span className="credential-number">0{index + 1}</span>
              <div>
                <h3>{cert.name}</h3>
                <p>{cert.description}</p>
              </div>
              <div className="credential-meta">
                <span>{cert.issuer}</span>
                {cert.hours && <span>{cert.hours} HOURS</span>}
              </div>
            </article>
          ))}
        </div>

        <aside data-notes-reveal className="notes-journal">
          <div className="notes-journal-top">
            <span>FIELD NOTES</span>
            <span>VD / LOG</span>
          </div>
          {posts.length ? (
            posts.slice(0, 2).map((post, index) => (
              <Link href={`/blog/${post.slug}`} key={post.slug} className="notes-post">
                <small>
                  0{index + 1} / {post.readingTime}
                </small>
                <strong>{post.title}</strong>
                <span>Read note ↗</span>
              </Link>
            ))
          ) : (
            <div className="notes-empty">
              <span className="notes-empty-mark">✦</span>
              <small>WRITING QUEUE / ACTIVE</small>
              <strong>The first field note is being written.</strong>
              <p>
                Production LLM context, agent training, and the engineering decisions that rarely
                fit inside a project card.
              </p>
              <span className="notes-blink">
                COMING SOON <i />
              </span>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
