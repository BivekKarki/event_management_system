"use client";
import { useState } from "react"; import Shell from "@/components/Shell"; import { useStore } from "@/lib/store"; import { Toast } from "@/components/UI"; import { CreditCard, Check, ShoppingCart, Minus, Plus } from "lucide-react";
export default function PaymentPage() {
  const { events, buyTicket } = useStore();
  const [eventId, setEventId] = useState(""); const [typeId, setTypeId] = useState(""); const [qty, setQty] = useState(1);
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [card, setCard] = useState("4242 4242 4242 4242"); const [exp, setExp] = useState("12/28"); const [cvv, setCvv] = useState("123");
  const [step, setStep] = useState<"form"|"processing"|"success"|"error">("form");
  const [toast, setToast] = useState(""); const [tickets, setTickets] = useState<string[]>([]); const [err, setErr] = useState("");
  const ev = events.find((e)=>e.id===eventId); const tt = ev?.ticketTypes.find((t)=>t.id===typeId);
  const total = tt ? tt.price * qty : 0;
  const pay = () => {
    if (!eventId||!typeId||!name||!email) { setErr("Please fill in all fields."); return; }
    setStep("processing"); setErr("");
    setTimeout(() => {
      const res = buyTicket(eventId, typeId, qty, name, email);
      if (res.success) { setTickets(res.tickets); setStep("success"); setToast("Payment successful! 🎉"); }
      else { setErr(res.error||"Payment failed"); setStep("error"); }
    }, 1500);
  };
  const inp = "w-full rounded-xl border border-cardline bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/15";
  return (<Shell title="Payment" crumb="Buy Tickets">
    {step==="success" ? (
      <div className="mx-auto max-w-md animate-scale-in text-center">
        <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full bg-teal/15"><Check size={40} className="text-teal-deep"/></div>
        <h2 className="font-display text-3xl font-semibold text-ink-800">Payment Successful!</h2>
        <p className="mt-2 text-ink-500">Your {tickets.length} ticket(s) have been issued.</p>
        <div className="mt-5 space-y-2">{tickets.map((q)=>(<div key={q} className="flex items-center gap-3 rounded-2xl border border-cardline bg-white p-3.5"><div className="grid h-12 w-12 place-items-center rounded-lg bg-ink-900 text-white"><CreditCard size={20}/></div><div className="text-left"><p className="text-xs text-ink-500">E-Ticket</p><p className="font-mono text-sm font-semibold text-ink-800">{q}</p></div></div>))}</div>
        <button onClick={()=>{setStep("form");setTickets([]);setQty(1);}} className="mt-6 rounded-xl bg-ink-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-ink-800">Buy More</button>
      </div>
    ) : (
      <div className="mx-auto max-w-2xl space-y-5">
        <section className="animate-fade-up rounded-2xl border border-cardline bg-white p-6 shadow-card">
          <h3 className="mb-4 font-display text-lg font-semibold text-ink-800 flex items-center gap-2"><ShoppingCart size={20}/> Select Tickets</h3>
          <div className="space-y-3">
            <select value={eventId} onChange={(e)=>{setEventId(e.target.value);setTypeId("");}} className={inp}><option value="">Choose event…</option>{events.filter((e)=>e.status!=="draft"&&e.status!=="completed").map((e)=>(<option key={e.id} value={e.id}>{e.title}</option>))}</select>
            {ev && <select value={typeId} onChange={(e)=>setTypeId(e.target.value)} className={inp}><option value="">Choose ticket type…</option>{ev.ticketTypes.map((t)=>(<option key={t.id} value={t.id}>{t.name} — ${t.price} ({t.quota-t.sold} left)</option>))}</select>}
            {tt && <div className="flex items-center gap-3"><button onClick={()=>setQty(Math.max(1,qty-1))} className="grid h-9 w-9 place-items-center rounded-lg bg-paper text-ink-700"><Minus size={16}/></button><span className="w-8 text-center font-semibold text-ink-800">{qty}</span><button onClick={()=>setQty(Math.min(tt.quota-tt.sold,qty+1))} className="grid h-9 w-9 place-items-center rounded-lg bg-teal text-white"><Plus size={16}/></button><span className="ml-2 text-sm text-ink-500">× ${tt.price} = <span className="font-semibold text-ink-800">${total}</span></span></div>}
          </div>
        </section>
        <section className="animate-fade-up rounded-2xl border border-cardline bg-white p-6 shadow-card">
          <h3 className="mb-4 font-display text-lg font-semibold text-ink-800 flex items-center gap-2"><CreditCard size={20}/> Payment Details</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div><label className="mb-1.5 block text-sm font-medium text-ink-600">Full Name</label><input className={inp} value={name} onChange={(e)=>setName(e.target.value)} placeholder="Jane Smith"/></div>
            <div><label className="mb-1.5 block text-sm font-medium text-ink-600">Email</label><input className={inp} value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="jane@email.com"/></div>
            <div className="sm:col-span-2"><label className="mb-1.5 block text-sm font-medium text-ink-600">Card Number</label><input className={inp} value={card} onChange={(e)=>setCard(e.target.value)}/></div>
            <div><label className="mb-1.5 block text-sm font-medium text-ink-600">Expiry</label><input className={inp} value={exp} onChange={(e)=>setExp(e.target.value)}/></div>
            <div><label className="mb-1.5 block text-sm font-medium text-ink-600">CVV</label><input className={inp} value={cvv} onChange={(e)=>setCvv(e.target.value)}/></div>
          </div>
        </section>
        {err && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">{err}</div>}
        <div className="flex items-center justify-between rounded-2xl border border-cardline bg-white px-6 py-4 shadow-card">
          <div><p className="text-sm text-ink-500">Total</p><p className="font-display text-2xl font-bold text-ink-800">${total.toLocaleString()}</p></div>
          <button onClick={pay} disabled={step==="processing"} className="flex items-center gap-2 rounded-xl bg-ink-900 px-6 py-3 text-sm font-semibold text-white hover:bg-ink-800 disabled:opacity-70">{step==="processing"?<><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"/> Processing…</>:<>Pay ${total}</>}</button>
        </div>
      </div>
    )}
    {toast && <Toast message={toast} onClose={()=>setToast("")}/>}
  </Shell>);
}
