import { GraduationCap, Users } from "lucide-react";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" title="Education" >
      <div className="max-w-3xl rounded-2xl border border-line bg-card p-7">
        <GraduationCap className="text-brand" size={30} aria-hidden />
        <h3 className="mt-3 text-xl font-semibold text-fg">Bachelor of Software Engineering</h3>
        <p className="text-brand">National University of Technology (NUTECH)</p>
        <p className="text-muted">Islamabad, Pakistan · September 2025 – September 2029 (Expected) · Grade: A</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {["Programming Club", "AWS Student Builder Group"].map((c) => (
            <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-chip px-3 py-1.5 text-sm text-body"><Users size={14} aria-hidden /> {c}</span>
          ))}
        </div>
      </div>
    </Section>
  );
}
