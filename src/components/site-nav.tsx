"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { hash: "about", label: "About" },
  { hash: "stack", label: "Capabilities" },
  { hash: "work", label: "Work" },
  { hash: "experience", label: "Experience" },
  { hash: "contact", label: "Contact" },
];

export function SiteNav() {
  const [active, setActive] = useState("index");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastScroll = useRef(0);
  const desktopLinks = links.filter((link) => link.hash !== "stack");

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 40);
      setHidden(current > 160 && current > lastScroll.current + 3);
      if (current < lastScroll.current - 3) setHidden(false);
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? current / available : 0);
      lastScroll.current = current;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = ["index", ...links.map((link) => link.hash)]
      .map((id) => document.getElementById(id))
      .filter((item): item is HTMLElement => Boolean(item));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -45%", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const go = (hash: string) => {
    setOpen(false);
    document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""} ${open ? "menu-open" : ""}`}
    >
      <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} />
      <div aria-hidden="true" />

      <nav className="nav-desktop" aria-label="Primary">
        {desktopLinks.map((link) => (
          <button
            key={link.hash}
            onClick={() => go(link.hash)}
            className={active === link.hash ? "is-active" : ""}
            data-cursor-hover
          >
            {link.label}
          </button>
        ))}
      </nav>

      <button
        className="nav-toggle"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <span>{open ? "CLOSE" : "MENU"}</span>
        <i />
        <i />
      </button>

      <div id="mobile-menu" className="nav-overlay" aria-hidden={!open} inert={!open || undefined}>
        <nav aria-label="Mobile primary">
          {links.map((link) => (
            <button key={link.hash} onClick={() => go(link.hash)}>
              <span>{link.label}</span>
              <b>↗</b>
            </button>
          ))}
        </nav>
        <footer>
          <span>MUMBAI / INDIA</span>
          <span>AVAILABLE FOR WORK</span>
        </footer>
      </div>
    </header>
  );
}
