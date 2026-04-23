"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-20 sm:py-28 px-6 sm:px-10">

      {/* ── Section header row ── */}
      <div className="rule-thick mb-3" />
      <div className="flex items-center justify-between mb-1">
        <span className="section-tag-red">Profile · No. 01</span>
        <span className="section-tag">Backend &amp; Security</span>
      </div>
      <div className="rule mb-10" />

      {/* ── Large section headline ── */}
      <div className="overflow-hidden mb-10">
        <motion.h2
          initial={{ y: "105%" }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-bold"
          style={{ fontSize: "clamp(44px, 7.5vw, 112px)", letterSpacing: "-0.03em", lineHeight: 0.9 }}
        >
          The Person<br />
          <em style={{ color: "var(--red)" }}>Behind the Build</em>
        </motion.h2>
      </div>

      {/* ── Two-column layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_400px] gap-x-16 gap-y-10">

        {/* Left — newspaper column bio */}
        <motion.div {...reveal(0.2)} animate={inView ? reveal(0.2).animate : reveal(0.2).initial}>
          <p
            className="body-text drop-cap mb-5"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Backend and DevOps engineer with over three years of hands-on experience
            designing, building, and operating enterprise-grade systems. Currently
            embedded at <strong>Adobe</strong> via Hughes Systique Corporation, leading
            cross-platform delivery of the AEM Screens Platform — digital signage
            infrastructure that runs on over a thousand production devices.
          </p>

          <p className="body-text mb-5">
            The work spans Android, Windows, Tizen, and ChromeOS. The contracts span
            SG Pools, WMATA, and several other enterprise clients — representing over
            three million dollars in delivered value. Every milestone, hit on time.
          </p>

          <blockquote className="pull-quote my-8">
            &ldquo;I built an AI workflow that reduced security triage from two days
            to under ten minutes. That&rsquo;s not a feature — that&rsquo;s a different way
            of working.&rdquo;
          </blockquote>

          <p className="body-text mb-5">
            On the security side: Hall of Fame recognitions from Cisco and Lacework,
            a Letter of Appreciation from CaratLane for uncovering a critical payment
            bypass, and responsible disclosures acknowledged by five-plus e-commerce
            platforms. Certified by CompTIA (Security+) and trained at New York
            University in Cyber Attack Countermeasures.
          </p>

          <p className="body-text">
            In 2020, published{" "}
            <em className="font-medium">
              &ldquo;Approach to Real World Hacking&rdquo;
            </em>{" "}
            — a practical penetration testing guide on Leanpub. College medalist in
            technical competitions. Inter-school basketball champion. BCA graduate
            with an 8.7 GPA from Sant Baba Bhag Singh University.
          </p>

          {/* Social links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 pt-5 border-t" style={{ borderColor: "var(--border)" }}>
            {[
              { label: "sohalsatnam792@gmail.com", href: "mailto:sohalsatnam792@gmail.com" },
              { label: "linkedin.com/in/satnams",  href: "https://www.linkedin.com/in/satnams/" },
              { label: "github.com/ProbotisOP",    href: "https://github.com/ProbotisOP" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="font-mono text-[10px] uppercase tracking-widest text-muted hover:text-red transition-colors hover-ul"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right — stats column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="space-y-0"
        >
          {/* Stats */}
          {[
            { v: "3+",    l: "Years of Experience",       note: "Jun 2022 – Apr 2026" },
            { v: "1,000+",l: "Active Devices in Prod",    note: "AEM Screens Platform" },
            { v: "$3M+",  l: "Contract Value Delivered",  note: "SG Pools · WMATA" },
            { v: "40%",   l: "Incident Rate Reduced",     note: "Blank-screen failures" },
            { v: "95%",   l: "Triage Time Saved",         note: "2–3 days → <10 min" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="py-4 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              <div
                className="font-serif font-bold leading-none mb-1"
                style={{ fontSize: "clamp(32px, 4vw, 56px)", color: "var(--red)", letterSpacing: "-0.03em" }}
              >
                {s.v}
              </div>
              <div className="font-serif text-sm font-semibold text-text">{s.l}</div>
              <div className="byline mt-0.5">{s.note}</div>
            </motion.div>
          ))}

          {/* Tech tags */}
          <div className="pt-5">
            <div className="byline mb-3">Technologies</div>
            <div className="flex flex-wrap gap-1.5">
              {["Java","Spring Boot","Python","Docker","Kubernetes","AWS","Jenkins","AEM","Security+"].map((t) => (
                <span key={t} className="tag-print">{t}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
