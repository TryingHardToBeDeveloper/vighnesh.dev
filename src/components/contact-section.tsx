"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/content/profile";
import { Magnetic } from "./magnetic";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-contact-reveal]", {
        yPercent: 105,
        duration: 1,
        stagger: 0.09,
        ease: "power4.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="contact-editorial">
      <div className="contact-top">
        <span>06 / CONTACT</span>
        <span>{profile.location}</span>
        <span className="contact-available">
          <i /> AVAILABLE FOR WORK
        </span>
      </div>
      <div className="contact-heading">
        <h2>
          <span>
            <span data-contact-reveal>Have a difficult</span>
          </span>
          <span>
            <span data-contact-reveal>
              problem? <em>Good.</em>
            </span>
          </span>
        </h2>
      </div>
      <div className="contact-bottom">
        <p>{profile.availability} Tell me what you&apos;re trying to make, fix, or understand.</p>
        <Magnetic strength={0.2}>
          <a href={`mailto:${profile.email}`} data-cursor-hover className="contact-cta">
            <span>START A CONVERSATION</span>
            <b>↗</b>
          </a>
        </Magnetic>
      </div>
      <a href={`mailto:${profile.email}`} className="contact-email">
        {profile.email}
      </a>
    </section>
  );
}
