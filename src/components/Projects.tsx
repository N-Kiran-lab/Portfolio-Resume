import { projects } from "../data/content";
import Badge from "./Badge";
import Reveal from "./Reveal";
import {
  ArrowUpRight,
  BarChart3,
  TrendingUp,
  FileText,
  MailCheck,
  Database,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  "bar-chart-3": BarChart3,
  "trending-up": TrendingUp,
  "file-text": FileText,
  "mail-check": MailCheck,
  database: Database,
  "badge-check": BadgeCheck,
};

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <Badge plain="Notable " accent="Projects" />
      </Reveal>

      <div className="mt-14 space-y-24">
        {projects.map((p, i) => {
          const Icon = iconMap[p.icon];
          return (
            <Reveal key={p.title} delay={i * 0.04}>
              <article>
                <div className="flex flex-wrap items-start gap-4 sm:gap-6">
                  <span className="font-display text-5xl font-extrabold text-fg sm:text-6xl">
                    {p.index}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight text-amber sm:text-4xl">
                    {p.title}
                  </h3>
                </div>

                <div className="mt-8 flex h-56 items-center justify-center rounded-2xl border border-line bg-gradient-to-br from-surface-2 to-ink sm:h-72">
                  {Icon && <Icon className="h-16 w-16 text-amber/70" strokeWidth={1.5} />}
                </div>

                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg/90">
                  {p.descriptionParts.map((part, j) => (
                    <span key={j} className={part.accent ? "font-semibold text-amber" : ""}>
                      {part.text}
                    </span>
                  ))}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border-2 border-amber/70 px-5 py-2 font-display text-sm font-semibold text-amber"
                    >
                      {t}
                    </span>
                  ))}
                  <a
                    href={p.href}
                    className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line transition-all hover:border-amber hover:bg-amber hover:text-ink"
                    aria-label={`View details: ${p.title}`}
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
