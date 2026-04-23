"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const JOBS = [
  {
    role: "Engineer",
    company: "Hughes Systique Corporation",
    client: "Client: Adobe — AEM Screens Platform",
    period: "Jun 2022 – Apr 2026",
    tenure: "3 yr 10 mo",
    headline: "Four Years Running Adobe's Screen Infrastructure",
    intro:
      "Led cross-platform delivery of the AEM Screens Player — enterprise digital signage deployed across Tizen, Windows, Android, and ChromeOS at five-plus large enterprise customers, supporting over a thousand active devices in production.",
    bullets: [
      "Android & Windows builds for SG Pools and WMATA contributing to $3M+ in contracts with 100% milestone delivery rate.",
      "Built an AI-driven agentic workflow via MCP servers to auto-generate Jira security tickets — triage time from 2–3 days to under 10 minutes.",
      "Resolved high-frequency blank-screen failures, reducing incident reports 40% and enabling 2× device scaling.",
      "Implemented features across Tizen, Windows, ChromeOS, Android — reduced platform-specific defects 30% through shared modules.",
      "Designed Jenkins + Docker CI/CD pipelines for AEM builds, accelerating releases from weekly to multiple deployments per week.",
      "Identified and remediated security vulnerabilities across AEM on-prem & AEMaaCS during client security audits.",
      "Mentored engineers on AEM architecture, security practices, and CI/CD pipelines.",
    ],
    tags: ["Java", "AEM", "Jenkins", "Docker", "Android", "Tizen", "Python", "MCP/AI"],
    color: "var(--red)",
  },
  {
    role: "Senior Associate",
    company: "Genpact",
    client: null,
    period: "Nov 2021 – Jun 2022",
    tenure: "8 mo",
    headline: "Microservices at Enterprise Scale",
    intro:
      "Completed structured Spring Boot training and delivered three production-ready microservices within the first three months — part of a distributed enterprise system handling ten thousand-plus monthly API requests.",
    bullets: [
      "Collaborated in a six-member agile team on API design, unit testing, and on-time sprint delivery.",
      "Gained hands-on AWS experience (EC2, S3, Lambda) and contributed to automated CI/CD build pipelines.",
      "Recognised by project mentor for rapid skill acquisition and consistent client delivery.",
    ],
    tags: ["Spring Boot", "Java", "REST APIs", "AWS", "CI/CD"],
    color: "var(--muted)",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="py-20 sm:py-28 px-6 sm:px-10 bg-bg-w">

      {/* ── Section header ── */}
      <div className="rule-thick mb-3" />
      <div className="flex items-center justify-between mb-1">
        <span className="section-tag-red">Career · No. 02</span>
        <span className="section-tag">Professional History</span>
      </div>
      <div className="rule mb-10" />

      {/* ── Section headline ── */}
      <div className="overflow-hidden mb-14">
        <motion.h2
          initial={{ y: "105%" }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-bold"
          style={{ fontSize: "clamp(44px, 7.5vw, 112px)", letterSpacing: "-0.03em", lineHeight: 0.9 }}
        >
          Work<br />
          <em style={{ color: "var(--red)" }}>Experience</em>
        </motion.h2>
      </div>

      {/* ── Jobs ── */}
      <div className="space-y-0">
        {JOBS.map((job, i) => (
          <motion.article
            key={job.company}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="border-b pb-12 mb-12 last:border-0"
            style={{ borderColor: "var(--border)" }}
          >
            {/* Article meta */}
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span
                  className="font-mono text-[10px] font-semibold uppercase tracking-widest"
                  style={{ color: job.color }}
                >
                  {job.role}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--muted)" }}>
                  @ {job.company}
                </span>
                {job.client && (
                  <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: "var(--muted)" }}>
                    · {job.client}
                  </span>
                )}
              </div>
              <span className="byline">{job.period} · {job.tenure}</span>
            </div>

            {/* Headline */}
            <div className="overflow-hidden mb-4">
              <motion.h3
                initial={{ y: "105%" }}
                animate={inView ? { y: 0 } : {}}
                transition={{ delay: i * 0.18 + 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif font-semibold"
                style={{ fontSize: "clamp(26px, 3.5vw, 52px)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
              >
                {job.headline}
              </motion.h3>
            </div>

            {/* Two-column newspaper layout */}
            <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-x-12 gap-y-6">

              {/* Left: intro + bullet column */}
              <div>
                <p
                  className="body-text mb-5"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {job.intro}
                </p>
                <div className="space-y-2">
                  {job.bullets.map((b, bi) => (
                    <motion.div
                      key={bi}
                      initial={{ opacity: 0, x: -8 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.18 + bi * 0.04 + 0.35 }}
                      className="flex items-start gap-3"
                    >
                      <span
                        className="flex-shrink-0 mt-[6px] w-[5px] h-[5px] rounded-full"
                        style={{ background: job.color }}
                      />
                      <span className="body-text" style={{ fontSize: "13px" }}>{b}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right: tags */}
              <div className="border-l pl-8" style={{ borderColor: "var(--border)" }}>
                <div className="byline mb-3">Stack Used</div>
                <div className="flex flex-wrap gap-1.5">
                  {job.tags.map((t) => (
                    <span key={t} className="tag-print">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
