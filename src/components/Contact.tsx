import { profile } from "../data/content";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <div className="rounded-3xl border border-line bg-surface/50 px-8 py-16 text-center sm:px-16">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-lime">
          05 / Get in touch
        </p>
        <h2 className="font-display text-5xl font-medium tracking-tight sm:text-7xl">
          Let's build something
          <br />
          worth shipping.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg text-muted">
          Have a role, a project, or just want to say hi? My inbox is always open.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="group mt-10 inline-flex items-center gap-3 rounded-full bg-lime px-8 py-4 text-lg font-medium text-ink transition-transform hover:-translate-y-0.5"
        >
          {profile.email}
          <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <div className="mt-10 flex items-center justify-center gap-6 font-mono text-sm text-muted">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} className="transition-colors hover:text-fg">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
