"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Building2, Trash2, HardHat, TrendingUp, Zap, FileText, MapPin, Info } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

// 1. HARDCODED INSTITUTIONAL INTELLIGENCE
// This serves as the "Knowledge Base" for the demo, providing context for each NYC filing.
const PINS_DATA = [
  { 
    id: "r1", label: "West Chelsea Rezoning", area: "Chelsea", permits: 4, status: "Monitoring", marketComp: 280,
    breakdown: { nb: 0, alt1: 1, alt2: 3 }, 
    note: "Minor interior work detected; 1 major alteration (Alt-1) pending for use-change." 
  },
  { 
    id: "r5", label: "Hudson Yards Phase 2", area: "Midtown West", permits: 12, status: "High Volatility", marketComp: 410,
    breakdown: { nb: 2, alt1: 4, alt2: 6 }, 
    note: "Critical: Multiple New Building (NB) foundation permits filed for Phase 2 tower." 
  },
  { 
    id: "y2", label: "JPMorgan HQ / GCT", area: "Midtown East", permits: 42, status: "High Volatility", marketComp: 587,
    breakdown: { nb: 5, alt1: 12, alt2: 25 }, 
    note: "Institutional Alpha: Massive vertical expansion in progress; Alt-1 density injection confirmed." 
  },
  { 
    id: "g7", label: "Chelsea High Line", area: "Chelsea", permits: 8, status: "High Volatility", marketComp: 420,
    breakdown: { nb: 1, alt1: 2, alt2: 5 }, 
    note: "TDR injection confirmed via recent City Record filing for gallery block transfer." 
  }
]

