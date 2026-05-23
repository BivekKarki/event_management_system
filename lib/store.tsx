"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────
export type Role = "admin" | "organizer" | "attendee";
export type EventStatus = "draft" | "published" | "sold_out" | "completed";
export type BookingStatus = "confirmed" | "cancelled" | "refunded";

export interface TicketType { id: string; name: string; price: number; quota: number; sold: number }
export interface Event {
  id: string; title: string; description: string; venue: string; date: string; time: string;
  capacity: number; status: EventStatus; color: string; ticketTypes: TicketType[];
}
export interface Session { id: string; eventId: string; topic: string; speaker: string; track: string; startTime: string; endTime: string }
export interface Booking { id: string; eventId: string; buyerName: string; buyerEmail: string; typeId: string; qty: number; total: number; status: BookingStatus; channel: string; bookedAt: string }
export interface Ticket { id: string; bookingId: string; typeId: string; qr: string; checkedIn: boolean; checkedInAt: string | null }
export interface Attendee { name: string; email: string; event: string; ticket: string; checkedIn: boolean; qr: string }
export interface Feedback { id: string; eventId: string; attendee: string; rating: number; comment: string; createdAt: string }
export interface Campaign { id: string; eventId: string; name: string; channel: string; subject: string; status: "draft" | "scheduled" | "sent"; recipients: number; opens: number; clicks: number }
export interface Integration { id: string; provider: string; category: string; connected: boolean }

// ─── Helpers ─────────────────────────────────────────────────────────────────
let _id = 1000;
export const uid = () => String(++_id);
export const qr = () => "QR-" + Math.random().toString(36).slice(2, 10).toUpperCase();
const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// ─── Seed data ───────────────────────────────────────────────────────────────
const EVENTS: Event[] = [
  { id:"e1", title:"Tech Conference 2026", description:"A full-day conference for developers, designers, and founders.", venue:"Darwin Convention Centre", date:"2026-09-12", time:"09:00", capacity:1000, status:"published", color:"#14B8A6", ticketTypes:[
    { id:"t1", name:"General Admission", price:49, quota:700, sold:520 },
    { id:"t2", name:"VIP", price:120, quota:200, sold:180 },
    { id:"t3", name:"Student", price:25, quota:100, sold:92 },
  ]},
  { id:"e2", title:"Startup Pitch Night", description:"Watch 10 startups pitch to a panel of investors.", venue:"Charles Darwin University", date:"2026-08-28", time:"18:00", capacity:200, status:"sold_out", color:"#F59E0B", ticketTypes:[
    { id:"t4", name:"General", price:15, quota:200, sold:200 },
  ]},
  { id:"e3", title:"Data Science Summit", description:"Workshops and talks on ML, AI, and data engineering.", venue:"Mindil Beach Pavilion", date:"2026-10-05", time:"09:00", capacity:600, status:"published", color:"#6366F1", ticketTypes:[
    { id:"t5", name:"General", price:49, quota:420, sold:210 },
    { id:"t6", name:"VIP", price:120, quota:120, sold:68 },
    { id:"t7", name:"Student", price:25, quota:60, sold:40 },
  ]},
  { id:"e4", title:"Creative Arts Expo", description:"Showcasing emerging artists and designers.", venue:"Waterfront Precinct", date:"2026-11-19", time:"10:00", capacity:450, status:"draft", color:"#EC4899", ticketTypes:[
    { id:"t8", name:"General", price:35, quota:450, sold:0 },
  ]},
  { id:"e5", title:"Winter Music Festival", description:"Live bands, food trucks, and good vibes.", venue:"George Brown Gardens", date:"2026-07-02", time:"16:00", capacity:1200, status:"published", color:"#0EA5E9", ticketTypes:[
    { id:"t9", name:"General", price:45, quota:840, sold:720 },
    { id:"t10", name:"VIP", price:95, quota:240, sold:230 },
    { id:"t11", name:"Student", price:25, quota:120, sold:110 },
  ]},
  { id:"e6", title:"Founders Breakfast", description:"Networking breakfast for entrepreneurs.", venue:"The Deck Bar", date:"2026-05-14", time:"07:30", capacity:100, status:"completed", color:"#10B981", ticketTypes:[
    { id:"t12", name:"General", price:20, quota:100, sold:96 },
  ]},
];

function seedAttendees(): Attendee[] {
  const names = ["Jane Smith","Arjun Mehta","Lucia Romano","Kwame Osei","Mei Lin","Tom Becker","Sara Okafor","Diego Alvarez","Aiko Tanaka","Ravi Patel","Emma Wilson","Chen Wei","Fatima Hassan","Leo Rossi","Priya Nair","Marcus Webb"];
  const out: Attendee[] = [];
  for (const ev of EVENTS) {
    for (const tt of ev.ticketTypes) {
      for (let i = 0; i < Math.min(tt.sold, 6); i++) {
        const n = names[rand(0, names.length - 1)];
        out.push({ name: n, email: n.toLowerCase().replace(/\s/g, ".") + "@email.com", event: ev.title, ticket: tt.name, checkedIn: Math.random() < 0.6, qr: qr() });
      }
    }
  }
  return out;
}

