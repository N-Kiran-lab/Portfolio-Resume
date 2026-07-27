import { skills } from "../data/content";
import Badge from "./Badge";
import Reveal from "./Reveal";
import {
  FileSpreadsheet,
  Presentation,
  LayoutDashboard,
  CheckCheck,
  TrendingUp,
  Target,
  WandSparkles,
  Workflow,
  MailPlus,
  Settings2,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  "file-spreadsheet": FileSpreadsheet,
  presentation: Presentation,
  "layout-dashboard": LayoutDashboard,
  "check-check": CheckCheck,
  "trending-up": TrendingUp,
  target: Target,
  "wand-sparkles": WandSparkles,
  workflow: Workflow,
  "mail-plus": MailPlus,
  "settings-2": Settings2,
};

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <Badge plain="Technical " accent="Skills" />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {skills.columns.map((col, i) => (
          <Reveal key={col.title} delay={i * 0.08}>
            <div className={i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""}>
              <h3 className="font-display text-xl font-semibold leading-tight text-amber sm:text-2xl">
                {col.title} <span className="font-bold text-fg">{col.titleAccent}</span>
              </h3>

              {col.isList ? (
                <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-amber">
                  {col.items.map((item) => (
                    <li key={item.label} className="text-fg/90">
                      {item.label}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-5 space-y-4">
                  {col.items.map((item) => {
                    const Icon = item.icon ? iconMap[item.icon] : null;
                    return (
                      <li key={item.label} className="flex items-center gap-3">
                        {Icon && (
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber text-ink">
                            <Icon className="h-5 w-5" />
                          </span>
                        )}
                        <span className="text-fg/90">{item.label}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