export function WatchlistView() {
  const [watchlistItems, setWatchlistItems] = useState<any[]>([])
  const [selectedAsset, setSelectedAsset] = useState<any>(null)

  // LOGIC: Sync with LocalStorage to ensure map-tagged pins appear
  const loadWatchlist = () => {
    const savedIds = JSON.parse(localStorage.getItem("air-agent-watchlist") || "[]")
    const enrichedData = savedIds.map((id: string) => {
      // Find the hardcoded intel for the ID, or provide a generic fallback
      return PINS_DATA.find(p => p.id === id) || { 
        id,
        label: "Strategic Site Node", area: "Manhattan Core", permits: 2, status: "Monitoring", marketComp: 315,
        breakdown: { nb: 0, alt1: 0, alt2: 2 }, note: "Standard agent monitoring active for this BBL."
      }
    })
    setWatchlistItems(enrichedData)
  }

  useEffect(() => {
    loadWatchlist()
    // Listen for updates from the map view
    window.addEventListener('storage', loadWatchlist)
    return () => window.removeEventListener('storage', loadWatchlist)
  }, [])

  const removeItem = (id: string) => {
    const updatedIds = watchlistItems.filter(item => item.id !== id).map(item => item.id)
    localStorage.setItem("air-agent-watchlist", JSON.stringify(updatedIds))
    loadWatchlist()
  }

  return (
<div className="p-8 space-y-8 w-full font-sans bg-[#0F172A] min-h-full text-slate-200">
          <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">Portfolio Watchlist</h2>
          <p className="text-[13px] text-slate-400 mt-1 font-medium tracking-tight">Institutional Terminal: Real-Time Regulatory Intelligence</p>
        </div>
        <Badge className="bg-blue-600/10 text-blue-400 border border-blue-600/20 px-4 py-1.5 font-bold uppercase tracking-widest text-[10px]">
          {watchlistItems.length} Tracking Nodes Active
        </Badge>
      </div>

      {/* Top Level KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900 border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-emerald-500 mb-2 text-[10px] font-bold uppercase tracking-widest">
              <TrendingUp className="h-4 w-4" /> Market Comp Avg
            </div>
            <div className="text-3xl font-black text-white">$429<span className="text-sm font-medium text-slate-500 ml-2">/ BSF</span></div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-amber-500 mb-2 text-[10px] font-bold uppercase tracking-widest">
              <HardHat className="h-4 w-4" /> Portfolio Filings
            </div>
            <div className="text-3xl font-black text-white">
              {watchlistItems.reduce((acc, curr) => acc + curr.permits, 0)}
              <span className="text-sm font-medium text-slate-500 ml-2 uppercase">Active</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-blue-500 mb-2 text-[10px] font-bold uppercase tracking-widest">
              <Zap className="h-4 w-4" /> Agent Status
            </div>
            <div className="text-3xl font-black text-white uppercase tracking-tighter">Live Terminal</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-900 border-slate-800 shadow-2xl overflow-hidden rounded-xl border-t-blue-500/20">
        <Table>
          <TableHeader className="bg-slate-950/50">
            <TableRow className="border-slate-800 hover:bg-transparent">
              <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest px-8 py-5 text-left">Asset Intelligence</TableHead>
              <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Valuation ($/BSF)</TableHead>
              <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest text-center">DOB Filings</TableHead>
              <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest text-center">Signal</TableHead>
              <TableHead className="text-right text-[10px] font-black uppercase text-slate-500 tracking-widest px-8">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {watchlistItems.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-32 text-slate-600">
                  <Building2 className="h-12 w-12 mx-auto mb-4 opacity-10 text-white" />
                  <p className="text-sm font-bold uppercase tracking-widest opacity-30 tracking-widest">Portfolio Offline</p>
                  <p className="text-xs mt-2 text-slate-500 uppercase font-medium tracking-tight">Select sites on the Zoning Map to begin monitoring.</p>
                </TableCell>
              </TableRow>
            ) : (
              watchlistItems.map((item) => (
                <TableRow key={item.id} className="group border-slate-800 hover:bg-slate-800/30 transition-all">
                  <TableCell className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-800 group-hover:border-blue-500/40 transition-colors">
                        <MapPin className="h-5 w-5 text-slate-600 group-hover:text-blue-500 transition-colors" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-white text-[15px] tracking-tight">{item.label}</span>
                        <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">{item.area}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-lg text-white">${item.marketComp}</span>
                      <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <button onClick={() => setSelectedAsset(item)} className="hover:scale-105 transition-transform active:scale-95">
                      <Badge className="bg-slate-950 text-amber-500 border border-amber-500/30 px-3 cursor-pointer hover:bg-slate-900 transition-colors">
                        {item.permits} ACTIVE
                      </Badge>
                    </button>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className={cn(
                      "text-[10px] font-black px-3 py-1 border-none uppercase tracking-tighter shadow-sm",
                      item.status === "High Volatility" 
                        ? "bg-red-500/10 text-red-500 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]" 
                        : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    )}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right px-8">
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-600 hover:text-red-400 hover:border-red-400/40 transition-all"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* INTELLIGENCE DRILL-DOWN DIALOG */}
      <Dialog open={!!selectedAsset} onOpenChange={() => setSelectedAsset(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-slate-200 sm:max-w-lg shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2 text-xl font-bold">
              <HardHat className="text-amber-500 h-6 w-6" /> DOB Intelligence Sync
            </DialogTitle>
            <DialogDescription className="text-slate-500 uppercase text-[10px] font-black tracking-widest pt-1 border-b border-slate-800 pb-2">
              {selectedAsset?.label} • {selectedAsset?.area}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="space-y-3">
              {/* NB (New Building) Detail */}
              <div className="bg-slate-950 p-4 rounded-xl border border-red-500/20 flex justify-between items-center group">
                <div>
                  <p className="text-[10px] font-black text-red-500 uppercase tracking-tighter">NB (New Building)</p>
                  <p className="text-[11px] text-slate-500 max-w-[240px]">Ground-up development. Direct catalyst for site density utilization.</p>
                </div>
                <p className="text-3xl font-black text-white px-4">{selectedAsset?.breakdown.nb}</p>
              </div>

              {/* Alt-1 (Major Alteration) Detail */}
              <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/20 flex justify-between items-center group">
                <div>
                  <p className="text-[10px] font-black text-amber-500 uppercase tracking-tighter">Alt-1 (Major Alteration)</p>
                  <p className="text-[11px] text-slate-500 max-w-[240px]">Significant structural change or change in use (e.g., Office to Resi).</p>
                </div>
                <p className="text-3xl font-black text-white px-4">{selectedAsset?.breakdown.alt1}</p>
              </div>

              {/* Alt-2 (Minor Alteration) Detail */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center group">
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">Alt-2 (Standard Work)</p>
                  <p className="text-[11px] text-slate-500 max-w-[240px]">Interior fit-outs and mechanical upgrades. Signals tenant CAPEX interest.</p>
                </div>
                <p className="text-3xl font-black text-white px-4">{selectedAsset?.breakdown.alt2}</p>
              </div>
            </div>

            <div className="bg-blue-600/5 border border-blue-600/20 p-5 rounded-xl flex gap-4 items-start shadow-inner">
              <div className="h-8 w-8 rounded bg-blue-600/20 flex items-center justify-center shrink-0">
                <Info className="h-5 w-5 text-blue-400" />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Agent Insights</p>
                <p className="text-sm text-slate-200 leading-relaxed font-medium italic">
                  "{selectedAsset?.note}"
                </p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}