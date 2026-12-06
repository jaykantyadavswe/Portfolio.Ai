import { ArrowRight } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";

function Projects() {
  return (
    <section
      id="work"
      className="border-t border-white/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Building ideas into working products."
            description="A collection of projects exploring software engineering, AI applications, and intelligent systems."
          />

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="mb-14 inline-flex w-fit items-center gap-2 text-sm font-medium text-accent transition hover:gap-4"
          >
            Explore GitHub
            <ArrowRight size={17} />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;