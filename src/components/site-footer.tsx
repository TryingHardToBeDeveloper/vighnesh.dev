"use client";

import { profile } from "@/content/profile";

const links = [
  { hash: "index", label: "Top" },
  { hash: "about", label: "About" },
  { hash: "work", label: "Work" },
  { hash: "experience", label: "Experience" },
];

export function SiteFooter() {
  return (
    <footer className="footer-editorial">
      <div className="footer-name">
        VIGHNESH
        <br />
        <span>DEVARUKHKAR</span>
      </div>
      <div className="footer-columns">
        <div>
          <small>NAVIGATION</small>
          {links.map((link) => (
            <button
              key={link.hash}
              onClick={() =>
                document.getElementById(link.hash)?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {link.label}
            </button>
          ))}
        </div>
        <div>
          <small>ELSEWHERE</small>
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer noopener"
            >
              {social.label} ↗
            </a>
          ))}
        </div>
        <div>
          <small>LOCAL TIME</small>
          <span>Mumbai / IST</span>
          <span>Open globally</span>
        </div>
      </div>
      <div className="footer-base">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>DESIGNED + ENGINEERED WITH INTENT</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  );
}
