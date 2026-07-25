import { projects } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="03" eyebrow="Selected work" title="Things I've built" />

      <div className="divide-y divide-line border-y border-line">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
          <a
            href={p.href}
            className="group grid grid-cols-1 items-center gap-4 py-8 transition-colors hover:bg-white/[0.02] sm:grid-cols-[auto_1fr_auto_auto] sm:gap-8 sm:px-4"
          >
            <span className="font-mono text-sm text-muted">{p.number}</span>

            <div>
              <h3 className="font-display text-2xl font-medium tracking-tight transition-colors group-hover:text-lime sm:text-3xl">
                {p.title}
              </h3>
              <p className="mt-2 max-w-xl text-muted">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <span className="hidden font-mono text-xs text-muted sm:block" />

            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line transition-all group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
