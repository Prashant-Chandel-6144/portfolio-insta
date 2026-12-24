"use client";

import { useEffect, useRef } from "react";

// Page-wide grid. The lines near a mouse pointer glow orange.
export function EmberGrid() {
  const lit = useRef(null);

  useEffect(() => {
    const layer = lit.current;
    const move = (event) => {
      if (event.pointerType !== "mouse") return;
      layer.style.setProperty("--x", `${event.clientX}px`);
      layer.style.setProperty("--y", `${event.clientY}px`);
      layer.style.opacity = "1";
    };
    const leave = () => {
      layer.style.opacity = "0";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20">
      <div className="grid-lines" />
      <div ref={lit} className="grid-lit" />
    </div>
  );
}
