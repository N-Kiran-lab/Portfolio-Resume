import { about } from "../data/content";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="01" eyebrow="About me" title="A bit about how I work" />

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-xl leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 lg:grid-cols-1">
          {about.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-line bg-surface/50 p-6 transition-colors hover:border-lime/40"
            >
              <p className="font-display text-4xl font-medium text-lime">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
