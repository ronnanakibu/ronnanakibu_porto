"use client";

import Reveal from "./Reveal";
import { skills } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-24 section-rule">
      <Reveal>
        <div className="ed-grid">
          <div>
            <p className="font-code text-[10px] text-zinc-500 uppercase tracking-[0.2em] md:sticky md:top-32">
              01. Identity
            </p>
          </div>
          <div>
            <h3
              className="font-display text-white mb-9 tracking-tight"
              style={{ fontSize: "clamp(1.6rem, 3vw, 2rem)", fontWeight: 300 }}
            >
              The Person Behind The Screen
            </h3>

            <div className="space-y-5 text-zinc-400 font-light leading-relaxed text-[1.05rem] max-w-[66ch]">
              <p>
                I&apos;m Rony — a Computer Engineering student at Politeknik
                Negeri Medan, currently in my second semester.
              </p>
              <p>
                My background lives at an unusual intersection: system-level
                engineering, visual design, and creative technology. I&apos;ve
                modded Android kernels, built production-ready WhatsApp
                automation platforms, and designed for church events — each
                discipline feeding the others in ways I didn&apos;t expect.
              </p>
              <p>
                My interest in photography taught me to observe details — to
                read the mood of a scene before reaching for a camera. I apply
                that same discipline to code and interfaces: understanding
                context before committing to structure.
              </p>
              <p>
                Today I&apos;m focused on building software that solves real
                problems — functional, readable, and precise.{" "}
                <em className="text-zinc-300 not-italic">
                  Engineering with taste.
                </em>
              </p>
            </div>

            {/* Skill grid */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {skills.map((s) => (
                <div
                  key={s.label}
                  className="p-4 rounded-lg"
                  style={{
                    border: "1px solid rgba(39,39,42,0.9)",
                    background: "rgba(9,9,11,0.5)",
                  }}
                >
                  <p className="font-code text-[9px] text-zinc-500 uppercase tracking-[0.18em] mb-3">
                    {s.label}
                  </p>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">
                    {s.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
