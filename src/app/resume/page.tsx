import type { Metadata } from "next";
import ResumeViewer from "@/components/ResumeViewer";

export const metadata: Metadata = {
  title: "Resume | Muhammad Usama Waheed",
  description: "View, download, or print the CV of Muhammad Usama Waheed, Frontend AI Engineer.",
};

export default function ResumePage() {
  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-5xl px-4">
        <h1 className="font-display text-3xl font-bold text-fg sm:text-4xl">Resume</h1>
        <p className="mt-2 text-muted">Muhammad Usama Waheed, Frontend AI Engineer</p>
        <ResumeViewer />
      </div>
    </div>
  );
}
