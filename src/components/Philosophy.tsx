"use client";

import { useEffect, useRef } from "react";
import { philosophyLines } from "@/lib/data";

export default function Philosophy() {
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    function update() {
      const vh = window.innerHeight;
      lineRefs.current.forEach((el) => {
        if (!el) return;
        const { top, bottom } = el.getBoundingClientRect();
        const lit = top < vh * 0.65 && bottom > vh * 0.35;
        if (lit) {
          el.classList.add("lit");
        } else {
          el.classList.remove("lit");
        }
      });
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <section
      className="py-40 section-rule overflow-hidden relative"
      aria-label="Design philosophy"
    >
      {/* Subtle bg image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "grayscale(100%)",
          opacity: 0.055,
          mixBlendMode: "overlay",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        <p className="font-code text-[10px] text-zinc-500 uppercase tracking-[0.2em] mb-20">
          05. Thinking
        </p>
        <div className="space-y-14">
          {philosophyLines.map((line, i) => (
            <p
              key={i}
              ref={(el) => { lineRefs.current[i] = el; }}
              className="phil-line font-display font-medium tracking-tighter"
              style={{ fontSize: "clamp(1.8rem, 4.5vw, 3.4rem)" }}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
