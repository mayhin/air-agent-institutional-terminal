"use client"

import {
  LayoutDashboard,
  Map,
  Radio,
  Bookmark,
  FileText,
  Settings,
  Building2,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { id: "zoning-map", icon: Map, label: "Zoning Map" },
  { id: "signals", icon: Radio, label: "Signal Feed" },
  { id: "portfolio", icon: Bookmark, label: "Portfolio Watchlist" },
  { id: "reports", icon: FileText, label: "Reports" },
  { id: "settings", icon: Settings, label: "Settings" },
]

interface SidebarProps {
  currentView: string
  onViewChange: (viewId: string) => void
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  return (
    <aside className="flex h-full w-[220px] flex-col bg-sidebar border-r border-sidebar-border">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
          <Building2 className="h-4.5 w-4.5 text-primary" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-tight text-foreground">Air-Agent</span>
          <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">Intelligence</span>
        </div>
      </div>

      <nav className="mt-2 flex flex-1 flex-col px-3">
        <ul className="flex flex-col gap-0.5" role="list">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onViewChange(item.id)}
                className={cn(
                  "group flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
                  currentView === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
                {currentView === item.id && <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-60" />}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-sidebar-border px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">JS</div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-[13px] font-medium text-foreground">J. Stern</span>
            <span className="truncate text-[11px] text-muted-foreground">Acme Dev Co.</span>
          </div>
        </div>
      </div>
    </aside>
  )
}