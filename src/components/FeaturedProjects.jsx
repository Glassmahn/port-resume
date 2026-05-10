"use client";

import { motion } from "framer-motion";
import projects from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.deployed).slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section className="section-pad px-6 bg-surface/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-accent font-medium uppercase tracking-wider mb-2 text-center">
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-2 text-center leading-tight">
            Featured Work
          </h2>
          <p className="text-muted text-sm text-center mb-12 max-w-md mx-auto">
            Here are some of my selected projects showcasing clean UI, responsive layouts, and solid engineering.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <a
              href="/projects"
              className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-hover font-medium transition-colors"
            >
              View all projects &rarr;
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
