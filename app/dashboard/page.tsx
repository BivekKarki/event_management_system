"use client";
import Link from "next/link";
import Shell from "@/components/Shell";
import { StatusBadge, CountUp } from "@/components/UI";
import { useStore } from "@/lib/store";
import { TrendingUp, TrendingDown, ArrowUpRight, CalendarDays, CheckCircle2 } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from "recharts";
const fmt = (s: string) => s === "sold_out" ? "Sold Out" : s.charAt(0).toUpperCase() + s.slice(1);
export default function DashboardPage() {
  const { user, events, attendees } = useStore();
  const totalSold = events.reduce((s, e) => s + e.ticketTypes.reduce((ss, t) => ss + t.sold, 0), 0);
  const revenue = events.reduce((s, e) => s + e.ticketTypes.reduce((ss, t) => ss + t.sold * t.price, 0), 0);
  const checked = attendees.filter((a) => a.checkedIn).length;
  const rate = attendees.length ? Math.round((checked / attendees.length) * 100) : 0;
  const active = events.filter((e) => e.status === "published" || e.status === "sold_out").length;
  const stats = [
    { label:"Active Events", value:active, delta:"+3", up:true },
    { label:"Tickets Sold", value:totalSold, delta:"+12.4%", up:true },
    { label:"Revenue", value:revenue, prefix:"$", delta:"+8.1%", up:true },
    { label:"Check-In Rate", value:rate, suffix:"%", delta:rate>80?"+":"", up:rate>60 },
  ];
  const salesData = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i) => ({ day:d, sales:300+i*90+Math.floor(Math.random()*100), checkins:180+i*80+Math.floor(Math.random()*60) }));
  const channels = [{name:"Direct",value:42,color:"#14B8A6"},{name:"Social",value:28,color:"#F59E0B"},{name:"Email",value:18,color:"#6366F1"},{name:"Partner",value:12,color:"#94A3B8"}];
  const upcoming = events.filter((e) => e.status !== "completed").slice(0, 4);
  return (
    <Shell title="Dashboard" crumb="Overview">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div><p className="font-display text-xl font-medium text-ink-700">Good morning, {user?.name?.split(" ")[0]} 👋</p><p className="text-sm text-ink-500">Here&apos;s what&apos;s happening across your events.</p></div>
        <Link href="/events/create" className="flex items-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white shadow-card hover:scale-[1.02] transition-transform"><CalendarDays size={16}/> New Event</Link>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s,i) => (
          <div key={s.label} style={{animationDelay:`${i*80}ms`}} className="animate-fade-up rounded-2xl border border-cardline bg-white p-5 shadow-card hover:shadow-lift transition-shadow">
            <div className="flex items-start justify-between"><p className="text-sm font-medium text-ink-500">{s.label}</p><span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${s.up?"bg-teal/10 text-teal-deep":"bg-rose-50 text-rose-500"}`}>{s.up?<TrendingUp size={12}/>:<TrendingDown size={12}/>}{s.delta}</span></div>
            <p className="mt-3 font-display text-3xl font-semibold text-ink-800"><CountUp value={s.value} prefix={(s as {prefix?:string}).prefix??""} suffix={(s as {suffix?:string}).suffix??"" }/></p>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-paper"><div className={`h-full rounded-full ${s.up?"bg-teal":"bg-amber"}`} style={{width:`${60+i*10}%`}}/></div>
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="animate-fade-up rounded-2xl border border-cardline bg-white p-5 shadow-card lg:col-span-2">
          <div className="mb-4 flex items-center justify-between"><div><h3 className="font-display text-lg font-semibold text-ink-800">Sales & Check-ins</h3><p className="text-xs text-ink-500">This week</p></div><div className="flex items-center gap-4 text-xs"><span className="flex items-center gap-1.5 text-ink-600"><span className="h-2.5 w-2.5 rounded-full bg-teal"/> Sales</span><span className="flex items-center gap-1.5 text-ink-600"><span className="h-2.5 w-2.5 rounded-full bg-amber"/> Check-ins</span></div></div>
          <div className="h-60"><ResponsiveContainer width="100%" height="100%"><AreaChart data={salesData} margin={{left:-18,right:6,top:6}}><defs><linearGradient id="gT" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#14B8A6" stopOpacity={0.35}/><stop offset="100%" stopColor="#14B8A6" stopOpacity={0}/></linearGradient><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F59E0B" stopOpacity={0.3}/><stop offset="100%" stopColor="#F59E0B" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#EEF1F5" vertical={false}/><XAxis dataKey="day" tick={{fontSize:12,fill:"#7A8699"}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:12,fill:"#7A8699"}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{borderRadius:12,border:"1px solid #E7EAF0",fontSize:13}}/><Area type="monotone" dataKey="sales" stroke="#14B8A6" strokeWidth={2.5} fill="url(#gT)"/><Area type="monotone" dataKey="checkins" stroke="#F59E0B" strokeWidth={2.5} fill="url(#gA)"/></AreaChart></ResponsiveContainer></div>
        </div>
        <div className="animate-fade-up rounded-2xl border border-cardline bg-white p-5 shadow-card">
          <h3 className="font-display text-lg font-semibold text-ink-800">Sales Channels</h3>
          <div className="relative mx-auto mt-2 h-44 w-44"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={channels} dataKey="value" innerRadius={52} outerRadius={76} paddingAngle={3} stroke="none">{channels.map((c)=><Cell key={c.name} fill={c.color}/>)}</Pie><Tooltip contentStyle={{borderRadius:12,border:"1px solid #E7EAF0",fontSize:13}}/></PieChart></ResponsiveContainer><div className="pointer-events-none absolute inset-0 grid place-items-center"><div className="text-center"><p className="font-display text-2xl font-bold text-ink-800">100%</p><p className="text-[11px] text-ink-500">Total</p></div></div></div>
          <div className="mt-3 space-y-1.5">{channels.map((c)=>(<div key={c.name} className="flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-ink-600"><span className="h-2.5 w-2.5 rounded-full" style={{background:c.color}}/>{c.name}</span><span className="font-semibold text-ink-800">{c.value}%</span></div>))}</div>
        </div>
      </div>
      <div className="mt-5 animate-fade-up rounded-2xl border border-cardline bg-white shadow-card">
        <div className="flex items-center justify-between border-b border-cardline px-5 py-4"><h3 className="font-display text-lg font-semibold text-ink-800">Upcoming Events</h3><Link href="/events" className="flex items-center gap-1 text-sm font-semibold text-teal-deep hover:underline">View all <ArrowUpRight size={14}/></Link></div>
        <div className="divide-y divide-cardline">
          {upcoming.map((e)=>{const sold=e.ticketTypes.reduce((s,t)=>s+t.sold,0); const pct=e.capacity?Math.round((sold/e.capacity)*100):0; return (
            <Link key={e.id} href="/events" className="flex items-center gap-4 px-5 py-3.5 hover:bg-paper transition-colors">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl font-display text-sm font-semibold text-white" style={{background:e.color}}>{e.date.split("-")[2]}</div>
              <div className="min-w-0 flex-1"><p className="truncate font-semibold text-ink-800">{e.title}</p><p className="truncate text-xs text-ink-500">{e.venue}</p></div>
              <div className="hidden w-40 sm:block"><div className="mb-1 flex justify-between text-[11px] text-ink-500"><span>{sold}/{e.capacity}</span><span className="font-semibold">{pct}%</span></div><div className="h-1.5 w-full overflow-hidden rounded-full bg-paper"><div className="h-full rounded-full bg-gradient-to-r from-teal to-teal-soft" style={{width:`${pct}%`}}/></div></div>
              <StatusBadge status={fmt(e.status)}/>
            </Link>
          );})}
        </div>
      </div>
    </Shell>
  );
}
