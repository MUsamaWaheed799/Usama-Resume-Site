import Section from "./Section";
import { skills } from "@/data/resume";

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.title} className="rounded-2xl border border-line p-6">
            <h3 className="font-semibold text-fg">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((i) => <li key={i} className="rounded-lg bg-fg px-3 py-1.5 text-sm text-page">{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
