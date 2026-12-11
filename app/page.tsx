"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { DecisionDeskView } from "@/components/dashboard/decision-desk-view"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { MapView } from "@/components/dashboard/map-view"
import { IntelligenceFeed } from "@/components/dashboard/intelligence-feed"
import { TopCompsTable } from "@/components/dashboard/top-comps-table"
import { WatchlistView } from "@/components/dashboard/watchlist-view"
import { ReportsView } from "@/components/dashboard/reports-view"
import { SettingsView } from "@/components/dashboard/settings-view"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Coins, AlertTriangle } from "lucide-react"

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

  const handleSignalClick = (signal: { pinId?: string }) => {
    if (signal.pinId) {
      setFocusedPinId(signal.pinId)
      setCurrentView("zoning-map")
    } else {
      setCurrentView("signals")
    }
  }

  return (
    <div className={`flex h-screen w-screen overflow-hidden bg-[#F0FDF4] text-gray-900 font-sans ${classroomMode ? "text-[15px]" : ""}`}>
      <Sidebar currentView={currentView} onViewChange={setCurrentView} classroomMode={classroomMode} />

      <main className="flex flex-1 flex-col overflow-hidden min-w-0">
        {/* Global Header (shown once across all views) */}
        <header className="bg-[#ECFDF5] border-b border-[#A7F3D0] px-5 py-2.5 flex items-center justify-between shrink-0 z-40 select-none gap-4 print:hidden">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wider bg-[#D1FAE5] text-[#065F46] border border-[#A7F3D0] whitespace-nowrap">
              DEMO SNAPSHOT - FEB 2026 DATA - NOT LIVE
            </span>
            <button
              type="button"
              onClick={toggleClassroomMode}
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                classroomMode
                  ? "bg-[#059669] text-white border-[#059669] hover:bg-emerald-700"
                  : "bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0] hover:bg-[#D1FAE5]"
              }`}
            >
              {classroomMode ? "EXIT CLASSROOM MODE" : "CLASSROOM MODE"}
            </button>
          </div>
          <div className="text-[11px] text-[#065F46] font-medium whitespace-nowrap hidden 2xl:block">
            Group 38 • Mayank Hinduja, Aryan Jain, Julian Luger, Yejun Park
          </div>
          <div className="text-[11px] text-[#065F46] font-semibold whitespace-nowrap hidden md:block 2xl:hidden">
            Group 38
          </div>
        </header>

        {/* View Router */}
        {currentView === "decision-desk" ? (
          <div className="flex-1 overflow-hidden min-h-0">
            <DecisionDeskView classroomMode={classroomMode} />
          </div>
        ) : currentView === "dashboard" ? (
          <div className="flex flex-1 flex-col overflow-y-auto min-h-0 p-5 gap-4 bg-[#F0FDF4]">
            {/* KPI Row */}
            <div className="shrink-0">
              <KpiCards onCardClick={(viewId) => setCurrentView(viewId)} />
            </div>

            {/* Map + Signal Feed Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[420px] flex-1">
              <section className="lg:col-span-8 flex flex-col min-h-[380px] rounded-lg border border-[#A7F3D0] bg-white overflow-hidden">
                <MapView isFullScreen={false} />
              </section>

              <aside className="lg:col-span-4 flex flex-col min-h-[380px] rounded-lg border border-[#A7F3D0] bg-[#F8FFFC] overflow-hidden">
                <IntelligenceFeed
                  onSeeMore={() => setCurrentView("signals")}
                  onCardClick={handleSignalClick}
                  maxItems={2}
                />
              </aside>
            </div>

            {/* Bottom Row: Transfer Inventory, Rezoning Risk, Top Comps */}
            <div className="grid grid-cols-1 2xl:grid-cols-3 gap-4 items-stretch shrink-0">
              <Card
                onClick={() => setCurrentView("zoning-map")}
                className="h-full bg-[#F8FFFC] border-[#A7F3D0] hover:border-[#059669] transition-colors cursor-pointer flex flex-col shadow-none overflow-hidden"
              >
                <CardHeader className="pb-2 pt-3.5 px-4 bg-[#ECFDF5] border-b border-[#A7F3D0] flex flex-row items-center justify-between space-y-0">
                  <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#065F46] flex items-center gap-2">
                    <Coins className="h-3.5 w-3.5 text-amber-600" strokeWidth={1.75} />
                    Transfer inventory (1)
                  </CardTitle>
                  <Badge variant="outline" className="text-[10px] border-amber-200 text-amber-800 bg-amber-50">
                    Active
                  </Badge>
                </CardHeader>
                <CardContent className="p-4 flex-1 flex flex-col justify-between gap-3 text-xs">
                  <div>
                    <p className="font-semibold text-gray-900">LIC Air Rights — Block 100</p>
                    <p className="text-gray-600 mt-1">24-02 44th Rd • <span className="font-mono">BBL 4-00100-0001</span></p>
                  </div>
                  <div className="pt-2.5 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-gray-600">Transfer value</span>
                    <span className="font-mono font-bold text-emerald-700">+$12.0M</span>
                  </div>
                </CardContent>
              </Card>

              <Card
                onClick={() => setCurrentView("zoning-map")}
                className="h-full bg-[#F8FFFC] border-[#A7F3D0] hover:border-[#059669] transition-colors cursor-pointer flex flex-col shadow-none overflow-hidden"
              >
                <CardHeader className="pb-2 pt-3.5 px-4 bg-[#ECFDF5] border-b border-[#A7F3D0] flex flex-row items-center justify-between space-y-0">
                  <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#065F46] flex items-center gap-2">
                    <AlertTriangle className="h-3.5 w-3.5 text-red-600" strokeWidth={1.75} />
                    Rezoning risk (1)
                  </CardTitle>
                  <Badge variant="outline" className="text-[10px] border-red-200 text-red-700 bg-red-50">
                    High Volatility
                  </Badge>
                </CardHeader>
                <CardContent className="p-4 flex-1 flex flex-col justify-between gap-3 text-xs">
                  <div>
                    <p className="font-semibold text-gray-900">West Chelsea site 2 — Block 695</p>
                    <p className="text-gray-600 mt-1">540 W 26th St • <span className="font-mono">BBL 1-00695-0001</span></p>
                  </div>
                  <div className="pt-2.5 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-gray-600">Rezoning exposure (risk)</span>
                    <span className="font-mono font-bold text-red-600">$8.2M at risk</span>
                  </div>
                </CardContent>
              </Card>

              <TopCompsTable />
            </div>
          </div>
        ) : currentView === "signals" ? (
          <div className="flex flex-1 flex-col h-full bg-[#F0FDF4] overflow-hidden min-h-0">
            <div className="px-6 py-4 border-b border-[#A7F3D0] bg-[#ECFDF5] shrink-0 w-full flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold tracking-tight text-gray-900 uppercase">
                  Signal Feed
                </h1>
                <p className="text-xs text-[#065F46] mt-0.5">
                  NYC regulatory tracking and air rights volatility feed
                </p>
              </div>
              <Badge variant="outline" className="border-[#A7F3D0] text-[#065F46] bg-[#D1FAE5] text-[11px] font-mono">
                NYC Metropolitan Area
              </Badge>
            </div>

            <div className="flex-1 overflow-y-auto min-h-0">
              <IntelligenceFeed isFullPage={true} />
            </div>
          </div>
        ) : currentView === "zoning-map" ? (
          <div className="flex-1 relative overflow-hidden min-h-0 bg-[#F0FDF4]">
            <MapView
              isFullScreen={true}
              initialFocusId={focusedPinId}
            />
          </div>
        ) : currentView === "portfolio" ? (
          <div className="flex-1 overflow-y-auto bg-[#F0FDF4] min-h-0">
            <WatchlistView onAddSite={() => setCurrentView("zoning-map")} />
          </div>
        ) : currentView === "reports" ? (
          <div className="flex-1 overflow-y-auto bg-[#F0FDF4] min-h-0">
            <ReportsView />
          </div>
        ) : currentView === "settings" ? (
          <div className="flex-1 overflow-y-auto bg-[#F0FDF4] min-h-0">
            <SettingsView />
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-[#F0FDF4] text-[#065F46] font-semibold uppercase tracking-widest text-xs">
            Module Pending
          </div>
        )}
      </main>
    </div>
  )
}
