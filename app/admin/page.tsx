"use client";
import Shell from "@/components/Shell";
import { useStore } from "@/lib/store";
import { Users, CalendarDays, Ticket, ShieldCheck, TrendingUp } from "lucide-react";
export default function AdminPage() {
  const { events, attendees } = useStore();
  const totalSold = events.reduce((s,e)=>s+e.ticketTypes.reduce((ss,t)=>ss+t.sold,0),0);
  const revenue = events.reduce((s,e)=>s+e.ticketTypes.reduce((ss,t)=>ss+t.sold*t.price,0),0);
  const cards = [
    { icon:CalendarDays, label:"Total Events", value:events.length, color:"bg-teal/10 text-teal-deep" },
    { icon:Users, label:"Total Attendees", value:attendees.length, color:"bg-amber/10 text-amber-700" },
    { icon:Ticket, label:"Tickets Sold", value:totalSold, color:"bg-indigo-50 text-indigo-600" },
    { icon:TrendingUp, label:"Total Revenue", value:`$${revenue.toLocaleString()}`, color:"bg-emerald-50 text-emerald-700" },
  ];
  const users = [
    { name:"Bivek Karki", email:"bivek@eventora.io", role:"Organizer", status:"Active" },
    { name:"Jane Smith", email:"jane@eventora.io", role:"Attendee", status:"Active" },
    { name:"Admin User", email:"admin@eventora.io", role:"Admin", status:"Active" },
  ];
  return (
    <Shell title="Admin Panel" crumb="Administration">
      <div className="mb-1 flex items-center gap-2 text-sm text-ink-500"><ShieldCheck size={16} className="text-teal-deep"/> Admin-only view — manage platform users and see system-wide metrics.</div>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c,i)=>(<div key={c.label} style={{animationDelay:`${i*80}ms`}} className="animate-fade-up flex items-center gap-4 rounded-2xl border border-cardline bg-white p-5 shadow-card"><div className={`grid h-12 w-12 place-items-center rounded-xl ${c.color}`}><c.icon size={22}/></div><div><p className="text-sm text-ink-500">{c.label}</p><p className="font-display text-2xl font-semibold text-ink-800">{typeof c.value==="number"?c.value.toLocaleString():c.value}</p></div></div>))}
      </div>
      <div className="mt-5 overflow-hidden rounded-2xl border border-cardline bg-white shadow-card">
        <div className="border-b border-cardline px-5 py-4"><h3 className="font-display text-lg font-semibold text-ink-800">Platform Users</h3></div>
        <table className="w-full text-sm"><thead><tr className="border-b border-cardline bg-paper/60 text-left text-xs uppercase tracking-wide text-ink-500"><th className="px-5 py-3 font-semibold">User</th><th className="px-5 py-3 font-semibold">Role</th><th className="px-5 py-3 font-semibold">Status</th><th className="px-5 py-3 font-semibold">Actions</th></tr></thead>
        <tbody className="divide-y divide-cardline">{users.map((u)=>(
          <tr key={u.email} className="hover:bg-paper transition-colors"><td className="px-5 py-3.5"><p className="font-semibold text-ink-800">{u.name}</p><p className="text-xs text-ink-500">{u.email}</p></td><td className="px-5 py-3.5"><span className="rounded-md bg-ink-900/[0.05] px-2 py-0.5 text-xs font-semibold text-ink-700">{u.role}</span></td><td className="px-5 py-3.5"><span className="rounded-full bg-teal/10 px-2.5 py-1 text-xs font-semibold text-teal-deep">{u.status}</span></td><td className="px-5 py-3.5"><button className="text-xs font-semibold text-teal-deep hover:underline">Edit</button></td></tr>
        ))}</tbody></table>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {events.map((e)=>{const sold=e.ticketTypes.reduce((s,t)=>s+t.sold,0); return (
          <div key={e.id} className="rounded-2xl border border-cardline bg-white p-4 shadow-card">
            <div className="flex items-center gap-3 mb-2"><span className="h-3 w-3 rounded-full" style={{background:e.color}}/><p className="font-semibold text-ink-800">{e.title}</p><span className="ml-auto rounded-full bg-ink-900/[0.05] px-2 py-0.5 text-xs font-semibold text-ink-600 capitalize">{e.status.replace("_"," ")}</span></div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs"><div className="rounded-lg bg-paper p-2"><p className="font-display text-lg font-bold text-ink-800">{sold}</p><p className="text-ink-500">Sold</p></div><div className="rounded-lg bg-paper p-2"><p className="font-display text-lg font-bold text-ink-800">{e.capacity}</p><p className="text-ink-500">Capacity</p></div><div className="rounded-lg bg-paper p-2"><p className="font-display text-lg font-bold text-ink-800">${e.ticketTypes.reduce((s,t)=>s+t.sold*t.price,0).toLocaleString()}</p><p className="text-ink-500">Revenue</p></div></div>
          </div>
        );})}
      </div>
    </Shell>
  );
}
