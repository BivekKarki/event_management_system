"use client";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useEffect } from "react";
export default function Shell({ title, crumb, children }: { title: string; crumb?: string; children: React.ReactNode }) {
  const { user } = useStore();
  const router = useRouter();
  useEffect(() => { if (!user) router.replace("/"); }, [user, router]);
  if (!user) return null;
  return (<div className="flex h-screen overflow-hidden bg-paper"><Sidebar/><div className="flex flex-1 flex-col overflow-hidden"><Topbar title={title} crumb={crumb}/><main className="flex-1 overflow-y-auto px-8 py-6">{children}</main></div></div>);
}
