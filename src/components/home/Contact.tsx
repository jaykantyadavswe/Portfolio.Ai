import {
  ArrowUpRight,
  Mail,
  X,
//   Linkedin,
//   Instagram,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/",
    icon: X,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/",
    icon: X,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/",
    icon: X,
  },
];

function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 via-[#17181E] to-blue-500/5 p-8 md:p-14">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Have an idea? Let's build something useful."
            description="I'm open to discussing software projects, AI solutions, job opportunities, and meaningful collaborations."
          />

          <div className="flex flex-col gap-8 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
            <a
              href="mailto:your-email@example.com"
              className="inline-flex w-fit items-center gap-3 text-base font-medium transition hover:text-accent"
            >
              <Mail size={20} className="text-accent" />
              your-email@example.com
              <ArrowUpRight size={17} />
            </a>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="rounded-full border border-white/10 p-3 text-muted transition hover:border-violet-400/40 hover:text-accent"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;