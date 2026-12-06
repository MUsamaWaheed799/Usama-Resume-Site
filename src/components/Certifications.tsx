import { Award } from "lucide-react";
import Section from "./Section";
import { certifications } from "@/data/resume";

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="grid gap-5 sm:grid-cols-2">
        {certifications.map((c) => (
          <li key={c.title} className="flex gap-4 rounded-2xl border border-navy-100 p-5">
            <Award className="mt-1 shrink-0 text-accent" size={28} aria-hidden />
            <div>
              <h3 className="font-semibold text-navy-900">{c.title}</h3>
              <p className="text-slate-600">{c.issuer} · {c.date}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
