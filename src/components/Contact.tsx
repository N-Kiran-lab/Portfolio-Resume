import { profile } from "../data/content";
import Badge from "./Badge";
import Reveal from "./Reveal";
import { Mail, Link2 } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <Badge plain="Contact " accent="Info" />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Let&apos;s <span className="text-amber">connect</span> and
            <br />
            work <span className="text-amber">together</span>!
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted">E-mail</p>
                <a href={`mailto:${profile.email}`} className="font-display text-lg font-semibold underline decoration-line underline-offset-4 hover:text-amber">
                  {profile.email}
                </a>
              </div>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line">
                <Mail className="h-6 w-6" />
              </span>
            </div>

            {profile.socials
              .filter((s) => s.icon === "linkedin")
              .map((s) => (
                <div key={s.label} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted">LinkedIn</p>
                    <a
                      href={s.href}
                      className="font-display text-lg font-semibold underline decoration-line underline-offset-4 hover:text-amber"
                    >
                      {s.href.replace("https://www.", "")}
                    </a>
                  </div>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line">
                    <Link2 className="h-6 w-6" />
                  </span>
                </div>
              ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
