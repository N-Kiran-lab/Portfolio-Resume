import { profile } from "../data/content";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center px-6 pt-28 pb-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-6 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
          </span>
          Available for new opportunities
        </div>

        <h1 className="font-display text-[13vw] font-medium leading-[0.92] tracking-tight sm:text-[9vw] lg:text-[7rem]">
          {profile.role.split(" ")[0]}
          <br />
          <span className="text-outline">{profile.role.split(" ").slice(1).join(" ")}</span>
        </h1>

        <div className="mt-10 flex flex-col items-start justify-between gap-8 border-t border-line pt-8 md:flex-row md:items-end">
          <p className="max-w-xl text-lg text-muted">{profile.tagline}</p>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#work"
              className="group flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              View my work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile.resumeUrl}
              className="group flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-muted"
            >
              Resume
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
