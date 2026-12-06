export default function Section({ id, title, intro, tone = "white", children }: {
  id: string; title: string; intro?: string; tone?: "white" | "soft"; children: React.ReactNode;
}) {
  const bg = tone === "soft" ? "bg-gradient-to-b from-navy-50 via-white to-navy-50" : "bg-white";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${bg} py-20 sm:py-24`}>
      <div className="mx-auto max-w-6xl px-5">
        <h2 id={`${id}-title`} className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">{title}</h2>
        <div className="mt-3 h-1 w-14 rounded bg-gradient-to-r from-accent to-accent-soft" />
        {intro && <p className="mt-4 max-w-2xl text-slate-600">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
