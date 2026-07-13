"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Desktop-only signature cursor: a small label ("VIEW" / "DRAG" / "PLAY")
 * that follows the pointer over elements tagged with `data-cursor`. Disabled
 * entirely on touch devices and when the visitor prefers reduced motion —
 * it never intercepts clicks or keyboard focus (purely decorative).
 */
export function SignatureCursor() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [label, setLabel] = useState<string | null>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    function onMove(e: MouseEvent) {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      setLabel(target ? target.getAttribute("data-cursor") : null);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] will-change-transform"
    >
      <span
        className="bg-bone text-ink flex items-center justify-center rounded-full text-[0.6rem] font-medium tracking-widest uppercase transition-[width,height,opacity] duration-200"
        style={{
          width: label ? 60 : 0,
          height: label ? 60 : 0,
          opacity: label ? 1 : 0,
        }}
      >
        {label}
      </span>
    </div>
  );
}
