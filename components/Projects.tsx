"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const PROJECTS = [
  {
    num: "01",
    title: "QuantTrader",
    deck: "Algorithmic Trading Terminal — Live WebSocket Streams, Adaptive Volatility Bands & Pine Transpiler",
    body: "A full trading workstation built for precision, not aesthetics. Live WebSocket streams aggregate trades and closed 5m/15m klines in real time — not yesterday's CSV cosplay. A volatility derivative computes bar-to-bar velocity into magnitude, smooths it, and generates adaptive bands that produce BUY/SELL signals with USD-style TP/SL targets (one \"pip\" = $1 on BTC). Startup replays across real OHLC bars; live checks fire every ~10 seconds — wins, losses, and stats before you touch the UI. A real subset of Pine-style syntax transpiles to Python and runs against the same candles the app uses.",
    features: [
      "Live pulse — WebSocket trade aggregation + closed 5m/15m klines",
      "Volatility derivative — velocity → magnitude → adaptive bands → BUY/SELL with TP/SL",
      "Paper that counts — OHLC startup replay + live checks every ~10s",
      "Pine, but yours — Pine-style syntax transpiled to Python against live candles",
      "Terminal UI — dark, monospace, chart-forward. A desk, not a marketing page",
    ],
    tags: ["Python", "WebSocket", "OHLC", "Pine Transpiler", "Terminal UI", "BTC"],
    github: "https://github.com/ProbotisOP",
    status: "LIVE",
  },
  {
    num: "02",
    title: "MagnetStreamer",
    deck: "In-Browser Torrent Video Streaming SaaS — Magnet Link to Playback, Zero Downloads",
    body: "Stream torrent videos directly in your browser via magnet links — no downloads, no waiting, no local client required. A sleek SaaS application built with attention to detail, featuring a professional video player with advanced controls. The full streaming pipeline runs from magnet URI to in-browser playback. Built as a polished product, not a proof of concept.",
    features: [
      "Magnet link → instant browser playback, zero local downloads",
      "Professional video player with full playback controls",
      "SaaS architecture — clean UI, production-grade streaming pipeline",
    ],
    tags: ["Node.js", "WebTorrent", "Video Streaming", "SaaS", "Browser"],
    github: "https://github.com/ProbotisOP/MagnetStreamer",
    status: "OPEN SOURCE",
  },
  {
    num: "03",
    title: "AEM Screens Player",
    deck: "Enterprise Digital Signage Platform — 1,000+ Active Devices, $3M+ in Contracts",
    body: "Led end-to-end delivery of the AEM Screens cross-platform player — enterprise digital signage across Tizen, Windows, Android, and ChromeOS for clients including SG Pools and WMATA. Over a thousand active devices in production. Three million dollars-plus in contract value. One hundred percent of milestones delivered. Incident rate reduced forty percent through stability work that also enabled two-times device scaling for existing customers.",
    features: [
      "Cross-platform delivery: Tizen · Windows · Android · ChromeOS",
      "1,000+ active devices in production across 5+ enterprise customers",
      "40% incident reduction — 2× device scaling enabled",
      "Jenkins + Docker CI/CD: weekly → multiple deployments per week",
    ],
    tags: ["Java", "AEM", "Android", "Jenkins", "Docker", "Tizen", "ChromeOS"],
    github: null,
    status: "PRODUCTION",
  },
  {
    num: "04",
    title: "AI Security Triage Bot",
    deck: "MCP-Integrated Jira Automation — 2 Days to 10 Minutes, 95% Time Reduction",
    body: "An AI-driven agentic workflow integrated with MCP servers to automatically generate Jira security tickets from vulnerability scan results. Before: manual triage took two to three days per cycle. After: under ten minutes. A ninety-five percent reduction, fully automated, zero manual review required. Deployed in live production at Adobe.",
    features: [
      "MCP server integration → auto Jira ticket generation from scan output",
      "2–3 days → under 10 minutes (95%+ reduction in triage time)",
      "Fully automated — zero manual security review needed",
      "Deployed in live production at Adobe",
    ],
    tags: ["Python", "MCP Servers", "LLM", "Jira API", "Automation", "Security"],
    github: null,
    status: "INTERNAL",
  },
  {
    num: "05",
    title: "Approach to Real World Hacking",
    deck: "Published Book — Practical Penetration Testing Guide · Leanpub · 2020",
    body: "Published in 2020 on Leanpub. A practical guide to fundamental cyberattacks and penetration testing techniques, grounded in hands-on research. Covers real-world offensive methodology, tooling — Burp Suite, Metasploit, OWASP-based frameworks — and defensive strategies. Written before the Hall of Fame recognitions, as a foundation document for the security work that followed.",
    features: [
      "Fundamental cyberattack methodology — offensive and defensive",
      "Penetration testing techniques — Burp Suite, Metasploit, OWASP",
      "Published 2020 · Available on Leanpub",
    ],
    tags: ["Security", "Penetration Testing", "Metasploit", "OWASP", "Writing"],
    github: null,
    status: "PUBLISHED",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="projects" ref={ref} className="py-20 sm:py-28 px-6 sm:px-10 bg-bg-w">

      {/* ── Section header ── */}
      <div className="rule-thick mb-3" />
      <div className="flex items-center justify-between mb-1">
        <span className="section-tag-red">Features · No. 04</span>
        <span className="section-tag">Selected Projects</span>
      </div>
      <div className="rule mb-10" />

      {/* ── Headline ── */}
      <div className="overflow-hidden mb-14">
        <motion.h2
          initial={{ y: "105%" }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-bold"
          style={{ fontSize: "clamp(44px, 7.5vw, 112px)", letterSpacing: "-0.03em", lineHeight: 0.9 }}
        >
          Selected<br />
          <em style={{ color: "var(--red)" }}>Work</em>
        </motion.h2>
      </div>

      {/* ── Project list ── */}
      <div className="rule mb-0" />
      {PROJECTS.map((p, i) => {
        const isOpen = open === p.num;
        return (
          <motion.div
            key={p.num}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.07, duration: 0.6 }}
            className="border-b"
            style={{ borderColor: "var(--border)" }}
          >
            {/* Row */}
            <button
              className="w-full text-left py-5 sm:py-6 group"
              onClick={() => setOpen(isOpen ? null : p.num)}
              data-hover
            >
              <div className="flex items-start sm:items-center gap-4 sm:gap-8">
                {/* Num */}
                <span
                  className="font-mono text-[10px] font-semibold uppercase tracking-widest flex-shrink-0 pt-1 sm:pt-0 transition-colors"
                  style={{ color: isOpen ? "var(--red)" : "var(--muted)", minWidth: "24px" }}
                >
                  {p.num}
                </span>

                {/* Title + deck */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span
                      className="font-serif font-semibold leading-none group-hover:text-red transition-colors"
                      style={{ fontSize: "clamp(20px, 3vw, 40px)", letterSpacing: "-0.02em" }}
                    >
                      {p.title}
                    </span>
                    <span
                      className="font-mono text-[10px] uppercase tracking-wider hidden sm:block"
                      style={{ color: "var(--muted)" }}
                    >
                      {p.deck}
                    </span>
                  </div>
                </div>

                {/* Status + toggle */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className="tag-print hidden sm:inline">{p.status}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="font-mono text-lg leading-none"
                    style={{ color: isOpen ? "var(--red)" : "var(--muted)" }}
                  >
                    +
                  </motion.span>
                </div>
              </div>
            </button>

            {/* Expanded */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-8 pl-8 sm:pl-14 pr-0 sm:pr-6">
                    <div className="rule-thin mb-6" />

                    {/* Deck (mobile) */}
                    <p className="byline mb-4 sm:hidden">{p.deck}</p>

                    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-x-12 gap-y-6">
                      {/* Left */}
                      <div>
                        <p className="body-text mb-5">{p.body}</p>
                        <div className="space-y-1.5">
                          {p.features.map((f, fi) => (
                            <div key={fi} className="flex items-start gap-3">
                              <span
                                className="flex-shrink-0 mt-[7px] w-[5px] h-[5px] rounded-full bg-red"
                                style={{ background: "var(--red)" }}
                              />
                              <span className="font-mono text-[11px] leading-relaxed" style={{ color: "var(--muted)" }}>
                                {f}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right */}
                      <div className="border-l pl-6 sm:pl-8 space-y-6" style={{ borderColor: "var(--border)" }}>
                        <div>
                          <div className="byline mb-2">Stack</div>
                          <div className="flex flex-wrap gap-1.5">
                            {p.tags.map((t) => <span key={t} className="tag-print">{t}</span>)}
                          </div>
                        </div>
                        <div>
                          <div className="byline mb-2">Status</div>
                          <span className="tag-red">{p.status}</span>
                        </div>
                        {p.github && (
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-text text-bg font-mono text-[10px] font-semibold uppercase tracking-widest hover:bg-red transition-colors"
                          >
                            GitHub ↗
                          </a>
                        )}
                        {!p.github && (
                          <span className="font-mono text-[10px] text-muted">Internal / Private</span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      {/* GitHub link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
        className="mt-8"
      >
        <a
          href="https://github.com/ProbotisOP"
          target="_blank"
          rel="noopener noreferrer"
          className="byline hover:text-red transition-colors hover-ul"
        >
          All public work at github.com/ProbotisOP ↗
        </a>
      </motion.div>
    </section>
  );
}
