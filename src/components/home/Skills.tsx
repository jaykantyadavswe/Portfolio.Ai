import { Code2 } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { skillCategories } from "../../data/skills";

function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Technical Toolkit"
          title="Technologies I work with."
          description="My technical toolkit spans software development, backend engineering, and AI-powered applications."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <article
              key={category.title}
              className="rounded-2xl border border-white/10 bg-[#17181E] p-7 transition hover:border-violet-400/40"
            >
              <div className="mb-5 inline-flex rounded-xl bg-violet-400/10 p-3 text-accent">
                <Code2 size={22} />
              </div>

              <h3 className="font-heading text-lg font-semibold">
                {category.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted">
                {category.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;