import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  title,
  eyebrow,
}: {
  index: string;
  title: string;
  eyebrow: string;
}) {
  return (
    <Reveal>
      <div className="mb-14 flex items-end justify-between gap-6 border-b border-line pb-6">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-lime">
            {eyebrow}
          </p>
          <h2 className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
            {title}
          </h2>
        </div>
        <span className="font-mono text-sm text-muted">{index}</span>
      </div>
    </Reveal>
  );
}
