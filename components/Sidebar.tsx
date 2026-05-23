"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NAV } from "@/lib/nav";
import { useStore } from "@/lib/store";
import { CalendarPlus, LogOut, Sparkles } from "lucide-react";
export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useStore();
  const items = NAV.filter((n) => !n.roles || n.roles.includes(user?.role ?? ""));
  return (
    <aside className="grain relative flex w-[240px] shrink-0 flex-col bg-ink-900 text-slate-300 overflow-y-auto">
      <div className="flex items-center gap-2.5 px-5 pb-4 pt-6">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-teal text-ink-900 shadow-lift"><Sparkles size={18} strokeWidth={2.5}/></div>
        <div className="leading-tight"><p className="font-display text-lg font-semibold text-white">EventHub</p><p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">Console</p></div>
      </div>
      <div className="px-3 pb-2"><Link href="/events/create" className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-teal to-teal-deep px-4 py-2.5 text-sm font-semibold text-white shadow-lift transition-transform hover:scale-[1.02]"><CalendarPlus size={16}/>Create Event</Link></div>
      <nav className="mt-2 flex-1 space-y-0.5 px-2">
        <p className="px-3 pb-1.5 pt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">Workspace</p>
        {items.map((item) => {
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (<Link key={item.href} href={item.href} className={`group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all ${active ? "bg-ink-700 text-white shadow-card" : "text-slate-400 hover:bg-ink-800 hover:text-slate-100"}`}>
            {active && <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-teal"/>}
            <Icon size={17} className={active ? "text-teal-soft" : "text-slate-500 group-hover:text-slate-300"}/><span className="font-medium">{item.label}</span>
          </Link>);
        })}
      </nav>
      <div className="border-t border-ink-700 px-3 py-3">
        <div className="flex items-center gap-3 px-2">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-amber to-amber-soft text-sm font-bold text-ink-900">{user?.name.split(" ").map((n)=>n[0]).join("") ?? "?"}</div>
          <div className="min-w-0 flex-1 leading-tight"><p className="truncate text-sm font-semibold text-white">{user?.name}</p><p className="truncate text-xs text-slate-500 capitalize">{user?.role}</p></div>
          <button onClick={()=>{logout();router.push("/");}} title="Log out" className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-ink-800 hover:text-amber"><LogOut size={16}/></button>
        </div>
      </div>
    </aside>
  );
}
