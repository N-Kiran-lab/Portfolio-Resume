export default function Badge({ plain, accent }: { plain: string; accent: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-amber px-5 py-2 font-display text-sm tracking-wide text-fg">
      <span>{plain}</span>
      <span className="font-bold">{accent}</span>
    </span>
  );
}
