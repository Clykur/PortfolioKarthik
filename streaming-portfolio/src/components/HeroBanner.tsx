import React from "react";
import { Info, ExternalLink, Github } from "lucide-react";
import { ProjectEntry, portfolioData } from "@/data/portfolioData";

interface HeroBannerProps {
  project: ProjectEntry;
  onOpenDetails: (item: ProjectEntry) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ project, onOpenDetails }) => {
  return (
    <section
      id="top"
      aria-label={`Featured project: ${project.title}`}
      className="relative w-full min-h-[72vh] sm:min-h-[78vh] flex items-end overflow-hidden border-b border-line/60"
    >
      <img
        src={project.image}
        alt={`${project.title} — ${project.category}`}
        loading="eager"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-top scale-[1.02] opacity-55"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/90 to-canvas/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-canvas/60"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-28 pb-12 sm:pb-16">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold uppercase tracking-wider bg-accent text-white">
              Featured Project
            </span>
            <span className="text-xs font-mono uppercase tracking-wider text-ink/80">
              {project.category}
            </span>
            <span className="text-xs font-mono text-muted">
              · {portfolioData.brand.name}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.05] mb-3">
            {project.title}
          </h1>

          <p className="text-sm sm:text-base text-ink/90 leading-relaxed mb-4 max-w-xl">
            {project.description}
          </p>

          <p className="hidden sm:block text-sm text-muted leading-relaxed mb-5 max-w-xl">
            {project.purpose}
          </p>

          <div className="flex flex-wrap gap-2 mb-7">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded bg-surface/85 border border-line text-[11px] font-mono text-ink/90"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-accent hover:bg-accent/90 text-white text-sm font-semibold transition-colors shadow-lg shadow-accent/20"
            >
              <Info className="w-4 h-4" />
              <span>View Details</span>
            </button>

            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-ink text-canvas hover:bg-white text-sm font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}

            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-surface/90 border border-line hover:border-ink/50 text-ink text-sm font-semibold transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
