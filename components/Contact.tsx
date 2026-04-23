"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [focus, setFocus] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="py-20 sm:py-28 px-6 sm:px-10 bg-bg-w">

      {/* ── Section header ── */}
      <div className="rule-thick mb-3" />
      <div className="flex items-center justify-between mb-1">
        <span className="section-tag-red">Classifieds · No. 06</span>
        <span className="section-tag">Get In Touch</span>
      </div>
      <div className="rule mb-10" />

      {/* ── Large email as headline ── */}
      <div className="overflow-hidden mb-6">
        <motion.div
          initial={{ y: "105%" }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="mailto:sohalsatnam792@gmail.com"
            className="font-serif font-bold block leading-none hover-ul"
            style={{
              fontSize: "clamp(28px, 4.5vw, 68px)",
              letterSpacing: "-0.02em",
              color: "var(--text)",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--red)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
          >
            sohalsatnam792@gmail.com ↗
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="rule-red origin-left mb-12"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          <p className="body-text mb-8 max-w-md">
            Open to backend engineering, DevOps, and security-adjacent
            roles. Also interested in collaboration on high-signal projects.
            Response time: within 24 hours.
          </p>

          <div className="space-y-0">
            {[
              { label: "Email",    val: "sohalsatnam792@gmail.com", href: "mailto:sohalsatnam792@gmail.com" },
              { label: "LinkedIn", val: "linkedin.com/in/satnams",  href: "https://www.linkedin.com/in/satnams/" },
              { label: "GitHub",   val: "github.com/ProbotisOP",    href: "https://github.com/ProbotisOP" },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-5 py-3.5 border-b" style={{ borderColor: "var(--border)" }}>
                <span className="byline" style={{ minWidth: "64px" }}>{l.label}</span>
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-text hover:text-red transition-colors hover-ul"
                >
                  {l.val} ↗
                </a>
              </div>
            ))}
          </div>

          {/* FOR HIRE classified box */}
          <div className="classified mt-8">
            <div className="section-tag-red mb-2">For Hire</div>
            <p className="font-mono text-[11px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Backend · DevOps · Security · AEM ·<br />
              Remote or hybrid · Open to relocation.<br />
              <span style={{ color: "var(--red)" }}>Status: Available immediately.</span>
            </p>
          </div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.35 }}
        >
          <div
            className="relative p-6 sm:p-8"
            style={{
              border: "1px solid var(--border)",
              borderTop: "3px solid var(--text)",
              background: "var(--bg)",
            }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-14 text-center"
                >
                  <div
                    className="w-10 h-10 mx-auto mb-4 flex items-center justify-center border-2 font-serif font-bold text-xl"
                    style={{ borderColor: "var(--red)", color: "var(--red)" }}
                  >
                    ✓
                  </div>
                  <h3 className="font-serif font-semibold text-xl mb-1 text-text">Message Received</h3>
                  <p className="byline">I&apos;ll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} className="space-y-5">
                  {[
                    { id: "name",    label: "Name",    type: "text",  ph: "Your name" },
                    { id: "email",   label: "Email",   type: "email", ph: "your@email.com" },
                  ].map((f) => (
                    <div key={f.id}>
                      <label className="byline block mb-1.5">
                        {f.label} <span style={{ color: "var(--red)" }}>*</span>
                      </label>
                      <input
                        type={f.type}
                        required
                        value={form[f.id as "name" | "email"]}
                        onChange={(e) => setForm((p) => ({ ...p, [f.id]: e.target.value }))}
                        onFocus={() => setFocus(f.id)}
                        onBlur={() => setFocus(null)}
                        placeholder={f.ph}
                        className="w-full font-mono text-[12px] text-text placeholder-muted px-4 py-3 outline-none transition-all"
                        style={{
                          background: "var(--bg-w)",
                          border: `1px solid ${focus === f.id ? "var(--text)" : "var(--border)"}`,
                          borderBottom: `2px solid ${focus === f.id ? "var(--red)" : "var(--border)"}`,
                        }}
                      />
                    </div>
                  ))}

                  <div>
                    <label className="byline block mb-1.5">
                      Message <span style={{ color: "var(--red)" }}>*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      onFocus={() => setFocus("msg")}
                      onBlur={() => setFocus(null)}
                      placeholder="Tell me about the role or project..."
                      className="w-full font-mono text-[12px] text-text placeholder-muted px-4 py-3 outline-none resize-none transition-all"
                      style={{
                        background: "var(--bg-w)",
                        border: `1px solid ${focus === "msg" ? "var(--text)" : "var(--border)"}`,
                        borderBottom: `2px solid ${focus === "msg" ? "var(--red)" : "var(--border)"}`,
                      }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={!loading ? { backgroundColor: "var(--red)" } : {}}
                    whileTap={!loading ? { scale: 0.99 } : {}}
                    className="w-full py-4 font-mono text-[11px] font-semibold uppercase tracking-widest text-bg transition-colors"
                    style={{ background: loading ? "var(--muted)" : "var(--text)" }}
                  >
                    <AnimatePresence mode="wait">
                      {loading ? (
                        <motion.span key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          Sending…
                        </motion.span>
                      ) : (
                        <motion.span key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          Send Message →
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
