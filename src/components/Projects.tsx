import { projects } from "../data/content";
import Badge from "./Badge";
import Reveal from "./Reveal";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <Badge plain="Selected " accent="Projects" />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <a
              href={p.href}
              className="group flex h-full flex-col rounded-2xl border border-line bg-surface/50 p-6 transition-colors hover:border-amber/50"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-bold tracking-tight text-fg transition-colors group-hover:text-amber">
                  {p.title}
                </h3>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-all group-hover:border-amber group-hover:bg-amber group-hover:text-ink">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 flex-1 text-muted">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
