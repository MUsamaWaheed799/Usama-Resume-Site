"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Medal, Trophy, X, ZoomIn } from "lucide-react";
import Section from "./Section";

export default function Achievements() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const trigger = triggerRef.current;
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; trigger?.focus(); };
  }, [open]);

  return (
    <Section id="achievements" title="Achievements and hackathons">
      <div className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 p-7 text-white">
          <Trophy className="text-amber-300" size={32} aria-hidden />
          <h3 className="mt-4 font-display text-2xl font-bold">Build with Gemma Hackathon</h3>
          <p className="text-accent-soft">NUTECH Islamabad (2026)</p>
          <p className="mt-3 inline-block rounded-full bg-amber-300 px-3 py-1 text-sm font-semibold text-navy-950">Winner</p>
          <p className="mt-4 text-slate-200">Project: AquaX AI. Developed an AI-powered smart irrigation advisory platform using FastAPI and Google&apos;s Gemma LLM.</p>
        </article>
        <article className="rounded-2xl border border-navy-100 bg-navy-50/60 p-7">
          <Medal className="text-accent" size={32} aria-hidden />
          <h3 className="mt-4 font-display text-2xl font-bold text-navy-900">Web Development Hackathon, NaSCoN&apos;26</h3>
          <p className="text-slate-600">FAST-NUCES Islamabad · October 16–18, 2026</p>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-slate-700">
            <li>Team 55, 8th position</li>
            <li>Competitive 7-hour hackathon</li>
            <li>Developed an AI-powered CRM application for businesses</li>
            <li>Certificate of Participation</li>
          </ul>
          <button ref={triggerRef} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog"
            className="group relative mt-5 block w-full overflow-hidden rounded-xl border border-navy-100 bg-white text-left">
            <Image src="/images/nascon-certificate.jpg" alt="NaSCoN'26 Certificate of Participation awarded to Muhammad Usama Waheed" width={720} height={556} sizes="(max-width: 1024px) 90vw, 520px" className="h-auto w-full" />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-navy-900/90 px-3 py-1.5 text-xs text-white"><ZoomIn size={14} aria-hidden /> Click to enlarge</span>
          </button>
        </article>
      </div>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="NaSCoN'26 certificate preview" className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/90 p-4" onClick={() => setOpen(false)}>
          <button ref={closeRef} type="button" aria-label="Close preview" onClick={() => setOpen(false)} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"><X size={24} /></button>
          <Image src="/images/nascon-certificate.jpg" alt="NaSCoN'26 Certificate of Participation, enlarged" width={720} height={556} sizes="95vw" onClick={(e) => e.stopPropagation()} className="h-auto max-h-[90vh] w-auto max-w-[95vw] rounded-lg object-contain" />
        </div>
      )}
    </Section>
  );
}
