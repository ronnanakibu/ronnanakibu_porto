"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const phases = [
  {
    period: "2026 / Present",
    title: "Building Foundations",
    body: "Shipping real projects in Node.js, Next.js, and Fastify. Learning system architecture through building — a modular WhatsApp bot, a gamified learning app, and deployment pipelines all emerged from this phase.",
    active: true,
  },
  {
    period: "2027 / Next Phase",
    title: "Scaling Complexity",
    body: "Transitioning into distributed systems, robust API design, and production-grade infrastructure. Moving from isolated experiments to platforms serving real users reliably.",
    active: false,
  },
  {
    period: "Future / The Goal",
    title: "Product Engineering",
    body: "Building software products that bridge rigorous technical architecture with fluid, human-centered interfaces. Engineering with taste — and intention.",
    active: false,
  },
];

export default function Trajectory() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section id="trajectory" ref={ref} className="py-24 section-rule">
      <div className="ed-grid">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-code text-[10px] text-zinc-500 uppercase tracking-[0.2em] md:sticky md:top-32">
            02. Trajectory
          </p>
        </motion.div>

        <div>
          <motion.h3
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" as const }}
            className="font-display text-white mb-14 tracking-tight"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2rem)", fontWeight: 300 }}
          >
            Direction Over Speed
          </motion.h3>

          <ol
            className="relative ml-3 md:ml-0"
            style={{ borderLeft: "1px solid rgba(39,39,42,0.9)" }}
          >
            {phases.map((p, i) => (
              <motion.li
                key={p.title}
                initial={{ opacity: 0, x: -12 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: "easeOut" as const }}
                className="relative pl-9 pb-12 last:pb-0 group"
              >
                {/* dot */}
                <motion.span
                  className="absolute rounded-full"
                  style={{
                    left: -7,
                    top: 6,
                    width: 13,
                    height: 13,
                    background: p.active ? "rgb(245 165 36)" : "#27272a",
                    boxShadow: p.active
                      ? "0 0 0 4px rgb(9 9 11), 0 0 12px rgba(245,165,36,0.4)"
                      : "0 0 0 4px rgb(9 9 11)",
                    transition: "background 0.3s, box-shadow 0.3s",
                  }}
                  aria-hidden="true"
                />

                <p
                  className="font-code text-xs mb-2"
                  style={{ color: p.active ? "rgb(245 165 36)" : "#52525b" }}
                >
                  {p.period}
                </p>
                <h4 className="text-xl font-medium text-zinc-200 mb-3">
                  {p.title}
                </h4>
                <p className="text-zinc-400 font-light leading-relaxed max-w-2xl">
                  {p.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
