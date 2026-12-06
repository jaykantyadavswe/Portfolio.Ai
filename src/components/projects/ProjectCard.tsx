import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "../../types/project";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#17181E] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40">

      {/* Visual area */}
      <div className="flex min-h-52 items-center justify-center bg-gradient-to-br from-violet-500/15 via-[#17181E] to-blue-500/10">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-accent">
          <project.icon size={48} strokeWidth={1.3} />
        </div>
      </div>

      {/* Project information */}
      <div className="flex flex-1 flex-col p-7">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            {project.category}
          </span>

          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
            {project.status}
          </span>
        </div>

        <h3 className="font-heading text-xl font-semibold">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-muted">
          {project.description}
        </p>

        {/* Technology stack */}
        <div className="my-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-gray-300"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project links */}
        <div className="flex items-center gap-5 border-t border-white/10 pt-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
            >
              <X size={16} />
              Source Code
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
            >
              Live Demo
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;