import { about, profile } from "../data/content";
import Badge from "./Badge";
import Reveal from "./Reveal";
import { Link2, Mail, FileDown } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <Badge plain="About " accent="Me" />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <p className="font-script text-4xl font-medium leading-tight sm:text-5xl">
            {about.greetingLead}
            <br />
            I&apos;m <span className="text-amber">{about.greetingName}</span>!
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <p className="text-lg leading-relaxed text-muted sm:text-xl">
              {about.bio.map((chunk, i) => (
                <span key={i} className={chunk.accent ? "font-semibold text-amber" : ""}>
                  {chunk.text}
                </span>
              ))}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-amber hover:text-amber"
                >
                  {s.icon === "linkedin" ? <Link2 className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
                </a>
              ))}

              <a
                href="#work"
                className="rounded-full border border-line px-6 py-3 font-display text-sm font-semibold text-fg transition-colors hover:border-amber hover:text-amber"
              >
                Projects
              </a>
              <a
                href={profile.resumeUrl}
                className="flex items-center gap-2 rounded-full border-2 border-amber px-6 py-3 font-display text-sm font-semibold text-amber transition-transform hover:-translate-y-0.5"
              >
                Download CV
                <FileDown className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
