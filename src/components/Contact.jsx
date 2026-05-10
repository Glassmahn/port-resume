"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate send
    await new Promise((r) => setTimeout(r, 1200));
    setSent(true);
    setLoading(false);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-pad px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-accent font-medium uppercase tracking-wider mb-2 text-center">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4 text-center leading-tight">
            Get in Touch
          </h2>
          <p className="text-muted text-sm text-center mb-10 max-w-md mx-auto">
            I&apos;m always open to new opportunities, collaborations, and
            meaningful conversations. Feel free to reach out.
          </p>

          <div className="max-w-lg mx-auto">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16 px-8 border border-border/60 rounded-xl bg-surface/50"
              >
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="text-lg font-semibold text-text mb-2">Message Sent</h3>
                <p className="text-sm text-muted mb-6">
                  Thanks for reaching out. I&apos;ll get back to you shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="px-5 py-2 bg-accent text-white text-sm rounded-md hover:bg-accent-hover transition-colors"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-surface border border-border/70 rounded-md text-sm text-text placeholder-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-surface border border-border/70 rounded-md text-sm text-text placeholder-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
                <textarea
                  rows={4}
                  placeholder="Message"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-2.5 bg-surface border border-border/70 rounded-md text-sm text-text placeholder-muted/50 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 bg-accent text-white text-sm font-medium rounded-md hover:bg-accent-hover disabled:opacity-60 transition-colors"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
