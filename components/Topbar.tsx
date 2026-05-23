"use client";
import { Bell, Search, ChevronRight } from "lucide-react";
export default function Topbar({ title, crumb }: { title: string; crumb?: string }) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-cardline bg-paper/80 px-8 py-4 backdrop-blur-xl">
      <div className="flex-1">
        <div className="flex items-center gap-1.5 text-xs text-ink-500"><span>Workspace</span><ChevronRight size={12}/><span className="font-semibold text-teal-deep">{crumb ?? title}</span></div>
        <h1 className="font-display text-2xl font-semibold text-ink-800">{title}</h1>
      </div>
      <div className="relative hidden md:block"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500"/><input placeholder="Search…" className="w-56 rounded-xl border border-cardline bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/15"/></div>
      <button className="relative grid h-10 w-10 place-items-center rounded-xl border border-cardline bg-white text-ink-600 hover:border-teal hover:text-teal-deep"><Bell size={18}/><span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-amber ring-2 ring-white"/></button>
    </header>
  );
}
