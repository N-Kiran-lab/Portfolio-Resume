export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div className="animate-blob absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-violet/20 blur-[120px]" />
      <div className="animate-blob absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-lime/10 blur-[120px] [animation-delay:-8s]" />
      <div className="animate-blob absolute bottom-0 left-1/4 h-[24rem] w-[24rem] rounded-full bg-cyan/10 blur-[120px] [animation-delay:-4s]" />
      <div className="noise absolute inset-0 opacity-[0.03] mix-blend-overlay" />
    </div>
  );
}
