"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Full-screen website open animation showcasing the VASTUX architectural brand.
 * Lives in the root layout so it plays once on initial page load / refresh
 * without re-triggering on client-side route transitions.
 */
export function StartupSplash() {
  const [phase, setPhase] = useState<"enter" | "exit" | "done">("enter");

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setPhase("done");
      return;
    }

    const exitTimer = window.setTimeout(() => setPhase("exit"), 1550);
    const doneTimer = window.setTimeout(() => setPhase("done"), 2150);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        setPhase("exit");
        window.setTimeout(() => setPhase("done"), 320);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`vx-splash${phase === "exit" ? " vx-splash-exit" : ""}`}
      role="presentation"
      aria-hidden={phase === "exit"}
      onClick={() => {
        setPhase("exit");
        window.setTimeout(() => setPhase("done"), 350);
      }}
    >
      <div className="vx-splash-grid" aria-hidden="true" />
      <div className="vx-splash-glow" aria-hidden="true" />

      <svg
        className="vx-splash-lines"
        viewBox="0 0 800 420"
        fill="none"
        aria-hidden="true"
      >
        <rect x="70" y="55" width="660" height="310" rx="22" className="vx-draw-rect" />
        <line x1="20" y1="210" x2="780" y2="210" className="vx-draw-axis" />
        <line x1="400" y1="15" x2="400" y2="405" className="vx-draw-axis" />
        <path d="M90 75 L125 75 M90 75 L90 110" className="vx-draw-corner" />
        <path d="M710 75 L675 75 M710 75 L710 110" className="vx-draw-corner" />
        <path d="M90 345 L125 345 M90 345 L90 310" className="vx-draw-corner" />
        <path d="M710 345 L675 345 M710 345 L710 310" className="vx-draw-corner" />
      </svg>

      <div className="vx-splash-center">
        <div className="vx-splash-card">
          <div className="vx-splash-sheen" aria-hidden="true" />
          <Image
            src="/vastux-logo.png"
            alt="VASTUX"
            width={1024}
            height={341}
            className="vx-splash-logo"
            priority
          />
        </div>

        <div className="vx-splash-meta">
          <span className="vx-splash-tag">ARCHITECTURAL DESIGN &amp; 3D STUDIO</span>
          <div className="vx-splash-track" aria-hidden="true">
            <span className="vx-splash-bar" />
          </div>
        </div>
      </div>
    </div>
  );
}
