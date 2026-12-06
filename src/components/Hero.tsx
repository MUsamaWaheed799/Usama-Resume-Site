import Image from "next/image";
import Link from "next/link";
import { Download, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile, RESUME_PDF } from "@/data/resume";

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-24">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.3fr_1fr]">
        <div className="hero-rise order-2 md:order-1">
          <p className="flex items-center gap-2 text-sm text-brand"><MapPin size={16} aria-hidden /> {profile.location}</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-fg sm:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-xl text-brand sm:text-2xl">Frontend AI Engineer <span className="text-muted">|</span> Software Engineering Student</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/resume" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-white shadow-lg shadow-accent/30 hover:bg-blue-500"><FileText size={18} aria-hidden /> View Resume</Link>
            <a href={RESUME_PDF} download className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-medium text-fg hover:bg-card"><Download size={18} aria-hidden /> Download CV</a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-medium text-fg hover:bg-card"><Mail size={18} aria-hidden /> Contact Me</a>
          </div>
          <div className="mt-6 flex gap-3">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-full bg-card p-3 text-fg hover:bg-chip"><Linkedin size={20} /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-full bg-card p-3 text-fg hover:bg-chip"><Github size={20} /></a>
          </div>
        </div>
        <div className="order-1 mx-auto md:order-2">
          <div className="rounded-[2rem] bg-gradient-to-br from-accent to-accent-soft p-1.5 shadow-2xl shadow-accent/30">
            <Image src="/images/profile.jpg" alt="Portrait of Muhammad Usama Waheed" width={1166} height={1349} priority sizes="(max-width: 768px) 70vw, 380px"
              className="h-auto w-64 rounded-[1.7rem] object-cover sm:w-80" />
          </div>
        </div>
      </div>
    </section>
  );
}
