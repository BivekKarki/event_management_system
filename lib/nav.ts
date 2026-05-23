import { LayoutDashboard, CalendarDays, Ticket, ScanLine, Users, BarChart3, Settings, Megaphone, ListChecks, MessageSquareHeart, Plug, CreditCard, ShieldCheck, type LucideIcon } from "lucide-react";
export type NavItem = { label: string; href: string; icon: LucideIcon; roles?: string[] };
export const NAV: NavItem[] = [
  { label:"Dashboard", href:"/dashboard", icon:LayoutDashboard },
  { label:"Admin Panel", href:"/admin", icon:ShieldCheck, roles:["admin"] },
  { label:"Events", href:"/events", icon:CalendarDays },
  { label:"Tickets", href:"/tickets", icon:Ticket },
  { label:"Payment", href:"/payment", icon:CreditCard },
  { label:"Marketing", href:"/marketing", icon:Megaphone },
  { label:"Agenda", href:"/agenda", icon:ListChecks },
  { label:"Check-In", href:"/check-in", icon:ScanLine },
  { label:"Attendees", href:"/attendees", icon:Users },
  { label:"Engagement", href:"/engagement", icon:MessageSquareHeart },
  { label:"Analytics", href:"/analytics", icon:BarChart3 },
  { label:"Integrations", href:"/integrations", icon:Plug },
  { label:"Settings", href:"/settings", icon:Settings },
];
