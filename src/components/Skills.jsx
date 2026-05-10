"use client";

import { motion } from "framer-motion";

const categories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Blockchain",
    skills: ["Solidity", "Hardhat", "Ethers.js", "The Graph"],
  },
  {
    title: "Tools",
    skills: ["Node.js", "Docker", "Git", "PostgreSQL"],
  },
];

export default function Skills() {
  return (
    <section className="section-pad px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-accent font-medium uppercase tracking-wider mb-2 text-center">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-12 text-center leading-tight">
            What I Work With
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="text-center"
              >
                <h3 className="text-sm font-semibold text-text mb-5">{cat.title}</h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-3 py-1.5 bg-accent/5 text-accent/80 border border-accent/10 rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
