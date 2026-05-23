"use client";
import { useState } from "react"; import Shell from "@/components/Shell"; import { Toast } from "@/components/UI"; import { useStore } from "@/lib/store"; import { Save } from "lucide-react";
export default function SettingsPage() {
  const { user } = useStore(); const [toast, setToast] = useState("");
  const [f, setF] = useState({ name:user?.name??"", email:user?.email??"", org:"EventHub Pty Ltd", tz:"Australia/Darwin" });
  const [prefs, setPrefs] = useState({ emailNotif:true, smsNotif:false, darkMode:false, twoFactor:true });
  const inp = "w-full rounded-xl border border-cardline bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/15";
  const Toggle = ({ on, toggle }: { on:boolean; toggle:()=>void }) => (<button onClick={toggle} className={`relative h-6 w-11 rounded-full transition-colors ${on?"bg-teal":"bg-slate-300"}`}><span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${on?"translate-x-5":""}`}/></button>);
  return (<Shell title="Settings" crumb="Preferences">
    <div className="mx-auto max-w-2xl space-y-5">
      <section className="animate-fade-up rounded-2xl border border-cardline bg-white p-6 shadow-card"><h3 className="mb-4 font-display text-lg font-semibold text-ink-800">Profile</h3><div className="space-y-3"><div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><label className="mb-1.5 block text-sm font-medium text-ink-600">Name</label><input className={inp} value={f.name} onChange={(e)=>setF({...f,name:e.target.value})}/></div><div><label className="mb-1.5 block text-sm font-medium text-ink-600">Email</label><input className={inp} value={f.email} onChange={(e)=>setF({...f,email:e.target.value})}/></div></div><div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><label className="mb-1.5 block text-sm font-medium text-ink-600">Organization</label><input className={inp} value={f.org} onChange={(e)=>setF({...f,org:e.target.value})}/></div><div><label className="mb-1.5 block text-sm font-medium text-ink-600">Timezone</label><select className={inp} value={f.tz} onChange={(e)=>setF({...f,tz:e.target.value})}><option>Australia/Darwin</option><option>Australia/Sydney</option><option>UTC</option></select></div></div></div></section>
      <section className="animate-fade-up rounded-2xl border border-cardline bg-white p-6 shadow-card"><h3 className="mb-4 font-display text-lg font-semibold text-ink-800">Preferences</h3><div className="space-y-4">{([["Email Notifications","emailNotif"],["SMS Notifications","smsNotif"],["Dark Mode","darkMode"],["Two-Factor Auth","twoFactor"]] as const).map(([label,key])=>(<div key={key} className="flex items-center justify-between"><div><p className="text-sm font-medium text-ink-800">{label}</p></div><Toggle on={prefs[key]} toggle={()=>setPrefs((p)=>({...p,[key]:!p[key]}))}/></div>))}</div></section>
      <div className="flex justify-end"><button onClick={()=>setToast("Settings saved ✓")} className="flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-800"><Save size={16}/> Save Changes</button></div>
    </div>
    {toast&&<Toast message={toast} onClose={()=>setToast("")}/>}
  </Shell>);
}
