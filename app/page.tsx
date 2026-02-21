"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { MapView } from "@/components/dashboard/map-view"
import { IntelligenceFeed } from "@/components/dashboard/intelligence-feed"
import { WatchlistView } from "@/components/dashboard/watchlist-view"
import { ReportsView } from "@/components/dashboard/reports-view"
import { SettingsView } from "@/components/dashboard/settings-view"

export default function DashboardPage() {
  const [currentView, setCurrentView] = useState("dashboard")

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />

      <main className="flex flex-1 flex-col overflow-hidden">
        {currentView === "dashboard" ? (
          <>
            <header className="border-b border-border bg-background px-4 py-3 shrink-0">
              <KpiCards />
            </header>
            
            <div className="flex flex-1 flex-row overflow-hidden bg-background">
              <section className="relative flex-1 h-full min-w-0 border-r border-border">
                <div className="absolute inset-0 p-3">
                  <div className="relative h-full w-full group overflow-hidden rounded-lg border border-border bg-white">
                    <MapView isFullScreen={false} />
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-900/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <div className="bg-white/95 px-4 py-2 rounded-full shadow-lg border border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-tight">
                        Select "Zoning Map" for Interactive Intelligence
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <aside className="flex-1 shrink-0 bg-background overflow-hidden">
                <IntelligenceFeed 
                  onSeeMore={() => setCurrentView("signals")} 
                  maxItems={2} 
                />
              </aside>
            </div>
          </>
        ) : currentView === "signals" ? (
          <div className="flex flex-1 flex-col h-full bg-[#0B1120] overflow-hidden">
             {/* OPTIMIZED: Removed max-w constraints to allow full-width institutional density */}
             <div className="px-8 py-8 border-b border-slate-800 shrink-0 w-full">
                <h1 className="text-2xl font-black tracking-tighter text-white uppercase">Intelligence Terminal</h1>
                <p className="text-[13px] font-medium text-slate-400 mt-1">Real-time regulatory tracking and air rights volatility feed.</p>
             </div>
             <div className="flex-1 overflow-y-auto">
                {/* OPTIMIZED: Removed max-w-6xl and mx-auto to eliminate side gaps */}
                <div className="h-full w-full p-8">
                   <IntelligenceFeed isFullPage={true} />
                </div>
             </div>
          </div>
        ) : currentView === "zoning-map" ? (
          <div className="flex-1 relative">
            <MapView isFullScreen={true} />
          </div>
        ) : currentView === "portfolio" ? (
          <div className="flex-1 overflow-y-auto bg-white">
            <WatchlistView />
          </div>
        ) : currentView === "reports" ? (
          <div className="flex-1 overflow-y-auto">
            <ReportsView />
          </div>
        ) : currentView === "settings" ? (
          <div className="flex-1 overflow-y-auto bg-[#0F172A]">
            <SettingsView />
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-slate-50 text-slate-400 font-bold uppercase tracking-widest text-xs">
            Module Pending
          </div>
        )}
      </main>
    </div>
  )
}