"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/resume";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
    if (pathname !== "/") { setActive(pathname.startsWith("/resume") ? "resume" : ""); return; }
    const ids = navItems.filter((n) => n.href.startsWith("/#")).map((n) => n.id);
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? "bg-navy-950/95 shadow-lg backdrop-blur" : "bg-navy-950/60 backdrop-blur-sm"}`}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Link href="/#home" className="font-display text-lg font-bold text-white">Usama Waheed</Link>
        <ul className="hidden items-center gap-1 xl:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <Link href={n.href} aria-current={active === n.id ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors ${active === n.id ? "bg-accent text-white" : "text-slate-200 hover:bg-white/10"}`}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <button type="button" className="rounded p-2 text-white xl:hidden" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 px-5 pb-4 xl:hidden">
          {navItems.map((n) => (
            <li key={n.id}>
              <Link href={n.href} onClick={() => setOpen(false)} aria-current={active === n.id ? "page" : undefined}
                className={`block rounded px-3 py-3 ${active === n.id ? "bg-accent text-white" : "text-slate-200"}`}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
