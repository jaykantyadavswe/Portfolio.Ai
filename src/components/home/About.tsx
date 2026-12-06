import { ArrowUpRight, Target, Lightbulb, Code2 } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const highlights = [
  {
    icon: Code2,
    title: "Software Engineering",
    description: "Building practical applications and backend systems.",
  },
  {
    icon: Lightbulb,
    title: "AI & Technology",
    description: "Exploring how AI can solve real-world problems.",
  },
  {
    icon: Target,
    title: "Continuous Building",
    description: "Learning through implementation and practical projects.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="border-t border-white/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="A Little About Me"
            title="Curiosity drives what I build."
            description="I'm a Computer Science graduate interested in software engineering, artificial intelligence, and building useful digital products."
          />

          <p className="text-sm leading-8 text-muted">
            My focus is on developing practical skills in frontend
            development, Python backend engineering, and AI-powered
            applications. I enjoy understanding how technologies work
            and applying them to real-world problems.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 font-medium text-accent transition hover:gap-4"
          >
            Let's connect
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="flex flex-col gap-5">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="flex gap-5 rounded-2xl border border-white/10 bg-[#17181E] p-6"
              >
                <div className="h-fit rounded-xl bg-violet-400/10 p-3 text-accent">
                  <Icon size={23} />
                </div>

                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;