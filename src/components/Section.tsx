export default function Section({ id, title, intro, children }: {
  id: string; title: string; intro?: string; tone?: "white" | "soft"; children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id={`${id}-title`} className="font-display text-3xl font-bold text-fg sm:text-4xl">{title}</h2>
        <div className="mt-3 h-1 w-14 rounded bg-gradient-to-r from-accent to-accent-soft" />
        {intro && <p className="mt-4 max-w-2xl text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
