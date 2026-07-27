import { background } from "../data/content";
import Badge from "./Badge";
import Reveal from "./Reveal";
import { GraduationCap, Briefcase } from "lucide-react";

function Column({
  icon: Icon,
  title,
  entries,
}: {
  icon: typeof GraduationCap;
  title: string;
  entries: typeof background.education;
}) {
  return (
    <div>
      <h3 className="mb-8 font-display text-3xl font-extrabold tracking-tight">{title}</h3>
      <div className="space-y-8">
        {entries.map((entry) => (
          <div key={entry.org} className="flex gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber text-ink">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-fg">{entry.org}</p>
              <div className="mt-2 space-y-3">
                {entry.lines.map((line) => (
                  <div key={line.title}>
                    <p className="text-fg/90">
                      <span className="font-semibold text-amber">{line.title}</span>{" "}
                      <span className="text-muted">({line.period})</span>
                    </p>
                    {"note" in line && line.note && (
                      <p className="mt-1 text-sm text-muted">{line.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BackgroundSection() {
  return (
    <section id="background" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <Badge plain="Education & Experience " accent="Background" />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-line">
        <Reveal>
          <div className="lg:pr-14">
            <Column icon={GraduationCap} title="Education" entries={background.education} />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="lg:pl-14">
            <Column icon={Briefcase} title="Experience" entries={background.experience} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
