"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";

type FlipType = "full-forward" | "full-backward" | "soft" | "quick";

interface PageFlipProps {
  side: "left" | "right";
  flipKey: number;
  flipType: FlipType;
  children: ReactNode;
}

const DURATIONS: Record<FlipType, number> = {
  "full-forward": 900,
  "full-backward": 900,
  "soft": 600,
  "quick": 400,
};

export function PageFlip({ side, flipKey, flipType, children }: PageFlipProps) {
  const [phase, setPhase] = useState<"idle" | "lift" | "out" | "swap" | "in" | "settle">("idle");
  const prevKeyRef = useRef(flipKey);
  const rafRef = useRef<number>();
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  };

  useEffect(() => {
    if (flipKey !== prevKeyRef.current) {
      prevKeyRef.current = flipKey;
      clearTimers();

      const half = DURATIONS[flipType] / 2;

      // Frame 1: set "lift" (transform: 0deg, with transition property ready)
      setPhase("lift");

      // Frame 2 (next rAF): apply target rotation → triggers CSS transition
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          setPhase("out");

          // At half time: page is edge-on at ~90deg, swap content
          timersRef.current.push(setTimeout(() => {
            setPhase("in");

            // Next rAF: start flipping back to 0
            rafRef.current = requestAnimationFrame(() => {
              rafRef.current = requestAnimationFrame(() => {
                setPhase("settle");

                timersRef.current.push(setTimeout(() => {
                  setPhase("idle");
                }, half));
              });
            });
          }, half));
        });
      });
    }
  }, [flipKey, flipType]);

  useEffect(() => clearTimers, []);

  if (phase === "idle") {
    return <div className="relative w-full h-full overflow-hidden">{children}</div>;
  }

  const half = DURATIONS[flipType] / 2;
  const isRight = side === "right";
  const origin = isRight ? "left center" : "right center";
  const targetDeg = isRight ? -90 : 90;

  // Phase states:
  // lift:   transform 0deg, no transition (initial paint)
  // out:    transform →90deg, with transition (page flips away)
  // in:     transform 90deg, no transition (instant swap, back face now showing new content)
  // settle: transform →0deg, with transition (page settles back)

  let rotation = 0;
  let transition = "none";
  let showBack = false;

  switch (phase) {
    case "lift":
      rotation = 0;
      transition = "none";
      break;
    case "out":
      rotation = targetDeg;
      transition = `transform ${half}ms cubic-bezier(0.32, 0, 0.67, 0)`;
      break;
    case "in":
      rotation = targetDeg;
      transition = "none";
      showBack = true;
      break;
    case "settle":
      rotation = 0;
      transition = `transform ${half}ms cubic-bezier(0.33, 1, 0.68, 1)`;
      showBack = true;
      break;
  }

  // Shadow intensity peaks at 90deg (out phase)
  const shadowOpacity = phase === "out" || phase === "in" ? 0.15 : 0.05;

  return (
    <div className="relative w-full h-full" style={{ perspective: "1200px" }}>
      {/* Page underneath — always the new content */}
      <div className="absolute inset-0 overflow-hidden">
        {children}
      </div>

      {/* Moving shadow on the stationary page */}
      <div
        className="absolute inset-0 pointer-events-none z-20 transition-opacity"
        style={{
          background: isRight
            ? "linear-gradient(to left, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.05) 15%, transparent 50%)"
            : "linear-gradient(to right, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.05) 15%, transparent 50%)",
          opacity: shadowOpacity,
          transitionDuration: `${half}ms`,
        }}
      />

      {/* The flipping page */}
      <div
        className="absolute inset-0 z-10"
        style={{
          transformOrigin: origin,
          transformStyle: "preserve-3d",
          transform: `rotateY(${rotation}deg)`,
          transition,
        }}
      >
        {/* Front face */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            background: isRight
              ? "linear-gradient(to left, var(--paper-main) 90%, #F0ECE7 100%)"
              : "linear-gradient(to right, var(--paper-main) 90%, #F0ECE7 100%)",
          }}
        >
          {/* During out phase: show old content (which is actually still children since state hasn't changed visually) */}
          {!showBack && children}
          {showBack && children}
        </div>

        {/* Back face — paper texture visible when page is flipped past 90deg */}
        <div
          className="absolute inset-0"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: isRight
              ? "linear-gradient(to right, #ddd8d2 0%, #e8e4de 2%, #f2efea 8%, var(--paper-main) 25%)"
              : "linear-gradient(to left, #ddd8d2 0%, #e8e4de 2%, #f2efea 8%, var(--paper-main) 25%)",
          }}
        />
      </div>
    </div>
  );
}
