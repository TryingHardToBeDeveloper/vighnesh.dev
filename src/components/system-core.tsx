"use client";

import { useEffect, useRef, useState } from "react";

const STAGES = [
  { id: "about", label: "IDENTITY", index: 1 },
  { id: "stack", label: "CAPABILITY", index: 2 },
  { id: "work", label: "PROOF", index: 3 },
  { id: "experience", label: "PRODUCTION", index: 4 },
  { id: "contact", label: "SIGNAL", index: 5 },
] as const;

type PermissionEvent = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

export function SystemCore() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [canEnableMotion, setCanEnableMotion] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanEnableMotion(coarse && !reduced && "DeviceOrientationEvent" in window);

    const sections = STAGES.map((item) => document.getElementById(item.id)).filter(
      (item): item is HTMLElement => Boolean(item),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const next = STAGES.find((item) => item.id === visible.target.id);
        if (next) setStage(next.index);
      },
      { rootMargin: "-25% 0px -25%", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));

    let raf = 0;
    const update = () => {
      raf = 0;
      const active = STAGES.find((item) => item.index === stage);
      const section = active ? document.getElementById(active.id) : null;
      if (!section || !rootRef.current) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)));
      rootRef.current.style.setProperty("--core-progress", progress.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current || coarse) return;
      rootRef.current.style.setProperty(
        "--core-rx",
        `${(event.clientY / innerHeight - 0.5) * -18}deg`,
      );
      rootRef.current.style.setProperty(
        "--core-ry",
        `${(event.clientX / innerWidth - 0.5) * 24}deg`,
      );
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    const onTouch = (event: TouchEvent) => {
      if (!rootRef.current || !coarse || motionEnabled || !event.touches[0]) return;
      const touch = event.touches[0];
      rootRef.current.style.setProperty(
        "--core-rx",
        `${(touch.clientY / innerHeight - 0.5) * -14}deg`,
      );
      rootRef.current.style.setProperty(
        "--core-ry",
        `${(touch.clientX / innerWidth - 0.5) * 18}deg`,
      );
    };
    window.addEventListener("touchmove", onTouch, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stage, motionEnabled]);

  useEffect(() => {
    if (!motionEnabled) return;
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (!rootRef.current) return;
      const beta = Math.max(-20, Math.min(20, event.beta ?? 0));
      const gamma = Math.max(-20, Math.min(20, event.gamma ?? 0));
      rootRef.current.style.setProperty("--core-rx", `${beta * -0.35}deg`);
      rootRef.current.style.setProperty("--core-ry", `${gamma * 0.45}deg`);
    };
    window.addEventListener("deviceorientation", onOrientation, true);
    return () => window.removeEventListener("deviceorientation", onOrientation, true);
  }, [motionEnabled]);

  const enableMotion = async () => {
    const Orientation = DeviceOrientationEvent as PermissionEvent;
    const permission = Orientation.requestPermission
      ? await Orientation.requestPermission()
      : "granted";
    if (permission === "granted") {
      setMotionEnabled(true);
      setCanEnableMotion(false);
    }
  };

  const current = STAGES.find((item) => item.index === stage);

  return (
    <>
      <div ref={rootRef} className="system-core" data-stage={stage} aria-hidden="true">
        <div className="system-core-label">
          <span>SYS—0{stage}</span>
          <strong>{current?.label ?? "DORMANT"}</strong>
        </div>
        <div className="system-core-scene">
          <div className="system-core-orbit orbit-a">
            <i />
            <i />
            <i />
          </div>
          <div className="system-core-orbit orbit-b">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="system-core-shell">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <b>VD</b>
          </div>
          <div className="system-core-scan" />
        </div>
      </div>
      {canEnableMotion && stage > 0 && (
        <button className="system-core-motion" onClick={enableMotion}>
          ENABLE GYRO
        </button>
      )}
    </>
  );
}
