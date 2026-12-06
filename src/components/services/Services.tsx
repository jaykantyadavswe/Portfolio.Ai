
import { ArrowRight } from "lucide-react";

import SectionHeading from "../common/SectionHeading";
import ServiceCard from "./ServiceCard";
import { services } from "../../data/services";

function Services() {
  return (
    <section
      id="services"
      className="border-t border-white/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

          <SectionHeading
            eyebrow="What I Build"
            title="Technology solutions for real-world problems."
            description="From modern websites to intelligent AI applications, I focus on building useful digital solutions that turn ideas into working products."
          />

          <a
            href="#contact"
            className="mb-14 inline-flex w-fit items-center gap-2 text-sm font-medium text-accent transition hover:gap-4"
          >
            Discuss your project
            <ArrowRight size={17} />
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-violet-400/20 bg-violet-400/5 p-7 md:flex md:items-center md:justify-between">
          <div>
            <h3 className="font-heading text-xl font-semibold">
              Have a different idea?
            </h3>

            <p className="mt-2 text-sm text-muted">
              Let's explore how technology can help solve your problem.
            </p>
          </div>

          <a
            href="#contact"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-[#101114] transition hover:bg-violet-300 md:mt-0"
          >
            Start a Conversation
            <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Services;
