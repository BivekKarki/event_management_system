"use client";
import { useEffect, useRef, useState } from "react";
export function StatusBadge({ status }: { status: string }) {
  const m: Record<string,string> = { Published:"bg-teal/10 text-teal-deep ring-teal/20", Draft:"bg-slate-100 text-slate-500 ring-slate-200", "Sold Out":"bg-amber/10 text-amber-700 ring-amber/30", Completed:"bg-indigo-50 text-indigo-600 ring-indigo-200" };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${m[status] ?? "bg-slate-100 text-slate-600 ring-slate-200"}`}><span className="h-1.5 w-1.5 rounded-full bg-current opacity-70"/>{status}</span>;
}
export function CountUp({ value, prefix="", suffix="" }: { value: number; prefix?: string; suffix?: string }) {
  const [d, setD] = useState(0); const r = useRef(false);
  useEffect(() => { if (r.current) return; r.current = true; const s = performance.now(); const t = (n: number) => { const p = Math.min((n-s)/1100,1); setD(Math.round(value*(1-Math.pow(1-p,3)))); if (p<1) requestAnimationFrame(t); }; requestAnimationFrame(t); }, [value]);
  return <span className="tabular">{prefix}{d.toLocaleString()}{suffix}</span>;
}
export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  return <div className="fixed bottom-6 right-6 z-50 animate-fade-up rounded-xl bg-ink-900 px-5 py-3 text-sm font-semibold text-white shadow-lift">{message}</div>;
}
