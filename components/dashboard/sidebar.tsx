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
        "flex h-full shrink-0 flex-col bg-[#F0FDF4] border-r border-[#A7F3D0] select-none print:hidden transition-all duration-200",
        collapsed ? "w-[68px]" : "w-[340px]"
      )}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between gap-2 px-3 py-3 bg-[#ECFDF5] border-b border-[#A7F3D0]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#D1FAE5] border border-[#A7F3D0]">
            <Building2 className="h-3.5 w-3.5 text-[#065F46]" strokeWidth={1.75} />
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-[10.5px] font-bold tracking-tight text-gray-900 leading-tight">
                Cushman &amp; Wakefield - Air Rights Decision Desk
              </span>
              <span className="text-[10px] font-medium text-[#065F46] leading-tight mt-0.5">
                NYC Development-Site Practice - Group 38
              </span>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="p-1.5 rounded-md text-[#065F46] hover:text-gray-900 hover:bg-[#D1FAE5] transition-colors shrink-0 cursor-pointer"
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <PanelLeftClose className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-2 flex flex-1 flex-col px-2.5 overflow-y-auto">
        <ul className="flex flex-col gap-0.5" role="list">
          {visibleNavItems.map((item) => {
            const isActive = currentView === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onViewChange(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "group flex w-full items-center gap-2.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer",
                    isActive
                      ? "bg-[#D1FAE5] text-[#065F46] border border-[#A7F3D0] font-semibold"
                      : "text-gray-700 hover:bg-[#ECFDF5] hover:text-[#065F46] border border-transparent"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
                  {!collapsed && item.id === "decision-desk" && (
                    <span
                      title="CORE means the main decision view."
                      className="ml-auto text-[10px] bg-[#059669] text-white px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider"
                    >
                      Core
                    </span>
                  )}
                  {!collapsed && isActive && item.id !== "decision-desk" && (
                    <ChevronRight className="ml-auto h-3.5 w-3.5 text-[#065F46]" strokeWidth={1.75} />
                  )}
                </button>
              </li>
            )
          })}
        </ul>

        {/* Sidebar Reference Cards (Fill lower space above footer) */}
        {!collapsed && (
          <div className="mt-2.5 space-y-1.5 pb-2">
            <div className="rounded-md border border-[#A7F3D0] bg-[#ECFDF5] p-2 text-[10px] space-y-0.5 leading-tight">
              <div className="font-bold uppercase tracking-wider text-[#065F46]">Canonical Numbers</div>
              <div className="text-gray-800 font-mono">Case 1: 1-01280-0014 • 48k sf • $938/BSF • $45.0M</div>
              <div className="text-red-700 font-mono">Case 2: 4-00073-0001 • $0 (No TDR)</div>
              <div className="text-amber-900 font-mono">Case 3: 1-00376-0011/0013 • Withheld</div>
            </div>

            <div className="rounded-md border border-[#A7F3D0] bg-[#ECFDF5] p-2 text-[10px] space-y-0.5 leading-tight">
              <div className="font-bold uppercase tracking-wider text-[#065F46]">Glossary</div>
              <div className="text-gray-800"><strong className="font-mono text-[#065F46]">BBL</strong> Tax parcel ID (not a zoning lot).</div>
              <div className="text-gray-800"><strong className="font-mono text-[#065F46]">FAR</strong> Allowed floor area ÷ lot area.</div>
              <div className="text-gray-800"><strong className="font-mono text-[#065F46]">BSF / TDR</strong> Buildable sq ft / Transferable rights.</div>
              <div className="text-gray-800"><strong className="font-mono text-[#065F46]">CORE</strong> Main decision view.</div>
            </div>

            <div className="rounded-md border border-[#A7F3D0] bg-[#ECFDF5] p-2 text-[10px] space-y-0.5 leading-snug">
              <div className="font-bold uppercase tracking-wider text-[#065F46]">How to Present This Demo</div>
              <div className="text-gray-800 break-words">
                1. Case 1: Live Extraction ($45.0M).
                <br />
                2. Case 2: $0 stop.
                <br />
                3. Case 3: Reveal prior agreement (Withheld).
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Footer (Two clean lines) */}
      <div className="border-t border-[#A7F3D0] px-3 py-3 bg-[#ECFDF5]">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D1FAE5] border border-[#A7F3D0] text-[10px] font-bold text-[#065F46]">
            CW
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] font-bold text-[#065F46]">
                Cushman &amp; Wakefield
              </span>
              <span className="text-[10px] font-medium text-[#065F46]/90">
                NYC Development-Site Practice, Group 38, Demo
              </span>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
