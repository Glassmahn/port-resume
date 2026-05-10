import { FiExternalLink, FiGithub } from "react-icons/fi";

export default function ProjectCard({ project }) {
  return (
    <article className="group bg-surface border border-border/60 rounded-xl overflow-hidden hover:shadow-lg hover:shadow-accent/5 transition-all duration-300">
      {/* Project image */}
      <a href={project.live || project.github} target="_blank" rel="noopener noreferrer" className="block aspect-video overflow-hidden bg-border/30">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-accent/10 via-accent/5 to-transparent flex items-center justify-center">
            <span className="text-3xl font-bold text-accent/20">{project.title.charAt(0)}</span>
          </div>
        )}
      </a>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-accent font-medium uppercase tracking-wider">
            {project.category}
          </span>
          {project.deployed && (
            <span className="flex items-center gap-1 text-[10px] text-green-600/60 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500/70" />
              live
            </span>
          )}
        </div>
        <h3 className="text-base font-semibold text-text mb-2 leading-snug">
          {project.title}
        </h3>
        <p className="text-xs text-muted leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] px-2 py-0.5 bg-accent/5 text-accent/70 rounded">
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="text-[10px] text-muted/40">+{project.tags.length - 3}</span>
          )}
        </div>
        <div className="flex gap-3">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted/50 hover:text-accent transition-colors" aria-label="GitHub">
            <FiGithub size="16" />
          </a>
          {project.deployed && project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-muted/50 hover:text-accent transition-colors" aria-label="Live site">
              <FiExternalLink size="16" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
