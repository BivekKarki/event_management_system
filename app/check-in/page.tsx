"use client";
import { useState } from "react"; import Shell from "@/components/Shell"; import { Toast } from "@/components/UI"; import { useStore, type Attendee } from "@/lib/store"; import { ScanLine, CheckCircle2, Printer, Search, AlertCircle, Download } from "lucide-react";
export default function CheckInPage() {
  const { attendees, checkIn, getRandomUnchecked } = useStore();
  const [scanned, setScanned] = useState<Attendee|null>(null); const [scanning, setScanning] = useState(false);
  const [manual, setManual] = useState(""); const [toast, setToast] = useState(""); const [badge, setBadge] = useState<Attendee|null>(null);
  const simulateScan = () => { setScanning(true); setScanned(null); setBadge(null); setTimeout(()=>{ const a = getRandomUnchecked(); setScanned(a); setScanning(false); if(!a) setToast("No unchecked tickets found."); }, 1200); };
  const lookup = (qr: string) => { const a = attendees.find((x)=>x.qr===qr); setScanned(a??null); if(!a) setToast("Ticket not found: "+qr); };
  const doCheckIn = () => { if (!scanned) return; const res = checkIn(scanned.qr); if (res.success && res.attendee) { setBadge(res.attendee); setToast(`✓ ${res.attendee.name} checked in`); setScanned(null); } else { setToast(res.error||"Check-in failed"); } };
  const total = attendees.length; const checked = attendees.filter((a)=>a.checkedIn).length; const pct = total?Math.round((checked/total)*100):0;
  return (<Shell title="Check-In" crumb="On-site Operations">
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <div className="animate-fade-up rounded-2xl border border-cardline bg-white p-6 shadow-card">
        <h3 className="mb-1 font-display text-lg font-semibold text-ink-800">Scan QR Code</h3>
        <p className="mb-5 text-sm text-ink-500">Scan an attendee&apos;s e-ticket or simulate a scan.</p>
        <div className="relative mx-auto grid aspect-square max-w-xs place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-teal/40 bg-teal/[0.03]">{scanning&&<div className="absolute inset-x-6 top-6 h-0.5 animate-[scan_1.2s_ease-in-out_infinite] bg-teal shadow-[0_0_12px_2px_rgba(20,184,166,0.6)]"/>}<ScanLine size={72} className={`text-teal/50 transition-transform ${scanning?"scale-110":""}`} strokeWidth={1.2}/><style>{`@keyframes scan{0%,100%{transform:translateY(0)}50%{transform:translateY(230px)}}`}</style></div>
        <button onClick={simulateScan} disabled={scanning} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-teal py-3 text-sm font-semibold text-white hover:bg-teal-deep disabled:opacity-70">{scanning?"Scanning…":"Simulate Scan"}</button>
        <div className="relative mt-4"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500"/><input value={manual} onChange={(e)=>setManual(e.target.value)} onKeyDown={(e)=>e.key==="Enter"&&manual&&lookup(manual)} placeholder="Enter QR code, press Enter…" className="w-full rounded-xl border border-cardline bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/15"/></div>
      </div>
      <div className="flex flex-col gap-5">
        <div className="animate-fade-up min-h-[220px] rounded-2xl border border-cardline bg-white p-6 shadow-card">
          {scanned ? (<div className="animate-scale-in"><div className="mb-4 flex items-center gap-4"><div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-teal to-teal-soft text-lg font-bold text-white">{scanned.name.split(" ").map((n)=>n[0]).join("")}</div><div><p className="font-display text-xl font-semibold text-ink-800">{scanned.name}</p><p className="text-sm text-ink-500">{scanned.email}</p></div></div>
            <div className="mb-4 grid grid-cols-2 gap-3 text-sm"><div className="rounded-xl bg-paper p-3"><p className="text-xs text-ink-500">Event</p><p className="font-semibold text-ink-800">{scanned.event}</p></div><div className="rounded-xl bg-paper p-3"><p className="text-xs text-ink-500">Ticket</p><p className="font-semibold text-ink-800">{scanned.ticket}</p></div></div>
            {scanned.checkedIn?<div className="mb-4 flex items-center gap-2 rounded-xl bg-amber/10 px-3 py-2 text-sm font-semibold text-amber-700"><AlertCircle size={16}/> Already checked in</div>:<div className="mb-4 flex items-center gap-2 rounded-xl bg-teal/10 px-3 py-2 text-sm font-semibold text-teal-deep"><CheckCircle2 size={16}/> Valid ticket</div>}
            <button onClick={doCheckIn} disabled={scanned.checkedIn} className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 py-3 text-sm font-semibold text-white hover:bg-ink-800 disabled:opacity-50"><Printer size={16}/> Check In & Print Badge</button>
          </div>) : badge ? (<div className="animate-scale-in text-center">
            <div className="mx-auto mb-4 rounded-2xl border-2 border-dashed border-ink-700 bg-white p-6 shadow-card w-72">
              <p className="text-xs uppercase tracking-wider text-ink-500">EVENT BADGE</p>
              <p className="mt-2 font-display text-2xl font-bold text-ink-800">{badge.name}</p>
              <p className="mt-1 text-sm text-teal-deep">{badge.ticket}</p>
              <div className="mx-auto my-3 h-px w-20 bg-cardline"/>
              <p className="text-sm text-ink-600">{badge.event}</p>
              <p className="mt-2 font-mono text-xs text-ink-500">{badge.qr}</p>
            </div>
            <button onClick={()=>{setToast("Badge sent to printer ✓"); setBadge(null);}} className="flex items-center gap-2 mx-auto rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-deep"><Download size={16}/> Print Badge</button>
          </div>) : (<div className="grid h-full place-items-center text-center text-ink-500"><div><ScanLine size={40} className="mx-auto mb-3 opacity-30"/><p className="text-sm">Scan a ticket to see attendee details.</p></div></div>)}
        </div>
        <div className="animate-fade-up rounded-2xl border border-cardline bg-white p-6 shadow-card">
          <div className="mb-2 flex items-end justify-between"><p className="text-sm font-medium text-ink-600">Checked in</p><p className="font-display text-2xl font-bold text-ink-800">{checked.toLocaleString()}<span className="text-base font-medium text-ink-500"> / {total.toLocaleString()}</span></p></div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-paper"><div className="h-full rounded-full bg-gradient-to-r from-teal to-teal-soft transition-all duration-500" style={{width:`${pct}%`}}/></div>
          <p className="mt-2 text-xs text-ink-500">{pct}% checked in</p>
        </div>
      </div>
    </div>
    {toast && <Toast message={toast} onClose={()=>setToast("")}/>}
  </Shell>);
}
