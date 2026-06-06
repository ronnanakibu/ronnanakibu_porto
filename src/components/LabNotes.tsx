"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { labNotes } from "@/lib/data";

export default function LabNotes() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section id="notes" ref={ref} className="py-24 section-rule">
      <div className="ed-grid">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-code text-[10px] text-zinc-500 uppercase tracking-[0.2em] md:sticky md:top-32">
            04. Lab Notes
          </p>
        </motion.div>

        <div>
          <motion.h3
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" as const }}
            className="font-display text-white mb-12 tracking-tight"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2rem)", fontWeight: 300 }}
          >
            Engineering Journal
          </motion.h3>

          <ol
            className="relative ml-3 md:ml-0"
            style={{ borderLeft: "1px solid rgba(39,39,42,0.9)" }}
          >
            {labNotes.map((note, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.2 + i * 0.1,
                  ease: "easeOut" as const,
                }}
                className="relative ml-7 mb-10 last:mb-0 group"
              >
                {/* dot */}
                <span
                  className="absolute rounded-full"
                  style={{
                    left: -34,
                    top: 6,
                    width: 8,
                    height: 8,
                    background: "#3f3f46",
                    transition: "background 0.3s",
                  }}
                  aria-hidden="true"
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgb(245 165 36)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "#3f3f46";
                  }}
                />

                <p className="font-code text-[9px] text-zinc-500 uppercase tracking-[0.16em] mb-2">
                  {note.date} // {note.tag}
                </p>
                <p className="text-zinc-300 font-light leading-relaxed text-[1.02rem]">
                  {note.body.split("`").map((part, j) =>
                    j % 2 === 1 ? (
                      <code
                        key={j}
                        className="font-code text-xs text-zinc-400 px-1.5 py-0.5 rounded"
                        style={{ background: "rgba(39,39,42,0.8)" }}
                      >
                        {part}
                      </code>
                    ) : (
                      part
                    )
                  )}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
