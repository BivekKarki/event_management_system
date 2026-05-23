"use client";
import { useState } from "react"; import Shell from "@/components/Shell"; import { Toast } from "@/components/UI"; import { useStore, uid } from "@/lib/store"; import { Plus, Trash2, Clock, Users, Filter } from "lucide-react";
export default function AgendaPage() {
  const { events, sessions, addSession, removeSession } = useStore();
  const [selEvent, setSelEvent] = useState(events[0]?.id ?? "");
  const [show, setShow] = useState(false);
  const [f, setF] = useState({ topic:"", speaker:"", track:"", startTime:"09:00", endTime:"10:00" });
  const [toast, setToast] = useState("");
  const evSessions = sessions.filter((s) => s.eventId === selEvent).sort((a,b) => a.startTime.localeCompare(b.startTime));
  const tracks = [...new Set(evSessions.map((s) => s.track))];
  const [trackFilter, setTrackFilter] = useState("All");
  const filtered = trackFilter === "All" ? evSessions : evSessions.filter((s) => s.track === trackFilter);
  const inp = "w-full rounded-xl border border-cardline bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/15";
  const save = () => {
    if (!f.topic) return;
    addSession({ eventId: selEvent, topic: f.topic, speaker: f.speaker, track: f.track || "Main", startTime: f.startTime, endTime: f.endTime });
    setF({ topic:"", speaker:"", track:"", startTime:"09:00", endTime:"10:00" });
    setShow(false); setToast("Session added ✓");
  };
  const del = (id: string) => { removeSession(id); setToast("Session removed"); };
  return (<Shell title="Agenda" crumb="Session Management">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <select value={selEvent} onChange={(e) => { setSelEvent(e.target.value); setTrackFilter("All"); }} className={inp + " !w-64"}>
          {events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
        </select>
        {tracks.length > 1 && (
          <div className="flex items-center gap-1 rounded-xl border border-cardline bg-white p-1">
            <button onClick={() => setTrackFilter("All")} className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${trackFilter === "All" ? "bg-ink-900 text-white" : "text-ink-500 hover:text-ink-800"}`}>All</button>
            {tracks.map((t) => <button key={t} onClick={() => setTrackFilter(t)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${trackFilter === t ? "bg-ink-900 text-white" : "text-ink-500 hover:text-ink-800"}`}>{t}</button>)}
          </div>
        )}
      </div>
      <button onClick={() => setShow(!show)} className="flex items-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white shadow-card hover:scale-[1.02] transition-transform"><Plus size={16}/> Add Session</button>
    </div>
    {show && (
      <div className="mb-5 animate-scale-in rounded-2xl border border-teal/30 bg-white p-6 shadow-card">
        <h3 className="mb-4 font-display text-lg font-semibold text-ink-800">New Session</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2"><label className="mb-1.5 block text-sm font-medium text-ink-600">Topic</label><input className={inp} value={f.topic} onChange={(e) => setF({...f, topic: e.target.value})} placeholder="Opening Keynote: The Future of AI"/></div>
          <div><label className="mb-1.5 block text-sm font-medium text-ink-600">Speaker</label><input className={inp} value={f.speaker} onChange={(e) => setF({...f, speaker: e.target.value})} placeholder="Dr. Amara Bello"/></div>
          <div><label className="mb-1.5 block text-sm font-medium text-ink-600">Track</label><input className={inp} value={f.track} onChange={(e) => setF({...f, track: e.target.value})} placeholder="Main Stage"/></div>
          <div><label className="mb-1.5 block text-sm font-medium text-ink-600">Start Time</label><input type="time" className={inp} value={f.startTime} onChange={(e) => setF({...f, startTime: e.target.value})}/></div>
          <div><label className="mb-1.5 block text-sm font-medium text-ink-600">End Time</label><input type="time" className={inp} value={f.endTime} onChange={(e) => setF({...f, endTime: e.target.value})}/></div>
        </div>
        <div className="mt-4 flex gap-3"><button onClick={save} className="rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-800">Save Session</button><button onClick={() => setShow(false)} className="rounded-xl border border-cardline px-5 py-2.5 text-sm font-semibold text-ink-600 hover:bg-paper">Cancel</button></div>
      </div>
    )}
    {filtered.length === 0 ? (
      <div className="rounded-2xl border border-cardline bg-white p-12 text-center shadow-card"><Clock size={48} className="mx-auto mb-3 text-ink-500/30"/><p className="text-ink-500">No sessions yet. Add one above.</p></div>
    ) : (
      <div className="space-y-3">
        {filtered.map((s, i) => (
          <div key={s.id} style={{ animationDelay: `${i * 50}ms` }} className="animate-fade-up flex items-start gap-4 rounded-2xl border border-cardline bg-white p-5 shadow-card hover:shadow-lift transition-shadow">
            <div className="shrink-0 text-center"><p className="font-display text-xl font-bold text-teal-deep">{s.startTime}</p><p className="text-xs text-ink-500">{s.endTime}</p></div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg font-semibold text-ink-800">{s.topic}</p>
              {s.speaker && <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-600"><Users size={14}/> {s.speaker}</p>}
              <span className="mt-2 inline-block rounded-full bg-ink-900/[0.05] px-2.5 py-0.5 text-xs font-semibold text-ink-600">{s.track}</span>
            </div>
            <button onClick={() => del(s.id)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-ink-500 hover:bg-rose-50 hover:text-rose-500"><Trash2 size={16}/></button>
          </div>
        ))}
      </div>
    )}
    {toast && <Toast message={toast} onClose={() => setToast("")}/>}
  </Shell>);
}
