import { skills } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="02" eyebrow="Toolkit" title="Skills & technologies" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group, i) => (
          <Reveal key={group.group} delay={i * 0.08}>
          <div
            className="group rounded-2xl border border-line bg-surface/50 p-6 transition-all hover:-translate-y-1 hover:border-lime/40"
          >
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {String(i + 1).padStart(2, "0")} / {group.group}
            </p>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="font-display text-lg tracking-tight text-fg transition-colors group-hover:text-lime"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
