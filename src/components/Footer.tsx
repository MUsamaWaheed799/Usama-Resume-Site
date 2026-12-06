import { profile } from "@/data/resume";

export default function Footer() {
  return (
    <footer className="bg-navy-950 py-8 text-center text-sm text-slate-400">
      <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  );
}
