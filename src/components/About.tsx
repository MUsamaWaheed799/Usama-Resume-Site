import { Brain, Database, LayoutTemplate, Search, Server, Smartphone, Sparkles } from "lucide-react";
import Section from "./Section";
import { focusAreas, summary } from "@/data/resume";

const icons = { layout: LayoutTemplate, sparkles: Sparkles, search: Search, server: Server, brain: Brain, smartphone: Smartphone, database: Database };

export default function About() {
  return (
    <Section id="about" title="About me">
      <p className="max-w-3xl text-lg leading-8 text-slate-700">{summary}</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {focusAreas.map((f) => {
          const Icon = icons[f.icon as keyof typeof icons];
          return (
            <li key={f.title} className="rounded-2xl border border-navy-100 bg-navy-50/60 p-5">
              <Icon className="text-accent" size={24} aria-hidden />
              <h3 className="mt-3 font-semibold text-navy-900">{f.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{f.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
