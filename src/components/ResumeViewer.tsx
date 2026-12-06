"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { ChevronLeft, ChevronRight, Download, ExternalLink, Minus, Plus, Printer } from "lucide-react";
import { RESUME_PDF } from "@/data/resume";

function PageCanvas({ doc, num, width }: { doc: PDFDocumentProxy; num: number; width: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let dead = false;
    let task: { cancel: () => void; promise: Promise<unknown> } | null = null;
    (async () => {
      const page = await doc.getPage(num);
      if (dead || !ref.current) return;
      const base = page.getViewport({ scale: 1 });
      const scale = width / base.width;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const vp = page.getViewport({ scale: scale * dpr });
      const canvas = ref.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.width = vp.width;
      canvas.height = vp.height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${vp.height / dpr}px`;
      task = page.render({ canvasContext: ctx, viewport: vp });
      try { await task.promise; } catch { /* cancelled */ }
    })();
    return () => { dead = true; task?.cancel(); };
  }, [doc, num, width]);
  return <canvas ref={ref} role="img" aria-label={`Resume page ${num}`} className="mx-auto bg-white shadow-xl" />;
}

export default function ResumeViewer() {
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [boxWidth, setBoxWidth] = useState(0);
  const [current, setCurrent] = useState(1);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const w = Promise as unknown as { withResolvers?: unknown };
        if (!w.withResolvers) {
          (Promise as unknown as { withResolvers: () => unknown }).withResolvers = function () {
            let resolve!: (v: unknown) => void, reject!: (r?: unknown) => void;
            const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
            return { promise, resolve, reject };
          };
        }
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const d = await pdfjs.getDocument(RESUME_PDF).promise;
        if (!dead) setDoc(d);
      } catch {
        if (!dead) setFailed(true);
      }
    })();
    return () => { dead = true; };
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxWidth(el.clientWidth));
    ro.observe(el);
    setBoxWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const pageWidth = Math.max(200, Math.min(boxWidth - 24, 820)) * zoom;
  const total = doc?.numPages ?? 0;

  const goTo = useCallback((n: number) => {
    const el = box.current?.querySelector<HTMLElement>(`[data-page="${n}"]`);
    if (el && box.current) box.current.scrollTo({ top: el.offsetTop - 12, behavior: "smooth" });
  }, []);

  const onScroll = () => {
    const b = box.current; if (!b) return;
    const pages = Array.from(b.querySelectorAll<HTMLElement>("[data-page]"));
    let cur = 1;
    pages.forEach((p, i) => { if (p.offsetTop - 12 <= b.scrollTop + b.clientHeight * 0.35) cur = i + 1; });
    setCurrent(cur);
  };

  const print = () => {
    const f = document.createElement("iframe");
    f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
    f.src = RESUME_PDF;
    f.onload = () => {
      try { f.contentWindow?.focus(); f.contentWindow?.print(); }
      catch { window.open(RESUME_PDF, "_blank", "noopener"); }
    };
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 120000);
  };

  const btn = "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors";
  const icon = "inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-40";

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/10 p-3 text-white">
        <div className="flex flex-wrap items-center gap-2">
          <a href={RESUME_PDF} download className={`${btn} bg-accent hover:bg-blue-500`}><Download size={16} aria-hidden /> Download PDF</a>
          <button type="button" onClick={print} className={`${btn} bg-white/10 hover:bg-white/20`}><Printer size={16} aria-hidden /> Print Resume</button>
          <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" className={`${btn} bg-white/10 hover:bg-white/20`}><ExternalLink size={16} aria-hidden /> Open PDF</a>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label="Viewer controls">
          <button type="button" className={icon} aria-label="Previous page" disabled={current <= 1} onClick={() => goTo(current - 1)}><ChevronLeft size={18} /></button>
          <span className="min-w-[4.5rem] text-center text-sm" aria-live="polite">{total ? `${current} / ${total}` : "–"}</span>
          <button type="button" className={icon} aria-label="Next page" disabled={!total || current >= total} onClick={() => goTo(current + 1)}><ChevronRight size={18} /></button>
          <span className="mx-1 h-5 w-px bg-white/20" aria-hidden />
          <button type="button" className={icon} aria-label="Zoom out" disabled={zoom <= 0.5} onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))}><Minus size={18} /></button>
          <span className="min-w-[3rem] text-center text-sm">{Math.round(zoom * 100)}%</span>
          <button type="button" className={icon} aria-label="Zoom in" disabled={zoom >= 2.5} onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}><Plus size={18} /></button>
        </div>
      </div>

      <div ref={box} onScroll={onScroll} className="relative mt-4 h-[75vh] overflow-auto rounded-2xl bg-slate-300/90 p-3">
        {failed ? (
          <div className="mx-auto max-w-md rounded-xl bg-white p-6 text-center text-slate-800">
            <p className="font-semibold">The built-in viewer could not load in this browser.</p>
            <p className="mt-2 text-sm">You can still read the resume by opening or downloading the PDF.</p>
            <div className="mt-4 flex justify-center gap-3">
              <a className={`${btn} bg-navy-900 text-white`} href={RESUME_PDF} target="_blank" rel="noopener noreferrer">Open PDF</a>
              <a className={`${btn} bg-accent text-white`} href={RESUME_PDF} download>Download PDF</a>
            </div>
          </div>
        ) : !doc ? (
          <p className="py-20 text-center text-slate-700" role="status">Loading resume…</p>
        ) : (
          <div className="flex flex-col items-start gap-4" style={{ width: pageWidth }}>
            {Array.from({ length: doc.numPages }, (_, i) => (
              <div key={i} data-page={i + 1} className="mx-auto"><PageCanvas doc={doc} num={i + 1} width={pageWidth} /></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
