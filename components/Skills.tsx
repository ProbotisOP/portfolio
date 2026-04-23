"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const GROUPS = [
  {
    label: "Languages",
    items: [
      { name: "Java",          pct: 92 },
      { name: "Python",        pct: 82 },
      { name: "JavaScript",    pct: 80 },
      { name: "SQL",           pct: 88 },
      { name: "React/Node.js", pct: 74 },
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      { name: "Docker",        pct: 92 },
      { name: "Jenkins CI/CD", pct: 90 },
      { name: "AWS",           pct: 82 },
      { name: "Kubernetes",    pct: 76 },
      { name: "Linux / Bash",  pct: 87 },
    ],
  },
  {
    label: "Databases",
    items: [
      { name: "MySQL",      pct: 88 },
      { name: "PostgreSQL", pct: 85 },
      { name: "MongoDB",    pct: 78 },
    ],
  },
  {
    label: "Security",
    items: [
      { name: "Burp Suite",  pct: 88 },
      { name: "OWASP ZAP",  pct: 85 },
      { name: "Metasploit", pct: 80 },
      { name: "Nessus",     pct: 78 },
      { name: "Ghidra",     pct: 70 },
    ],
  },
];

function Bar({ pct, delay, inView }: { pct: number; delay: number; inView: boolean }) {
  return (
    <div className="flex items-center gap-3 flex-1">
      <div className="flex-1 h-[3px] relative" style={{ background: "var(--border)" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : {}}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0"
          style={{ background: "var(--text)" }}
        />
      </div>
      <span
        className="font-mono text-[10px] font-semibold"
        style={{ color: pct >= 85 ? "var(--red)" : "var(--muted)", minWidth: "28px", textAlign: "right" }}
      >
        {pct}
      </span>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="py-20 sm:py-28 px-6 sm:px-10">

      {/* ── Section header ── */}
      <div className="rule-thick mb-3" />
      <div className="flex items-center justify-between mb-1">
        <span className="section-tag-red">Expertise · No. 03</span>
        <span className="section-tag">Technical Skills</span>
      </div>
      <div className="rule mb-10" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
        {/* Left — headline */}
        <div>
          <div className="overflow-hidden mb-6">
            <motion.h2
              initial={{ y: "105%" }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-bold"
              style={{ fontSize: "clamp(44px, 7.5vw, 112px)", letterSpacing: "-0.03em", lineHeight: 0.9 }}
            >
              Tech<br />
              <em style={{ color: "var(--red)" }}>Stack</em>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="body-text max-w-md"
          >
            Built over three years of production engineering across enterprise
            platforms, cloud infrastructure, and security tooling. The percentages
            reflect professional depth, not self-assessment.
          </motion.p>

          {/* Classified-style summary box */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.45 }}
            className="classified mt-8"
          >
            <div className="byline mb-2">Core Specialisation</div>
            <p className="font-mono text-[11px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Java / Spring Boot backend systems ·<br />
              Docker + Jenkins CI/CD pipelines ·<br />
              AEM on-prem & AEMaaCS ·<br />
              Security testing & vulnerability research
            </p>
          </motion.div>
        </div>

        {/* Right — skill bars */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8"
        >
          {GROUPS.map((group, gi) => (
            <div key={group.label}>
              <div
                className="section-tag-red pb-2 mb-3 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                {group.label}
              </div>
              <div className="space-y-2.5">
                {group.items.map((skill, si) => (
                  <div key={skill.name} className="flex items-center gap-3">
                    <span
                      className="font-mono text-[10px]"
                      style={{ minWidth: "110px", color: "var(--text)" }}
                    >
                      {skill.name}
                    </span>
                    <Bar
                      pct={skill.pct}
                      delay={gi * 0.08 + si * 0.06 + 0.35}
                      inView={inView}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
