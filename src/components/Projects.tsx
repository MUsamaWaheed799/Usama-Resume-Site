import { Github, Trophy } from "lucide-react";
import Section from "./Section";
import { projects, smallProjects } from "@/data/resume";

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" tone="soft">
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
            {p.badge && <p className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900"><Trophy size={13} aria-hidden /> {p.badge}</p>}
            <h3 className="font-display text-2xl font-bold text-navy-900">{p.title}</h3>
            <p className="text-sm text-accent">{p.subtitle}</p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-700">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-800">{t}</li>)}</ul>
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-6 font-medium text-navy-800 hover:text-accent">
                <Github size={18} aria-hidden /> View on GitHub
              </a>
            )}
          </article>
        ))}
      </div>
      <h3 className="mt-14 font-display text-2xl font-bold text-navy-900">Additional projects</h3>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {smallProjects.map((p) => (
          <article key={p.title} className="rounded-2xl border border-navy-100 bg-white p-5">
            <h4 className="font-semibold text-navy-900">{p.title}</h4>
            <p className="text-sm text-accent">{p.tech}</p>
            <p className="mt-2 text-sm text-slate-700">{p.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
