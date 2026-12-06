import { Briefcase } from "lucide-react";
import Section from "./Section";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <Section id="experience" title="Professional experience" >
      <ol className="relative ml-4 border-l-2 border-accent/30">
        {experience.map((e) => (
          <li key={e.role} className="relative mb-10 pl-8 last:mb-0">
            <span className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-fg text-page ring-4 ring-page"><Briefcase size={15} aria-hidden /></span>
            <div className="rounded-2xl border border-line bg-card p-6 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-fg">{e.role}</h3>
                <span className="rounded-full bg-chip px-3 py-1 text-sm font-medium text-body">{e.period}</span>
              </div>
              <p className="mt-1 text-brand">{e.company}</p>
              <p className="text-sm text-muted">{e.type} · {e.location}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-body">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <ul className="mt-5 flex flex-wrap gap-2">{e.tags.map((t) => <li key={t} className="rounded-full bg-chip px-3 py-1 text-xs font-medium text-body">{t}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
