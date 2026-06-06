export const projects = [
  {
    id: "englishquest",
    title: "EnglishQuest",
    subtitle: "Gamified English Learning Platform",
    description: "Full-stack learning app with XP systems, streaks, achievements, and adaptive progression. Built as a second-semester final project.",
    github: "https://github.com/ronnanakibu/englishquest",
    image: "assets/englishquest.png",
    imageAlt: "English Quest Dashboard",
    stack: ["Next.js 15", "Fastify", "Prisma", "MySQL", "Zustand", "Framer Motion", "Vercel"],
    case: [
      {
        label: "01 / Problem",
        body: "A final project that needed to go beyond CRUD. The challenge: design a learning experience that sustains motivation across sessions — without dark-pattern engagement traps.",
      },
      {
        label: "02 / Architecture",
        body: "Quadratic XP scaling, 15 achievements, combo multipliers, hearts, and a dual-lock unit progression model. Frontend on Vercel, Fastify API on Hugging Face Spaces with UptimeRobot keep-alive. Debugged Prisma v7 breaking changes and Railway pipeline failures.",
      },
      {
        label: "03 / Reflection",
        body: "Race conditions in the XP flow and CORS misconfigurations under cross-origin token validation were the hardest bugs. Distributed systems fail at their seams — the boundaries between services.",
      },
    ],
  },
  {
    id: "ronnbot",
    title: "RonnBot v2",
    subtitle: "Modular WhatsApp Automation Platform",
    description: "7-phase modular bot architecture migrated from a 2,600-line monolith. AI, media utilities, hybrid radio engine, and ops dashboard.",
    github: "https://github.com/ronnanakibu/BOTWA2.0",
    image: "assets/ronnbotv2.png",
    imageAlt: "Server infrastructure and code",
    stack: ["Baileys MD", "Node.js", "Express", "Pterodactyl", "Next.js", "yt-dlp"],
    case: [
      {
        label: "01 / Problem",
        body: "A single 2,600-line file — fast to write, impossible to maintain. Any new feature required touching fragile shared state. The system also used Puppeteer, which was blocked in headless Linux containers.",
      },
      {
        label: "02 / Architecture",
        body: "Migrated to Baileys MD and rebuilt as a plugin-based system across 7 phases: dual-engine AI, media utilities (OCR, stickers, TikTok/IG downloader), hybrid radio engine with pre-buffer streaming. Phase 9 adds a Next.js ops dashboard via Express.",
      },
      {
        label: "03 / Reflection",
        body: "Migrating a live system with active users forces you to think about backward compatibility. The radio engine's pre-buffer approach was the key insight: solve jitter at the source, not with retries downstream.",
      },
    ],
  },
  {
    id: "whatsapp-sheets",
    title: "WhatsApp → Google Sheets",
    subtitle: "Serverless Data Collection Pipeline",
    description: "Standalone bridge between WhatsApp conversations and Google Sheets via webhook, running as an isolated Pterodactyl container.",
    github: null,
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Data pipeline visualization",
    stack: ["Baileys", "Node.js", "Google Apps Script", "Webhooks", "Pterodactyl"],
    case: [
      {
        label: "01 / Problem",
        body: "Structured responses from WhatsApp conversations needed to flow into Google Sheets automatically — without requiring users to change existing behavior.",
      },
      {
        label: "02 / Execution",
        body: "Standalone Baileys instance (separate container from RonnBot) that parses incoming messages and POSTs structured data to a Google Apps Script webhook. Zero dependency on the official Google API — just HTTPS.",
      },
      {
        label: "03 / Reflection",
        body: "Running two bots on separate containers meant one crash couldn't take down the other. A constraint that taught me the value of fault isolation early, before it became critical.",
      },
    ],
  },
];

export const labNotes = [
  {
    date: "Jun 2026",
    tag: "Distributed Systems",
    body: "Spent a week debugging race conditions in EnglishQuest's XP update flow. Two concurrent requests could both read stale XP and write conflicting values. The fix was an optimistic lock — simple once the problem was clearly understood. Understanding the problem is most of the work.",
  },
  {
    date: "May 2026",
    tag: "Android Kernel",
    body: "Diagnosed a fast-charging regression on my Redmi 9T after a kernel swap. Traced it to a hardcoded `qc_opti_disable = 7` flag — the charging path was simply disabled. Unfixable without recompiling. Knowing when a problem requires changing constraints, not workarounds, is its own skill.",
  },
  {
    date: "Apr 2026",
    tag: "Design Systems",
    body: "Analyzed Linear, Vercel, and Raycast's design languages. Beautiful interfaces aren't magic — they're mathematical spacing scales, restrained type hierarchies, and disciplined CSS. Restraint is harder to execute than complexity.",
  },
  {
    date: "Mar 2026",
    tag: "Refactoring",
    body: "Migrated RonnBot from 2,600 lines of monolith to a modular plugin architecture. The hardest part wasn't writing the new code — it was resisting the urge to add features while refactoring. Discipline over velocity.",
  },
];

export const philosophyLines = [
  "Code is a communication tool.",
  "Interfaces must respect user attention.",
  "Aesthetics emerge from system clarity.",
  "Always optimize for understanding.",
];

export const skills = [
  { label: "Systems", items: "Linux · Android Kernel · KernelSU · Pterodactyl · Nginx" },
  { label: "Software", items: "Node.js · Next.js · Fastify · Prisma · WhatsApp Baileys" },
  { label: "Creative", items: "Design Systems · Photography · Framer Motion · Visual Storytelling" },
];
