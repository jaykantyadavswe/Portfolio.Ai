
import { ArrowUpRight, CheckCircle2, Clock3 } from "lucide-react";
import type { Service } from "../../types/services";

interface ServiceCardProps {
  service: Service;
}

function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  const isAvailable = service.status === "available";

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-[#17181E] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-[#1B1C24]">

      {/* Top */}
      <div className="mb-7 flex items-start justify-between">
        <div className="rounded-xl border border-violet-400/20 bg-violet-400/10 p-3 text-accent transition-transform duration-300 group-hover:scale-110">
          <Icon size={25} strokeWidth={1.7} />
        </div>

        <ArrowUpRight
          size={20}
          className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
        />
      </div>

      {/* Content */}
      <h3 className="font-heading text-xl font-semibold">
        {service.title}
      </h3>

      <p className="mt-3 min-h-20 text-sm leading-7 text-muted">
        {service.description}
      </p>

      {/* Offerings */}
      <div className="my-6 h-px bg-white/10" />

      <ul className="flex-1 space-y-3">
        {service.offerings.map((offering) => (
          <li
            key={offering}
            className="flex items-center gap-3 text-sm text-gray-300"
          >
            <CheckCircle2
              size={15}
              className="shrink-0 text-accent"
            />
            {offering}
          </li>
        ))}
      </ul>

      {/* Availability */}
      <div className="mt-7 border-t border-white/10 pt-5">
        <div className="flex items-center gap-2 text-xs">
          {isAvailable ? (
            <>
              <CheckCircle2 size={15} className="text-green-400" />
              <span className="text-green-400">
                Available to discuss
              </span>
            </>
          ) : (
            <>
              <Clock3 size={15} className="text-amber-400" />
              <span className="text-amber-400">
                Developing capability
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
