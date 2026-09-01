import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollTriggerConfig {
  trigger?: string | HTMLElement;
  start?: string;
  end?: string;
  markers?: boolean;
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
}

export function useScrollTrigger(config: ScrollTriggerConfig) {
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: config.trigger,
      start: config.start ?? "top center",
      end: config.end ?? "bottom center",
      markers: config.markers ?? false,
      onEnter: config.onEnter,
      onLeave: config.onLeave,
      onEnterBack: config.onEnterBack,
      onLeaveBack: config.onLeaveBack,
    });

    return () => {
      trigger.kill();
    };
  }, [config]);
}

interface ScrollAnimConfig {
  target: string | HTMLElement;
  fromVars: gsap.TweenVars;
  toVars: gsap.TweenVars;
  trigger?: string;
  start?: string;
  end?: string;
  scrub?: number | boolean;
  markers?: boolean;
}

export function useScrollAnim(config: ScrollAnimConfig) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll(
      typeof config.target === "string" ? config.target : "",
    );

    if (elements.length === 0 && typeof config.target === "string") return;

    elements.forEach((el) => {
      gsap.fromTo(el as HTMLElement, config.fromVars, {
        ...config.toVars,
        scrollTrigger: {
          trigger: config.trigger ?? el,
          start: config.start ?? "top 80%",
          end: config.end ?? "top 20%",
          scrub: config.scrub ?? false,
          markers: config.markers ?? false,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [config]);

  return containerRef;
}
