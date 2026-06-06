"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-32 pb-24 min-h-[90svh] flex flex-col justify-center"
    >
      <motion.div variants={container} initial="hidden" animate="show">
        {/* Eyebrow */}
        <motion.p
          variants={item}
          className="font-mono text-[10px] text-zinc-500 mb-8 uppercase tracking-[0.22em] flex items-center gap-3"
        >
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: "rgb(245 165 36)" }}
            aria-hidden="true"
          />
          Rony Imanuel Sihombing &nbsp;·&nbsp; Future Product Engineer
        </motion.p>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="text-white mb-12 text-balance"
          style={{
            fontSize: "clamp(2.5rem, 7.5vw, 5.8rem)",
            fontWeight: 500,
            letterSpacing: "-0.03em",
            lineHeight: 1.06,
          }}
        >
          Documenting a journey
          <br className="hidden md:block" />
          toward thoughtful
          <br className="hidden md:block" />
          <span style={{ color: "#3f3f46" }}>software engineering.</span>
        </motion.h1>

        {/* Mission */}
        <motion.div
          variants={item}
          className="mb-20 max-w-2xl"
          style={{
            borderLeft: "2px solid rgba(245, 165, 36, 0.4)",
            paddingLeft: "1.5rem",
          }}
        >
          <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-[0.2em] mb-3">
            Current Mission
          </p>
          <p className="text-lg md:text-xl text-zinc-300 font-light leading-relaxed">
            Learning how to build software that remains useful, understandable,
            and maintainable as complexity grows.
          </p>
        </motion.div>

        {/* Metrics */}
        <motion.div
          variants={item}
          className="grid grid-cols-2 md:grid-cols-4 rounded-xl overflow-hidden"
          style={{
            border: "1px solid rgba(39,39,42,0.9)",
            background: "rgba(9,9,11,0.5)",
          }}
        >
          {[
            { label: "Base", value: "Pematangsiantar, ID" },
            { label: "Modules Shipped", value: "7 bot phases & counting" },
            { label: "Currently Exploring", value: "System design & Next.js" },
            { label: "Status", value: null },
          ].map((m, i) => (
            <div
              key={m.label}
              className="p-5 md:p-6"
              style={{
                borderRight: i < 3 ? "1px solid rgba(39,39,42,0.9)" : undefined,
                borderBottom: i < 2 ? "1px solid rgba(39,39,42,0.9)" : undefined,
              }}
            >
              <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-[0.18em] mb-2">
                {m.label}
              </p>
              {m.value ? (
                <p className="text-sm font-medium text-zinc-200">{m.value}</p>
              ) : (
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span
                      className="ping absolute inline-flex h-full w-full rounded-full opacity-75"
                      style={{ background: "#34d399" }}
                    />
                    <span
                      className="relative inline-flex h-2 w-2 rounded-full"
                      style={{ background: "#10b981" }}
                    />
                  </span>
                  <p className="text-sm font-medium text-zinc-200">Building Foundations</p>
                </div>
              )}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
