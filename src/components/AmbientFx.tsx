"use client";

import { useEffect, useRef } from "react";

export default function AmbientFx() {
  const glowRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    posRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    targetRef.current = { ...posRef.current };

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const tick = () => {
      const speed = 0.1;
      posRef.current.x += (targetRef.current.x - posRef.current.x) * speed;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * speed;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Film grain */}
      <div className="noise-layer" aria-hidden="true" />
      {/* Cursor ambient glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,165,36,0.045) 0%, rgba(245,165,36,0.01) 40%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 1,
          willChange: "transform",
        }}
      />
    </>
  );
}
