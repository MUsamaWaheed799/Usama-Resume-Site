import { GraduationCap, Users } from "lucide-react";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" title="Education" tone="soft">
      <div className="max-w-3xl rounded-2xl border border-navy-100 bg-white p-7">
        <GraduationCap className="text-accent" size={30} aria-hidden />
        <h3 className="mt-3 text-xl font-semibold text-navy-900">Bachelor of Software Engineering</h3>
        <p className="text-accent">National University of Technology (NUTECH)</p>
        <p className="text-slate-600">Islamabad, Pakistan · September 2025 – September 2029 (Expected) · Grade: A</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {["Programming Club", "AWS Student Builder Group"].map((c) => (
            <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1.5 text-sm text-navy-800"><Users size={14} aria-hidden /> {c}</span>
          ))}
        </div>
      </div>
    </Section>
  );
}
