"use client";
import { motion } from "framer-motion";

const ITEMS = [
  "Satnam Singh", "·", "Backend Engineer", "·", "DevOps Architect", "·",
  "Security Researcher", "·", "Published Author", "·", "Adobe AEM Expert", "·",
  "Hall of Fame — Cisco & Lacework", "·", "CompTIA Security+", "·",
];

export default function Footer() {
  return (
    <footer style={{ borderTop: "3px solid var(--text)", background: "var(--bg)" }}>
      {/* Slow marquee */}
      <div className="border-b py-3 overflow-hidden" style={{ borderColor: "var(--border)" }}>
        <div className="marquee-track" style={{ animationDuration: "40s" }}>
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <span
              key={i}
              className="font-mono text-[9px] uppercase tracking-widest px-5 flex-shrink-0 whitespace-nowrap"
              style={{ color: item === "·" ? "var(--red)" : "var(--muted)" }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom strip */}
      <div className="px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="masthead text-sm" style={{ fontFamily: "var(--font-serif)" }}>
          Satnam Singh
        </span>
        <span className="byline">Built with Next.js · Framer Motion · © 2026</span>
        <div className="flex gap-5">
          {[
            { label: "LinkedIn", href: "https://www.linkedin.com/in/satnams/" },
            { label: "GitHub",   href: "https://github.com/ProbotisOP" },
            { label: "Email",    href: "mailto:sohalsatnam792@gmail.com" },
          ].map((l) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              className="byline hover:text-red transition-colors hover-ul"
            >
              {l.label}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
