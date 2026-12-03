"use client"

import {
  Scale,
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
  { id: "decision-desk", icon: Scale, label: "Decision Desk" },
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
  classroomMode?: boolean
}

export function Sidebar({ currentView, onViewChange, classroomMode = false }: SidebarProps) {
  const visibleNavItems = classroomMode
    ? navItems.filter((item) => item.id !== "settings")
    : navItems
  return (
    <aside className="flex h-full w-[276px] shrink-0 flex-col bg-sidebar border-r border-sidebar-border select-none print:hidden">
      <div className="flex items-start gap-2.5 px-4 py-4 border-b border-sidebar-border/60">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 mt-0.5">
          <Building2 className="h-5 w-5 text-primary" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-[12.5px] font-black tracking-tight text-foreground leading-snug">
            Cushman &amp; Wakefield - Air Rights Decision Desk
          </span>
          <span className="text-[10px] font-semibold text-muted-foreground tracking-tight mt-0.5 leading-snug">
            NYC Development-Site Practice - Group 38
          </span>
        </div>
      </div>

      <nav className="mt-2 flex flex-1 flex-col px-3 overflow-y-auto">
        <ul className="flex flex-col gap-1" role="list">
          {visibleNavItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onViewChange(item.id)}
                className={cn(
                  "group flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-semibold transition-colors",
                  currentView === item.id
                    ? "bg-primary/15 text-primary shadow-sm"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
                {item.id === "decision-desk" && (
                  <span className="ml-auto text-[9px] bg-primary/20 text-primary px-1.5 py-0.2 rounded font-black tracking-widest uppercase">
                    Core
                  </span>
                )}
                {currentView === item.id && item.id !== "decision-desk" && (
                  <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-60" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-sidebar-border px-3.5 pt-3 pb-10 bg-sidebar-accent/10">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
            CW
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="text-[11px] font-bold text-foreground leading-tight">
              Cushman &amp; Wakefield
            </span>
            <span className="text-[9.5px] text-muted-foreground leading-tight mt-0.5">
              NYC Development-Site Practice - Group 38 - Demo
            </span>
          </div>
        </div>
      </div>
    </aside>
  )
}