import { experience } from "../data/content";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="04" eyebrow="Journey" title="Experience & education" />

      <div className="relative space-y-10 border-l border-line pl-8 sm:pl-12">
        {experience.map((e) => (
          <div key={e.role + e.period} className="relative">
            <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-lime bg-ink sm:-left-[50px]" />
            <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-lime">
              {e.period}
            </p>
            <h3 className="font-display text-2xl font-medium tracking-tight">
              {e.role} <span className="text-muted">· {e.company}</span>
            </h3>
            <p className="mt-2 max-w-2xl text-muted">{e.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
