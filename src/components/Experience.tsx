import { Briefcase } from "lucide-react";
import Section from "./Section";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <Section id="experience" title="Professional experience" tone="soft">
      <ol className="relative ml-4 border-l-2 border-accent/30">
        {experience.map((e) => (
          <li key={e.role} className="relative mb-10 pl-8 last:mb-0">
            <span className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-white ring-4 ring-white"><Briefcase size={15} aria-hidden /></span>
            <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-navy-900">{e.role}</h3>
                <span className="rounded-full bg-navy-50 px-3 py-1 text-sm font-medium text-navy-700">{e.period}</span>
              </div>
              <p className="mt-1 text-accent">{e.company}</p>
              <p className="text-sm text-slate-500">{e.type} · {e.location}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <ul className="mt-5 flex flex-wrap gap-2">{e.tags.map((t) => <li key={t} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy-800">{t}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