const SESSIONS: Session[] = [
  { id:"s1", eventId:"e1", topic:"Opening Keynote: The Next Decade of AI", speaker:"Dr. Amara Bello", track:"Main Stage", startTime:"09:30", endTime:"10:30" },
  { id:"s2", eventId:"e1", topic:"Building Resilient Data Pipelines", speaker:"Liam Chen", track:"Track A", startTime:"11:00", endTime:"11:45" },
  { id:"s3", eventId:"e1", topic:"Design Systems at Scale", speaker:"Priya Nair", track:"Track B", startTime:"11:00", endTime:"11:45" },
  { id:"s4", eventId:"e1", topic:"Founder Fireside Chat", speaker:"Sofia Marchetti", track:"Main Stage", startTime:"13:30", endTime:"14:15" },
  { id:"s5", eventId:"e1", topic:"Workshop: Notebook to Production", speaker:"Marcus Webb", track:"Track A", startTime:"14:30", endTime:"16:00" },
  { id:"s6", eventId:"e3", topic:"Intro to Machine Learning", speaker:"Ravi Patel", track:"Main", startTime:"09:30", endTime:"10:30" },
  { id:"s7", eventId:"e3", topic:"Deep Learning with PyTorch", speaker:"Aiko Tanaka", track:"Main", startTime:"11:00", endTime:"12:00" },
  { id:"s8", eventId:"e5", topic:"Band: Midnight Echoes", speaker:"", track:"Stage 1", startTime:"16:30", endTime:"17:30" },
  { id:"s9", eventId:"e5", topic:"Band: The Satellites", speaker:"", track:"Stage 2", startTime:"18:00", endTime:"19:30" },
];

const FEEDBACK: Feedback[] = [
  { id:"f1", eventId:"e1", attendee:"Jane Smith", rating:5, comment:"Fantastic speakers and smooth check-in!", createdAt:"2026-09-12T12:00:00" },
  { id:"f2", eventId:"e1", attendee:"Arjun Mehta", rating:4, comment:"Loved the workshops, would attend again.", createdAt:"2026-09-12T14:00:00" },
  { id:"f3", eventId:"e6", attendee:"Kwame Osei", rating:5, comment:"Great networking, amazing food.", createdAt:"2026-05-14T09:00:00" },
  { id:"f4", eventId:"e3", attendee:"Mei Lin", rating:3, comment:"Sessions ran late but content was strong.", createdAt:"2026-10-05T16:00:00" },
  { id:"f5", eventId:"e5", attendee:"Tom Becker", rating:4, comment:"Best festival in Darwin!", createdAt:"2026-07-02T21:00:00" },
];

const CAMPAIGNS: Campaign[] = [
  { id:"c1", eventId:"e1", name:"Early Bird Launch", channel:"email", subject:"Early bird tickets are live 🎟️", status:"sent", recipients:4200, opens:1890, clicks:612 },
  { id:"c2", eventId:"e1", name:"Last Call Reminder", channel:"email", subject:"Final tickets remaining", status:"sent", recipients:3800, opens:1520, clicks:430 },
  { id:"c3", eventId:"e1", name:"Social Teaser", channel:"social", subject:"Speaker reveal", status:"scheduled", recipients:0, opens:0, clicks:0 },
  { id:"c4", eventId:"e3", name:"Partner Blast", channel:"email", subject:"Exclusive partner discount", status:"draft", recipients:0, opens:0, clicks:0 },
];

const INTEGRATIONS: Integration[] = [
  { id:"i1", provider:"Stripe", category:"Payments", connected:true },
  { id:"i2", provider:"PayPal", category:"Payments", connected:false },
  { id:"i3", provider:"SendGrid", category:"Email", connected:true },
  { id:"i4", provider:"Twilio", category:"SMS", connected:false },
  { id:"i5", provider:"Google Calendar", category:"Calendar", connected:true },
  { id:"i6", provider:"Zapier", category:"Automation", connected:false },
  { id:"i7", provider:"Mailchimp", category:"Email", connected:false },
  { id:"i8", provider:"Salesforce", category:"CRM", connected:false },
];

// ─── Store ───────────────────────────────────────────────────────────────────
interface Store {
  user: { name: string; email: string; role: Role } | null;
  events: Event[]; sessions: Session[]; attendees: Attendee[];
  feedback: Feedback[]; campaigns: Campaign[]; integrations: Integration[];
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  addEvent: (e: Omit<Event, "id">) => Event;
  updateEvent: (id: string, partial: Partial<Event>) => void;
  addSession: (s: Omit<Session, "id">) => void;
  removeSession: (id: string) => void;
  buyTicket: (eventId: string, typeId: string, qty: number, name: string, email: string) => { success: boolean; tickets: string[]; error?: string };
  checkIn: (qrCode: string) => { success: boolean; attendee?: Attendee; error?: string };
  getRandomUnchecked: () => Attendee | null;
  addFeedback: (f: Omit<Feedback, "id" | "createdAt">) => void;
  addCampaign: (c: Omit<Campaign, "id">) => void;
  sendCampaign: (id: string) => void;
  toggleIntegration: (id: string) => void;
}

