"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#trajectory", label: "Trajectory" },
  { href: "#projects", label: "Projects" },
  { href: "#notes", label: "Notes" },
  { href: "#connect", label: "Connect" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [visible, setVisible] = useState(true);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y < lastY || y < 80);
      setLastY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [lastY]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" as const }}
          className="fixed top-5 left-1/2 -translate-x-1/2 z-50"
          aria-label="Primary navigation"
        >
          <div
            style={{
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              background: "rgba(18,18,20,0.75)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
            className="flex items-center gap-1 px-2 py-2 rounded-full shadow-2xl"
          >
            {links.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-200"
                style={{ color: active === href ? "white" : "#71717a" }}
              >
                {active === href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/8"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </a>
            ))}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
