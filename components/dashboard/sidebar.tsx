"use client"

import { useState } from "react"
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
  PanelLeftClose,
  PanelLeftOpen,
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
  const [collapsed, setCollapsed] = useState(false)

  const visibleNavItems = classroomMode
    ? navItems.filter((item) => item.id !== "settings")
    : navItems

  return (
    <aside
      className={cn(
        "flex h-full shrink-0 flex-col bg-sidebar border-r border-sidebar-border select-none print:hidden transition-all duration-200",
        collapsed ? "w-[68px]" : "w-[360px]"
      )}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between gap-2 px-4 py-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-600/15 border border-blue-500/30">
            <Building2 className="h-4 w-4 text-blue-400" strokeWidth={1.75} />
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-[12px] font-bold tracking-tight text-slate-100 whitespace-nowrap">
                Cushman &amp; Wakefield - Air Rights Decision Desk
              </span>
              <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap mt-0.5">
                NYC Development-Site Practice - Group 38
              </span>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="p-1.5 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors shrink-0 cursor-pointer"
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <PanelLeftClose className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-3 flex flex-1 flex-col px-2.5 overflow-y-auto">
        <ul className="flex flex-col gap-1" role="list">
          {visibleNavItems.map((item) => {
            const isActive = currentView === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onViewChange(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "group flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer",
                    isActive
                      ? "bg-blue-600/15 text-blue-400 border border-blue-500/25"
                      : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-100 border border-transparent"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
                  {!collapsed && item.id === "decision-desk" && (
                    <span className="ml-auto text-[10px] bg-blue-600/20 text-blue-300 px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider">
                      Core
                    </span>
                  )}
                  {!collapsed && isActive && item.id !== "decision-desk" && (
                    <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-60" strokeWidth={1.75} />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border px-3.5 pt-3 pb-10 bg-slate-950/40">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600/20 border border-blue-500/30 text-[11px] font-bold text-blue-400">
            CW
          </div>
          {!collapsed && (
            <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap">
              Cushman &amp; Wakefield - NYC Development-Site Practice - Group 38 - Demo
            </span>
          )}
        </div>
      </div>
    </aside>
  )
}
