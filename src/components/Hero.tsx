import { profile } from "../data/content";
import Badge from "./Badge";
import { ChevronsDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-center px-6 pt-28 pb-24">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Badge plain={profile.badge.plain + " "} accent={profile.badge.accent} />

          <h1 className="mt-6 font-display text-[12vw] font-extrabold uppercase leading-[0.95] tracking-tight sm:text-[7vw] lg:text-6xl xl:text-7xl">
            {profile.name}
          </h1>

          <p className="mt-6 max-w-xl font-script text-2xl font-medium text-muted sm:text-3xl">
            {profile.taglineParts.map((part, i) => (
              <span key={i} className={part.accent ? "font-semibold text-amber" : ""}>
                {part.text}
              </span>
            ))}
          </p>
        </div>

        <div className="mx-auto flex h-56 w-56 items-center justify-center rounded-full bg-gradient-to-br from-amber to-amber-dim sm:h-72 sm:w-72">
          <span className="font-display text-7xl font-extrabold text-ink sm:text-8xl">
            {profile.firstName[0]}
          </span>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About Me"
        className="animate-bounce-down absolute bottom-8 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-surface-2 text-amber"
      >
        <ChevronsDown className="h-5 w-5" />
      </a>
    </section>
  );
}
