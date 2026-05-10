"use client";

import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section className="section-pad px-6 bg-surface/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-accent font-medium uppercase tracking-wider mb-2 text-center">
            Resume
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4 text-center leading-tight">
            My Resume
          </h2>
          <p className="text-muted text-sm text-center mb-10 max-w-md mx-auto">
            A quick overview of my experience, skills, and background.
          </p>

          <div className="max-w-md mx-auto">
            <a
              href="/resume.jpg"
              target="_blank"
              className="group block w-full border-2 border-dashed border-border/60 rounded-xl p-10 text-center hover:border-accent/40 transition-colors"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/15 transition-colors">
                <svg
                  className="w-7 h-7 text-accent/60"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-text mb-1">
                Open Resume
              </p>
              <p className="text-xs text-muted/60">
                JPG &middot; Click to view or download
              </p>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
