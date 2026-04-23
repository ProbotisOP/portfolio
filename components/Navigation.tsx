"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { label: "About",        href: "#about"        },
  { label: "Experience",   href: "#experience"   },
  { label: "Skills",       href: "#skills"       },
  { label: "Projects",     href: "#projects"     },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact",      href: "#contact"      },
];

export default function Navigation() {
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ── Top bar ── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-[100]"
        style={{
          background: scrolled ? "rgba(242,237,228,0.92)" : "var(--bg)",
          backdropFilter: scrolled ? "blur(8px)" : "none",
          borderBottom: "1px solid var(--border)",
          transition: "background 0.4s, backdrop-filter 0.4s",
        }}
      >
        {/* Issue strip */}
        <div
          className="issue-strip flex items-center justify-between px-6 sm:px-10 py-1.5 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <span>Est. 2022 · Backend &amp; Security</span>
          <span>Portfolio · Issue No. 001 · April 2026</span>
        </div>

        {/* Main nav row */}
        <div className="flex items-center justify-between px-6 sm:px-10 py-3">
          {/* Masthead */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="masthead text-sm sm:text-base leading-none hover:text-red transition-colors"
            style={{ fontFamily: "var(--font-serif)", color: "var(--text)" }}
          >
            Satnam Singh
          </button>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.href)}
                className="section-tag hover:text-red transition-colors"
                style={{ color: "var(--muted)" }}
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Hire me + burger */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:sohalsatnam792@gmail.com"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest px-4 py-2 border border-text text-text hover:bg-text hover:text-bg transition-all"
            >
              Hire Me
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex flex-col gap-[5px] items-end w-7 h-7 justify-center md:hidden"
              aria-label="Menu"
            >
              <motion.span animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-6 h-[1.5px] bg-text origin-center" transition={{ duration: 0.22 }} />
              <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }}
                className="block w-4 h-[1.5px] bg-text" transition={{ duration: 0.15 }} />
              <motion.span animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-6 h-[1.5px] bg-text origin-center" transition={{ duration: 0.22 }} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Full-screen overlay menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] flex flex-col pt-28 px-6 pb-10"
            style={{ background: "var(--bg)", borderBottom: "2px solid var(--text)" }}
          >
            <div className="rule-thick mb-6" />
            {LINKS.map((l, i) => (
              <motion.button
                key={l.label}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => go(l.href)}
                className="text-left py-4 border-b font-serif font-semibold text-3xl sm:text-4xl hover:text-red transition-colors"
                style={{ borderColor: "var(--border)", fontFamily: "var(--font-serif)" }}
              >
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
