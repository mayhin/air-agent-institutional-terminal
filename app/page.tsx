"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { DecisionDeskView } from "@/components/dashboard/decision-desk-view"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { MapView } from "@/components/dashboard/map-view"
import { IntelligenceFeed } from "@/components/dashboard/intelligence-feed"
import { WatchlistView } from "@/components/dashboard/watchlist-view"
import { ReportsView } from "@/components/dashboard/reports-view"
import { SettingsView } from "@/components/dashboard/settings-view"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  const [currentView, setCurrentView] = useState("decision-desk")
  const [focusedPinId, setFocusedPinId] = useState<string | undefined>(undefined)
  const [classroomMode, setClassroomMode] = useState(false)

  const toggleClassroomMode = () => {
    setClassroomMode((prev) => {
      const next = !prev
      if (next && currentView === "settings") {
        setCurrentView("decision-desk")
      }
      return next
    })
  }

  const handleSignalClick = (signal: any) => {
    if (signal.pinId) {
      setFocusedPinId(signal.pinId)
      setCurrentView("zoning-map")
    } else {
      setCurrentView("signals")
    }
  }

  return (
    <div className={`flex h-screen w-screen overflow-hidden bg-background font-sans ${classroomMode ? "text-[15px]" : ""}`}>
      <Sidebar currentView={currentView} onViewChange={setCurrentView} classroomMode={classroomMode} />

      <main className="flex flex-1 flex-col overflow-hidden min-w-0">
        {/* MANDATORY DEMO SNAPSHOT BADGE BANNER ACROSS ALL PAGES */}
        <div className="bg-slate-950 border-b border-slate-800 px-4 py-1.5 flex items-center justify-between shrink-0 z-40 select-none gap-2 print:hidden">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
              DEMO SNAPSHOT - Feb 2026 data - Not live
            </span>
            <button
              type="button"
              onClick={toggleClassroomMode}
              className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                classroomMode
                  ? "bg-blue-600 text-white border-blue-500 hover:bg-blue-500"
                  : "bg-slate-900 text-slate-300 border-slate-700 hover:text-white hover:border-slate-500"
              }`}
            >
              {classroomMode ? "Exit Classroom Mode" : "Classroom Mode"}
            </button>
            <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
              NYU Stern TECH-UB 01 Group 38 • Cushman &amp; Wakefield Decision Desk Demo
            </span>
          </div>
          <div className="text-[10.5px] text-slate-500 font-mono hidden md:inline">
            Group 38 • Mayank Hinduja, Aryan Jain, Julian Luger, Yejun Park
          </div>
        </div>

        {/* VIEW ROUTER */}
        {currentView === "decision-desk" ? (
          <div className="flex-1 overflow-hidden min-h-0">
            <DecisionDeskView classroomMode={classroomMode} />
          </div>
        ) : currentView === "dashboard" ? (
          <div className="flex flex-1 flex-col overflow-hidden min-h-0">
            <header className="border-b border-border bg-background px-4 py-3 shrink-0">
              <KpiCards onCardClick={(viewId) => setCurrentView(viewId)} />
            </header>
            
            <div className="flex flex-1 flex-row overflow-hidden bg-background min-h-0">
              <section className="relative flex-1 h-full min-w-0 border-r border-border">
                <div className="absolute inset-0 p-3">
                  <div className="relative h-full w-full group overflow-hidden rounded-lg border border-border bg-white">
                    <MapView isFullScreen={false} />
                    <div 
                      onClick={() => setCurrentView("zoning-map")}
                      className="absolute inset-0 z-10 flex items-center justify-center bg-slate-900/5 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <div className="bg-white/95 px-4 py-2 rounded-full shadow-lg border border-slate-200 text-[11px] font-bold text-slate-700 uppercase tracking-tight hover:bg-white">
                        Open Full Zoning Map &amp; Layers →
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <aside className="w-[380px] lg:w-[420px] shrink-0 bg-background overflow-hidden flex flex-col">
                <IntelligenceFeed 
                  onSeeMore={() => setCurrentView("signals")} 
                  onCardClick={handleSignalClick}
                  maxItems={2} 
                />
              </aside>
            </div>

            {/* Footnote on Dashboard */}
            <div className="px-4 py-1.5 bg-slate-950/80 border-t border-slate-800 text-[10px] text-slate-500 italic shrink-0">
              Demo data for class presentation. Not live market data.
            </div>
          </div>
        ) : currentView === "signals" ? (
          <div className="flex flex-1 flex-col h-full bg-[#0B1120] overflow-hidden min-h-0">
            <div className="px-6 py-4 border-b border-slate-800 shrink-0 w-full flex items-center justify-between">
              <div>
                <h1 className="text-xl font-black tracking-tight text-white uppercase">
                  Signal Intelligence Feed
                </h1>
                <p className="text-[12px] font-medium text-slate-400 mt-0.5">
                  Demo regulatory tracking and air rights volatility feed • Feb 2026 snapshot.
                </p>
              </div>
              <Badge variant="outline" className="border-slate-700 text-slate-400 text-[10px] font-mono">
                NYC Metropolitan Area
              </Badge>
            </div>
            
            <div className="flex-1 overflow-hidden min-h-0">
              <IntelligenceFeed isFullPage={true} />
            </div>
          </div>
        ) : currentView === "zoning-map" ? (
          <div className="flex-1 relative overflow-hidden min-h-0">
            <MapView isFullScreen={true} initialFocusId={focusedPinId} />
          </div>
        ) : currentView === "portfolio" ? (
          <div className="flex-1 overflow-y-auto bg-[#0F172A] min-h-0">
            <WatchlistView />
          </div>
        ) : currentView === "reports" ? (
          <div className="flex-1 overflow-y-auto bg-[#0F172A] min-h-0">
            <ReportsView />
          </div>
        ) : currentView === "settings" ? (
          <div className="flex-1 overflow-y-auto bg-[#0F172A] min-h-0">
            <SettingsView />
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-slate-950 text-slate-400 font-bold uppercase tracking-widest text-xs">
            Module Pending
          </div>
        )}
      </main>
    </div>
  )
}