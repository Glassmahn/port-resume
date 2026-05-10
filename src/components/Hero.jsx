"use client";

import { motion } from "framer-motion";
import Avatar from "./Avatar";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-5xl mx-auto w-full flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="shrink-0"
        >
          <Avatar size="md" />
        </motion.div>

        {/* Content */}
        <div className="text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-muted text-sm md:text-base mb-3"
          >
            Hey 👋, I&apos;m GlassMan
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight mb-4"
          >
            Full-Stack & Blockchain Developer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="text-muted text-sm md:text-base leading-relaxed max-w-xl mb-8"
          >
            I build clean, performant, and user-centered digital experiences —
            from polished frontends to robust smart contracts on-chain.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="flex gap-4 justify-center md:justify-start"
          >
            <a
              href="/projects"
              className="px-6 py-2.5 bg-accent text-white text-sm font-medium rounded-md hover:bg-accent-hover transition-colors"
            >
              View Projects
            </a>
            <a
              href="/#contact"
              className="px-6 py-2.5 border border-border text-text text-sm font-medium rounded-md hover:border-accent/50 hover:text-accent transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
