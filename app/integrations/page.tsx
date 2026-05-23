"use client";
import Shell from "@/components/Shell"; import { Toast } from "@/components/UI"; import { useStore } from "@/lib/store"; import { Plug, Check, Plus } from "lucide-react"; import { useState } from "react";
const icons: Record<string,string> = { Stripe:"💳", PayPal:"🅿️", SendGrid:"📧", Twilio:"📱", "Google Calendar":"📅", Zapier:"⚡", Mailchimp:"🐵", Salesforce:"☁️" };
export default function IntegrationsPage() {
  const { integrations, toggleIntegration } = useStore(); const [toast, setToast] = useState("");
  const cats = [...new Set(integrations.map((i)=>i.category))];
  return (<Shell title="Integrations" crumb="Third-Party Services">
    <p className="mb-6 text-sm text-ink-500">Connect third-party services to extend your event platform.</p>
    {cats.map((cat)=>(<div key={cat} className="mb-6"><h3 className="mb-3 font-display text-lg font-semibold text-ink-800">{cat}</h3><div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{integrations.filter((i)=>i.category===cat).map((ig)=>(<div key={ig.id} className="flex items-center gap-4 rounded-2xl border border-cardline bg-white p-5 shadow-card hover:shadow-lift transition-shadow"><span className="text-3xl">{icons[ig.provider]||"🔌"}</span><div className="min-w-0 flex-1"><p className="font-semibold text-ink-800">{ig.provider}</p><p className="text-xs text-ink-500">{ig.category}</p></div><button onClick={()=>{toggleIntegration(ig.id);setToast(ig.connected?`${ig.provider} disconnected`:`${ig.provider} connected ✓`);}} className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${ig.connected?"bg-teal/10 text-teal-deep hover:bg-rose-50 hover:text-rose-600":"border border-cardline text-ink-600 hover:border-teal hover:text-teal-deep"}`}>{ig.connected?<><Check size={14}/> Connected</>:<><Plus size={14}/> Connect</>}</button></div>))}</div></div>))}
    {toast&&<Toast message={toast} onClose={()=>setToast("")}/>}
  </Shell>);
}
