
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import HeroVisual from "./HeroVisual";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 pb-20 pt-36 md:pb-28 md:pt-48"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          {/* Intro Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-4 py-2">
            <Sparkles size={15} className="text-accent" />

            <span className="text-xs font-medium tracking-wide text-violet-300">
              AI & TECHNOLOGY SOLUTIONS
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-heading text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Building Digital Products.

            <span className="mt-2 block text-accent">
              Engineering Intelligent Solutions.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-muted md:text-lg">
            I build modern web applications, AI-powered products,
            and intelligent automation solutions that help turn
            ideas into meaningful digital experiences.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-semibold text-[#101114] transition hover:-translate-y-1 hover:bg-violet-300"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-semibold transition hover:border-accent hover:text-accent"
            >
              Let's Discuss a Project
            </a>
          </div>

          {/* Bottom Information */}
          <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-accent">
              <ArrowDown size={18} />
            </div>

            <p className="text-sm text-muted">
              Explore my capabilities, projects and approach.
            </p>
          </div>
        </motion.div>

        {/* Hero Visual */}
        <HeroVisual />

      </div>
    </section>
  );
}

export default Hero;
