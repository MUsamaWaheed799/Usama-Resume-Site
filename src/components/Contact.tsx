import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/resume";

export default function Contact() {
  const items = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
    { icon: Linkedin, label: "LinkedIn", value: "muhammad-usama-waheed", href: profile.linkedin, ext: true },
    { icon: Github, label: "GitHub", value: "MUsamaWaheed799", href: profile.github, ext: true },
    { icon: MapPin, label: "Location", value: profile.location },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="contact-title" className="font-display text-3xl font-bold sm:text-4xl">Contact</h2>
        <p className="mt-3 max-w-xl text-slate-300">Open to internships and engineering roles. Email is the fastest way to reach me.</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, label, value, href, ext }) => {
            const inner = (<><Icon className="text-accent-soft" size={24} aria-hidden /><span><span className="block text-sm text-slate-300">{label}</span><span className="break-all font-medium">{value}</span></span></>);
            return (
              <li key={label}>
                {href ? (
                  <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 hover:bg-white/15">{inner}</a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-5">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <a href={`mailto:${profile.email}?subject=Opportunity%20for%20Muhammad%20Usama%20Waheed`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium hover:bg-blue-500"><Mail size={18} aria-hidden /> Send an email</a>
      </div>
    </section>
  );
}
