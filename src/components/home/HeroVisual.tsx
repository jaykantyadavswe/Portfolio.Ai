
import { Code2, BrainCircuit, Workflow, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const technologies = [
  { name: "React", type: "Frontend" },
  { name: "Python", type: "Backend" },
  { name: "FastAPI", type: "API Development" },
  { name: "LLMs", type: "AI Engineering" },
];

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative mx-auto w-full max-w-lg"
    >
      <div className="absolute inset-0 rounded-full bg-violet-500/10 blur-[100px]" />

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#17181E] p-6 shadow-2xl shadow-black/30">

        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-accent/10 p-3 text-accent">
              <BrainCircuit size={25} />
            </div>

            <div>
              <p className="font-heading font-semibold">
                Technology Stack
              </p>
              <p className="text-xs text-muted">
                Building intelligent solutions
              </p>
            </div>
          </div>

          <Sparkles className="text-accent" size={20} />
        </div>

        <div className="space-y-3">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.15 }}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] p-4"
            >
              <div className="flex items-center gap-3">
                <Code2 size={18} className="text-accent" />

                <span className="font-medium text-sm">
                  {tech.name}
                </span>
              </div>

              <span className="text-xs text-muted">
                {tech.type}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 rounded-xl border border-violet-400/20 bg-violet-400/5 p-4">
          <Workflow size={22} className="text-accent" />

          <div>
            <p className="text-sm font-medium">
              From Ideas to Solutions
            </p>
            <p className="text-xs text-muted">
              Software · AI · Automation
            </p>
          </div>
        </div>

        <div className="mt-5 flex justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
          <span>Design</span>
          <span>Develop</span>
          <span>Deploy</span>
        </div>
      </div>
    </motion.div>
  );
}

export default HeroVisual;
