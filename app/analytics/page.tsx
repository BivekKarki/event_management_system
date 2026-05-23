"use client";
import Shell from "@/components/Shell"; import { useStore } from "@/lib/store"; import { TrendingUp, Users, DollarSign, Ticket } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Cell, PieChart, Pie } from "recharts";
export default function AnalyticsPage() {
  const { events, attendees, feedback, campaigns } = useStore();
  const totalSold = events.reduce((s,e)=>s+e.ticketTypes.reduce((ss,t)=>ss+t.sold,0),0);
  const revenue = events.reduce((s,e)=>s+e.ticketTypes.reduce((ss,t)=>ss+t.sold*t.price,0),0);
  const checked = attendees.filter((a)=>a.checkedIn).length;
  const avgRating = feedback.length?(feedback.reduce((s,f)=>s+f.rating,0)/feedback.length).toFixed(1):"—";
  const kpis = [{icon:Ticket,label:"Total Sold",value:totalSold.toLocaleString(),tint:"teal"},{icon:DollarSign,label:"Revenue",value:`$${revenue.toLocaleString()}`,tint:"amber"},{icon:Users,label:"Checked In",value:checked.toLocaleString(),tint:"indigo"},{icon:TrendingUp,label:"Avg Rating",value:avgRating,tint:"emerald"}];
  const evData = events.map((e)=>({name:e.title.length>18?e.title.slice(0,18)+"…":e.title, sold:e.ticketTypes.reduce((s,t)=>s+t.sold,0), revenue:e.ticketTypes.reduce((s,t)=>s+t.sold*t.price,0), color:e.color}));
  const channels = [{name:"Direct",value:42,color:"#14B8A6"},{name:"Social",value:28,color:"#F59E0B"},{name:"Email",value:18,color:"#6366F1"},{name:"Partner",value:12,color:"#94A3B8"}];
  const sentCampaigns = campaigns.filter((c)=>c.status==="sent");
  const totalOpens = sentCampaigns.reduce((s,c)=>s+c.opens,0);
  const totalClicks = sentCampaigns.reduce((s,c)=>s+c.clicks,0);
  const totalRecip = sentCampaigns.reduce((s,c)=>s+c.recipients,0);
  return (<Shell title="Analytics" crumb="Reports & Insights">
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{kpis.map((k,i)=>(<div key={k.label} style={{animationDelay:`${i*80}ms`}} className="animate-fade-up flex items-center gap-4 rounded-2xl border border-cardline bg-white p-5 shadow-card"><div className={`grid h-12 w-12 place-items-center rounded-xl ${k.tint==="teal"?"bg-teal/10 text-teal-deep":k.tint==="amber"?"bg-amber/10 text-amber-700":k.tint==="indigo"?"bg-indigo-50 text-indigo-600":"bg-emerald-50 text-emerald-700"}`}><k.icon size={22}/></div><div><p className="text-sm text-ink-500">{k.label}</p><p className="font-display text-2xl font-semibold text-ink-800">{k.value}</p></div></div>))}</div>
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div className="animate-fade-up rounded-2xl border border-cardline bg-white p-5 shadow-card lg:col-span-2"><h3 className="mb-4 font-display text-lg font-semibold text-ink-800">Revenue by Event</h3><div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={evData} margin={{left:-10,right:6}}><CartesianGrid strokeDasharray="3 3" stroke="#EEF1F5" vertical={false}/><XAxis dataKey="name" tick={{fontSize:11,fill:"#7A8699"}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:11,fill:"#7A8699"}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{borderRadius:12,border:"1px solid #E7EAF0",fontSize:13}} formatter={(v:number)=>[`$${v.toLocaleString()}`,"Revenue"]}/><Bar dataKey="revenue" radius={[8,8,0,0]}>{evData.map((d,i)=><Cell key={i} fill={d.color}/>)}</Bar></BarChart></ResponsiveContainer></div></div>
      <div className="animate-fade-up rounded-2xl border border-cardline bg-white p-5 shadow-card"><h3 className="mb-2 font-display text-lg font-semibold text-ink-800">Channels</h3><div className="relative mx-auto h-44 w-44"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={channels} dataKey="value" innerRadius={48} outerRadius={72} paddingAngle={3} stroke="none">{channels.map((c)=><Cell key={c.name} fill={c.color}/>)}</Pie></PieChart></ResponsiveContainer></div><div className="mt-3 space-y-1.5">{channels.map((c)=>(<div key={c.name} className="flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-ink-600"><span className="h-2.5 w-2.5 rounded-full" style={{background:c.color}}/>{c.name}</span><span className="font-semibold text-ink-800">{c.value}%</span></div>))}</div></div>
    </div>
    <div className="mt-5 animate-fade-up rounded-2xl border border-cardline bg-white p-5 shadow-card">
      <h3 className="mb-4 font-display text-lg font-semibold text-ink-800">Campaign Performance</h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-4">
        <div className="rounded-xl bg-paper p-4 text-center"><p className="text-xs text-ink-500">Total Recipients</p><p className="font-display text-2xl font-bold text-ink-800">{totalRecip.toLocaleString()}</p></div>
        <div className="rounded-xl bg-paper p-4 text-center"><p className="text-xs text-ink-500">Open Rate</p><p className="font-display text-2xl font-bold text-teal-deep">{totalRecip?Math.round((totalOpens/totalRecip)*100):0}%</p></div>
        <div className="rounded-xl bg-paper p-4 text-center"><p className="text-xs text-ink-500">Click Rate</p><p className="font-display text-2xl font-bold text-amber-700">{totalRecip?Math.round((totalClicks/totalRecip)*100):0}%</p></div>
      </div>
    </div>
  </Shell>);
}
