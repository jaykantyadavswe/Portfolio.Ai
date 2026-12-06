export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Languages used for software development.",
    skills: ["Python", "Java", "JavaScript", "SQL"],
  },
  {
    title: "Frontend Development",
    description: "Building responsive user interfaces.",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    description: "Developing APIs and application logic.",
    skills: ["Python", "FastAPI", "REST APIs", "Pydantic"],
  },
  {
    title: "AI Engineering",
    description: "Exploring LLM-powered applications.",
    skills: ["LLM APIs", "Prompt Engineering", "RAG", "Structured Outputs"],
  },
  {
    title: "Databases & Tools",
    description: "Working with data and development tools.",
    skills: ["SQL", "MongoDB", "Git", "GitHub"],
  },
];