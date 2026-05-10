"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import projects from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const preview = projects.slice(0, 3);

  return (
    <section id="projects" className="py-24 px-6 bg-beige/50">
      <div className="max-w-5xl mx-auto">
        <SectionHeading>Projects</SectionHeading>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {preview.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="/projects"
            className="inline-flex px-8 py-3 border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream transition-colors text-sm tracking-wider uppercase"
          >
            View All Projects
          </a>
        </motion.div>
      </div>
    </section>
  );
}
