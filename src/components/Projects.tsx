"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/lib/data";

const GithubSVG = ({ size = 11 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.83-.26.83-.57v-2.18c-3.34.72-4.04-1.6-4.04-1.6-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.48 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.9 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z" />
  </svg>
);

function CaseCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.08, ease: "easeOut" as const }}
      className="case-card rounded-2xl overflow-hidden"
      style={{ background: "rgba(9,9,11,0.6)" }}
    >
      {/* Image */}
      <div className="relative w-full overflow-hidden" style={{ height: "clamp(160px, 28vw, 340px)" }}>
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-full object-cover"
          style={{
            filter: "grayscale(100%) brightness(0.65) contrast(1.05)",
            mixBlendMode: "luminosity",
            transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1), filter 0.5s ease",
          }}
          loading="lazy"
          onMouseEnter={(e) => {
            const img = e.currentTarget as HTMLImageElement;
            img.style.transform = "scale(1.04)";
            img.style.filter = "grayscale(20%) brightness(0.75)";
          }}
          onMouseLeave={(e) => {
            const img = e.currentTarget as HTMLImageElement;
            img.style.transform = "scale(1)";
            img.style.filter = "grayscale(100%) brightness(0.65) contrast(1.05)";
          }}
        />
        {/* gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgb(9,9,11) 0%, rgba(9,9,11,0.3) 55%, transparent 100%)" }}
          aria-hidden="true"
        />
        {/* GitHub badge */}
        {project.github && (
          <div className="absolute bottom-5 left-6">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-code text-[9px] uppercase tracking-[0.18em] text-zinc-400 hover:text-amber-300 transition-colors flex items-center gap-2"
            >
              <GithubSVG size={10} />
              {project.github.replace("https://github.com/", "")}
            </a>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 md:p-10">
        <div
          className="flex flex-col md:flex-row md:items-start justify-between gap-5 mb-10 pb-8"
          style={{ borderBottom: "1px solid rgba(39,39,42,0.8)" }}
        >
          <div className="flex-1 min-w-0">
            <h4
              className="font-display text-white tracking-tight mb-2"
              style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)", fontWeight: 500 }}
            >
              {project.title}
            </h4>
            <p className="text-zinc-400 font-light text-sm leading-relaxed">{project.description}</p>
          </div>
          <div className="flex flex-wrap gap-2 flex-shrink-0 md:max-w-xs">
            {project.stack.map((t) => (
              <span key={t} className="stack-tag">{t}</span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {project.case.map((c) => (
            <div key={c.label}>
              <p className="font-code text-[9px] uppercase tracking-[0.18em] text-zinc-500 mb-3">
                {c.label}
              </p>
              <p className="text-zinc-300 font-light leading-relaxed text-sm">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px 0px" });

  return (
    <section id="projects" className="py-24 section-rule">
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 24 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" as const }}
        className="ed-grid mb-16"
      >
        <div>
          <p className="font-code text-[10px] text-zinc-500 uppercase tracking-[0.2em] md:sticky md:top-32">
            03. Projects
          </p>
        </div>
        <div>
          <h3
            className="font-display text-white mb-3 tracking-tight"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2rem)", fontWeight: 300 }}
          >
            Proof of Iteration
          </h3>
          <p className="text-zinc-500 font-light">
            Documenting the process, not just the final repository.
          </p>
        </div>
      </motion.div>

      <div className="space-y-12">
        {projects.map((p, i) => (
          <CaseCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
