"use client";

import Reveal from "./Reveal";

const profiles = [
  { label: "GitHub", display: "github.com/ronnanakibu", href: "https://github.com/ronnanakibu" },
  { label: "Instagram", display: "@ronnlbtrn_", href: "https://instagram.com/ronnlbtrn_" },
];

export default function Connect() {
  return (
    <section id="connect" className="py-24 section-rule">
      <Reveal>
        <div className="ed-grid">
          <div>
            <p className="font-code text-[10px] text-zinc-500 uppercase tracking-[0.2em] md:sticky md:top-32">
              06. Connect
            </p>
          </div>
          <div>
            <h2
              className="font-display text-white mb-14 tracking-tighter text-balance"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)", fontWeight: 500, lineHeight: 1.1 }}
            >
              Always open to discussing
              <br />
              engineering challenges, system design,
              <br />
              <span style={{ color: "#3f3f46" }}>and thoughtful software.</span>
            </h2>

            <div
              className="flex flex-col md:flex-row gap-12 md:gap-24 pt-8"
              style={{ borderTop: "1px solid rgba(39,39,42,0.8)" }}
            >
              {profiles.map((p) => (
                <div key={p.label} className="flex flex-col gap-3">
                  <span className="font-code text-[9px] text-zinc-500 uppercase tracking-[0.2em]">
                    {p.label}
                  </span>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ul-link text-sm"
                  >
                    {p.display}
                  </a>
                </div>
              ))}
              <div className="flex flex-col gap-3">
                <span className="font-code text-[9px] text-zinc-500 uppercase tracking-[0.2em]">
                  Location
                </span>
                <p className="text-zinc-300 text-sm font-light">
                  Pematangsiantar, North Sumatra, ID
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
