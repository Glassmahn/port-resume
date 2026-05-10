"use client";

import { motion } from "framer-motion";
import Avatar from "./Avatar";

export default function About() {
  return (
    <section id="about" className="section-pad px-6 bg-surface/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center gap-10 md:gap-16"
        >
          {/* Image */}
          <div className="shrink-0">
            <Avatar size="lg" variant="about" />
          </div>

          {/* Text */}
          <div>
            <p className="text-xs text-accent font-medium uppercase tracking-wider mb-2">
              About Me
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-6 leading-tight">
              I&apos;m GlassMan
            </h2>
            <div className="space-y-4 text-muted leading-relaxed text-sm md:text-base max-w-lg">
              <p>
                Full-stack and blockchain developer. I build across the stack
                — from polished frontends with React & Next.js to robust
                backends and smart contracts on EVM chains.
              </p>
              <p>
                TypeScript is my daily driver. Solidity when I&apos;m on-chain.
                I care about clean architecture, thoughtful UX, and code that
                ships.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