const StoreCtx = createContext<Store | null>(null);
export const useStore = () => { const s = useContext(StoreCtx); if (!s) throw new Error("StoreProvider missing"); return s; };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Store["user"]>(null);
  const [events, setEvents] = useState(EVENTS);
  const [sessions, setSessions] = useState(SESSIONS);
  const [attendees, setAttendees] = useState(seedAttendees);
  const [feedback, setFeedback] = useState(FEEDBACK);
  const [campaigns, setCampaigns] = useState(CAMPAIGNS);
  const [integrations, setIntegrations] = useState(INTEGRATIONS);

  const login = useCallback((email: string, pass: string) => {
    if (email === "admin@eventora.io" && pass === "admin123") { setUser({ name:"Admin User", email, role:"admin" }); return true; }
    if (email === "bivek@eventora.io" && pass === "demo1234") { setUser({ name:"Bivek Karki", email, role:"organizer" }); return true; }
    if (email === "jane@email.com" && pass === "attendee") { setUser({ name:"Jane Smith", email, role:"attendee" }); return true; }
    return false;
  }, []);
  const logout = useCallback(() => setUser(null), []);

  const addEvent = useCallback((e: Omit<Event, "id">) => {
    const ne = { ...e, id: uid() }; setEvents((p) => [...p, ne]); return ne;
  }, []);
  const updateEvent = useCallback((id: string, partial: Partial<Event>) => {
    setEvents((p) => p.map((e) => (e.id === id ? { ...e, ...partial } : e)));
  }, []);

  const addSession = useCallback((s: Omit<Session, "id">) => setSessions((p) => [...p, { ...s, id: uid() }]), []);
  const removeSession = useCallback((id: string) => setSessions((p) => p.filter((s) => s.id !== id)), []);

  const buyTicket = useCallback((eventId: string, typeId: string, qty: number, bName: string, bEmail: string) => {
    let error = "";
    const tickets: string[] = [];
    setEvents((prev) => prev.map((ev) => {
      if (ev.id !== eventId) return ev;
      return { ...ev, ticketTypes: ev.ticketTypes.map((tt) => {
        if (tt.id !== typeId) return tt;
        const avail = tt.quota - tt.sold;
        if (qty > avail) { error = `Only ${avail} ticket(s) remaining`; return tt; }
        for (let i = 0; i < qty; i++) tickets.push(qr());
        return { ...tt, sold: tt.sold + qty };
      })};
    }));
    if (error) return { success: false, tickets: [], error };
    const newAttendees: Attendee[] = tickets.map((q) => {
      const ev = events.find((e) => e.id === eventId)!;
      const tt = ev.ticketTypes.find((t) => t.id === typeId)!;
      return { name: bName, email: bEmail, event: ev.title, ticket: tt.name, checkedIn: false, qr: q };
    });
    setAttendees((p) => [...p, ...newAttendees]);
    return { success: true, tickets };
  }, [events]);

  const checkIn = useCallback((qrCode: string) => {
    let found: Attendee | undefined;
    setAttendees((prev) => prev.map((a) => {
      if (a.qr !== qrCode) return a;
      if (a.checkedIn) { found = a; return a; } // already checked in
      found = { ...a, checkedIn: true };
      return found;
    }));
    if (!found) return { success: false, error: "Ticket not found" };
    if (found.checkedIn && !found) return { success: false, error: "Already checked in" };
    return { success: true, attendee: found };
  }, []);

  const getRandomUnchecked = useCallback(() => {
    const unchecked = attendees.filter((a) => !a.checkedIn);
    return unchecked.length ? unchecked[rand(0, unchecked.length - 1)] : null;
  }, [attendees]);

  const addFeedback = useCallback((f: Omit<Feedback, "id" | "createdAt">) => {
    setFeedback((p) => [...p, { ...f, id: uid(), createdAt: new Date().toISOString() }]);
  }, []);

  const addCampaign = useCallback((c: Omit<Campaign, "id">) => setCampaigns((p) => [...p, { ...c, id: uid() }]), []);
  const sendCampaign = useCallback((id: string) => {
    setCampaigns((p) => p.map((c) => c.id === id ? { ...c, status: "sent" as const, recipients: rand(2000, 5000), opens: rand(800, 2000), clicks: rand(200, 600) } : c));
  }, []);

  const toggleIntegration = useCallback((id: string) => {
    setIntegrations((p) => p.map((i) => i.id === id ? { ...i, connected: !i.connected } : i));
  }, []);

  return (
    <StoreCtx.Provider value={{ user, events, sessions, attendees, feedback, campaigns, integrations, login, logout, addEvent, updateEvent, addSession, removeSession, buyTicket, checkIn, getRandomUnchecked, addFeedback, addCampaign, sendCampaign, toggleIntegration }}>
      {children}
    </StoreCtx.Provider>
  );
}
