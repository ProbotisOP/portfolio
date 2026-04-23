"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TICKER = [
  "Backend Engineer", "·", "DevOps Architect", "·",
  "Security Researcher", "·", "Published Author", "·",
  "Adobe AEM Expert", "·", "Hall of Fame — Cisco & Lacework", "·",
  "CompTIA Security+", "·", "3+ Years Enterprise Systems", "·",
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const metaY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section ref={ref} className="relative min-h-screen pt-[84px] flex flex-col overflow-hidden bg-bg">

      {/* ── Headline area ── */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 pt-8 pb-0">

        {/* Byline above name */}
        <motion.div
          style={{ y: metaY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap items-center gap-x-6 gap-y-1 mb-4"
        >
          <span className="byline">Backend Engineer · DevOps · Security Researcher</span>
          <span className="byline" style={{ color: "var(--red)" }}>Available for Work</span>
        </motion.div>

        {/* ── THE NAME ── */}
        <motion.div style={{ y: nameY }} className="overflow-visible">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "108%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-bold uppercase block leading-none"
              style={{
                fontSize: "clamp(72px, 15vw, 220px)",
                letterSpacing: "-0.02em",
                lineHeight: 0.87,
              }}
            >
              Satnam
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "108%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-bold uppercase block leading-none"
              style={{
                fontSize: "clamp(72px, 15vw, 220px)",
                letterSpacing: "-0.02em",
                lineHeight: 0.87,
                paddingLeft: "clamp(16px, 6vw, 120px)",
                fontStyle: "italic",
                color: "var(--red)",
              }}
            >
              Singh
            </motion.h1>
          </div>
        </motion.div>

        {/* ── Rule after name ── */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rule-thick origin-left mt-5 mb-6"
        />

        {/* ── Two-column info strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 mb-8"
        >
          {[
            { v: "3+",   l: "Years experience" },
            { v: "1K+",  l: "Devices in prod" },
            { v: "$3M+", l: "Contract value" },
            { v: "95%",  l: "Triage time saved" },
          ].map((s) => (
            <div key={s.l} className="border-l-2 pl-3" style={{ borderColor: "var(--red)" }}>
              <div
                className="font-serif font-bold leading-none"
                style={{ fontSize: "clamp(24px, 3.2vw, 48px)", color: "var(--red)", letterSpacing: "-0.03em" }}
              >
                {s.v}
              </div>
              <div className="byline mt-1">{s.l}</div>
            </div>
          ))}
        </motion.div>

        {/* ── CTA row ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05 }}
          className="flex flex-wrap gap-4 items-center mb-4"
        >
          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-text text-bg font-mono text-[11px] font-semibold uppercase tracking-widest hover:bg-red transition-colors"
          >
            View Work →
          </a>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="inline-flex items-center gap-2 px-6 py-3 border border-text text-text font-mono text-[11px] font-semibold uppercase tracking-widest hover:border-red hover:text-red transition-colors"
          >
            Get in Touch
          </a>
          <a
            href="https://www.linkedin.com/in/satnams/"
            target="_blank" rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-widest text-muted hover:text-red transition-colors hover-ul"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/ProbotisOP"
            target="_blank" rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-widest text-muted hover:text-red transition-colors hover-ul"
          >
            GitHub ↗
          </a>
        </motion.div>
      </div>

      {/* ── Ticker strip ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="border-t overflow-hidden py-2.5"
        style={{ borderColor: "var(--border)", background: "var(--bg-w)" }}
      >
        <div className="marquee-track">
          {[...TICKER, ...TICKER].map((item, i) => (
            <span
              key={i}
              className="font-mono text-[9px] uppercase tracking-widest px-5 flex-shrink-0 whitespace-nowrap"
              style={{ color: item === "·" ? "var(--red)" : "var(--muted)" }}
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      {/* ── Bottom rule (red) ── */}
      <div className="rule-red" />
    </section>
  );
}
