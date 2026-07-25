const words = [
  "Full-Stack Development",
  "React & TypeScript",
  "System Design",
  "API Architecture",
  "Cloud & DevOps",
  "Clean Code",
];

export default function Marquee() {
  const loop = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-line bg-surface py-5">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {loop.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-2xl tracking-tight text-muted"
          >
            {w}
            <span className="text-lime">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
