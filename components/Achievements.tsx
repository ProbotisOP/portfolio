"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="achievements" ref={ref} className="py-20 sm:py-28 px-6 sm:px-10">

      {/* ── Section header ── */}
      <div className="rule-thick mb-3" />
      <div className="flex items-center justify-between mb-1">
        <span className="section-tag-red">Recognition · No. 05</span>
        <span className="section-tag">Awards &amp; Certifications</span>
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
          Awards &amp;<br />
          <em style={{ color: "var(--red)" }}>Recognition</em>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-14">

        {/* Left — Security Recognition */}
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div
              className="section-tag-red pb-3 mb-0 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              Security Hall of Fame &amp; Disclosures
            </div>

            {[
              {
                entity: "Cisco",
                type: "Hall of Fame",
                detail: "Vulnerability Disclosure Program",
              },
              {
                entity: "Lacework",
                type: "Hall of Fame",
                detail: "Vulnerability Disclosure Program",
              },
              {
                entity: "CaratLane",
                type: "Letter of Appreciation",
                detail: "Critical payment bypass vulnerability — a Tanishq Partnership",
              },
              {
                entity: "5+ E-Commerce Platforms",
                type: "Letters of Recognition",
                detail: "Responsible vulnerability disclosures",
              },
            ].map((item, i) => (
              <motion.div
                key={item.entity}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.25 + i * 0.1 }}
                className="flex items-start gap-5 py-4 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="flex-shrink-0 w-8 h-8 flex items-center justify-center font-mono text-[9px] font-bold border"
                  style={{ borderColor: "var(--red)", color: "var(--red)" }}
                >
                  ★
                </div>
                <div>
                  <div className="font-serif font-semibold text-base text-text leading-tight">
                    {item.entity}
                  </div>
                  <div
                    className="font-mono text-[10px] font-semibold uppercase tracking-widest mt-0.5"
                    style={{ color: "var(--red)" }}
                  >
                    {item.type}
                  </div>
                  <div className="byline mt-0.5">{item.detail}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.55 }}
            className="mt-10"
          >
            <div
              className="section-tag-red pb-3 mb-0 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              Certifications
            </div>
            {[
              { name: "CompTIA Security+ ce",       issuer: "CompTIA" },
              { name: "Cyber Attack Countermeasures", issuer: "New York University (NYU)" },
            ].map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="flex items-center justify-between py-4 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                <div>
                  <div className="font-serif font-semibold text-sm text-text">{cert.name}</div>
                  <div className="byline mt-0.5">{cert.issuer}</div>
                </div>
                <span className="tag-red">Verified</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right — Book + Extra */}
        <div>
          {/* Book feature */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="relative mb-10 p-6"
            style={{
              borderTop: "3px solid var(--red)",
              borderBottom: "1px solid var(--border)",
              background: "var(--bg-w)",
            }}
          >
            <div className="section-tag-red mb-3">Published Author · 2020</div>
            <h3
              className="font-serif font-bold italic mb-3"
              style={{ fontSize: "clamp(22px, 3vw, 40px)", letterSpacing: "-0.02em", lineHeight: 1.1 }}
            >
              &ldquo;Approach to Real World Hacking&rdquo;
            </h3>
            <p className="body-text mb-4" style={{ fontSize: "13px" }}>
              A practical guide to fundamental cyberattacks and penetration
              testing techniques. Published on Leanpub. Covers offensive
              methodology, tooling, and defensive strategies — written from
              hands-on research.
            </p>
            <span className="tag-print">Leanpub · Penetration Testing</span>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <div
              className="section-tag-red pb-3 mb-0 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              Education
            </div>
            {[
              {
                degree: "Bachelor of Computer Applications",
                inst: "Sant Baba Bhag Singh University, Jalandhar",
                grade: "GPA 8.7 · 2021",
              },
              {
                degree: "High School",
                inst: "Jawahar Navodaya Vidyalaya, Hoshiarpur",
                grade: "GPA 8.0 · 2018",
              },
            ].map((ed, i) => (
              <div key={i} className="py-4 border-b" style={{ borderColor: "var(--border)" }}>
                <div className="font-serif font-semibold text-sm text-text">{ed.degree}</div>
                <div className="byline mt-0.5">{ed.inst}</div>
                <div
                  className="font-mono text-[10px] mt-1 font-semibold"
                  style={{ color: "var(--red)" }}
                >
                  {ed.grade}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Extracurricular */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <div
              className="section-tag-red pb-3 mb-0 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              Extracurricular
            </div>
            {[
              { title: "College Medalist", detail: "1st place — C programming, coding challenges & design contests" },
              { title: "Inter-School Basketball Champion", detail: "Teamwork, discipline, leadership" },
            ].map((e, i) => (
              <div key={i} className="py-3 border-b flex items-start gap-3" style={{ borderColor: "var(--border)" }}>
                <span className="font-serif font-semibold text-sm text-text">{e.title}</span>
                <span className="byline">— {e.detail}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
