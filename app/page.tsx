"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { Sparkles, Mail, Lock, ArrowRight, CalendarDays, Ticket, BarChart3 } from "lucide-react";
export default function LoginPage() {
  const router = useRouter();
  const { login } = useStore();
  const [email, setEmail] = useState("john@eventhub.io");
  const [password, setPassword] = useState("demo1234");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    if (!login(email, password)) { setError("Invalid credentials. Try one of the demo accounts below."); return; }
    setLoading(true); setTimeout(() => router.push("/dashboard"), 500);
  };
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
      <div className="grain relative hidden flex-col justify-between overflow-hidden bg-ink-900 p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-teal/20 blur-3xl"/>
        <div className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-amber/20 blur-3xl"/>
        <div className="relative flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-teal text-ink-900 shadow-lift"><Sparkles size={22} strokeWidth={2.5}/></div><span className="font-display text-2xl font-semibold">EventHub</span></div>
        <div className="relative max-w-md">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-teal-soft">Event Management System</p>
          <h1 className="font-display text-5xl font-semibold leading-[1.05]">Plan, sell, and run every event from one console.</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-400">From ticketing and check-in to live analytics — the whole lifecycle in a single workspace.</p>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {[{i:CalendarDays,l:"Events"},{i:Ticket,l:"Ticketing"},{i:BarChart3,l:"Analytics"}].map((f)=>(
              <div key={f.l} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"><f.i size={20} className="mb-2 text-teal-soft"/><p className="text-sm font-medium text-slate-200">{f.l}</p></div>
            ))}
          </div>
        </div>
        <p className="relative text-sm text-slate-500">© 2026 EventHub</p>
      </div>
      <div className="flex items-center justify-center bg-paper px-6 py-12">
        <div className="w-full max-w-sm animate-fade-up">
          <h2 className="font-display text-3xl font-semibold text-ink-800">Welcome back</h2>
          <p className="mt-1.5 text-ink-500">Sign in to your console.</p>
          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div><label className="mb-1.5 block text-sm font-medium text-ink-600">Email</label><div className="relative"><Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500"/><input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full rounded-xl border border-cardline bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/15"/></div></div>
            <div><label className="mb-1.5 block text-sm font-medium text-ink-600">Password</label><div className="relative"><Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500"/><input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full rounded-xl border border-cardline bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/15"/></div></div>
            <button type="submit" disabled={loading} className="group flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 py-3 text-sm font-semibold text-white hover:bg-ink-800 disabled:opacity-70">{loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"/> : <>Sign In <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform"/></>}</button>
          </form>
          {error && <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</div>}
          <div className="mt-5 rounded-xl border border-teal/20 bg-teal/[0.04] px-4 py-3 text-xs text-ink-700 space-y-1">
            <p className="font-semibold uppercase tracking-wide text-teal-deep mb-1">Demo accounts</p>
            <p><span className="font-mono">admin@eventhub.io</span> / <span className="font-mono">admin123</span> <span className="text-ink-500">(Admin)</span></p>
            <p><span className="font-mono">john@eventhub.io</span> / <span className="font-mono">demo1234</span> <span className="text-ink-500">(Organizer)</span></p>
            <p><span className="font-mono">jane@email.com</span> / <span className="font-mono">attendee</span> <span className="text-ink-500">(Attendee)</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
