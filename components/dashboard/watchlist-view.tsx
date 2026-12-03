"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Building2, Trash2, HardHat, TrendingUp, Zap, MapPin, Info } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

// FULL INSTITUTIONAL KNOWLEDGE BASE
// Matches every pin ID from the MapView to provide specific neighborhood and permit data.
const PINS_DATA = [
  // REZONING SIGNALS (RED)
  { id: "r1", label: "West Chelsea Rezoning", area: "Chelsea", permits: 4, status: "High Volatility", marketComp: 280, breakdown: { nb: 0, alt1: 1, alt2: 3 }, note: "Regulatory volatility detected; Alt-1 use-change pending." },
  { id: "r2", label: "FiDi East", area: "Financial District", permits: 6, status: "High Volatility", marketComp: 310, breakdown: { nb: 0, alt1: 2, alt2: 4 }, note: "Commercial-to-residential pivot confirmed via Article 7-B credits." },
  { id: "r3", label: "Williamsburg North", area: "Brooklyn", permits: 3, status: "Monitoring", marketComp: 245, breakdown: { nb: 1, alt1: 0, alt2: 2 }, note: "Mixed-use text amendment in progress for N 7th St corridor." },
  { id: "r4", label: "Harlem Corridor", area: "Upper Manhattan", permits: 5, status: "Monitoring", marketComp: 195, breakdown: { nb: 1, alt1: 1, alt2: 3 }, note: "Density alignment shift detected for 125th St frontage." },
  { id: "r5", label: "Hudson Yards Phase 2", area: "Midtown West", permits: 12, status: "High Volatility", marketComp: 540, breakdown: { nb: 2, alt1: 4, alt2: 6 }, note: "Critical: High-impact FAR shift for 11th Ave assemblage." },
  { id: "r6", label: "Gowanus Canal", area: "Brooklyn", permits: 18, status: "High Volatility", marketComp: 220, breakdown: { nb: 5, alt1: 3, alt2: 10 }, note: "MIH implementation phase; significant ground-up NB volume." },
  { id: "r7", label: "SoHo/NoHo Plan", area: "Downtown", permits: 7, status: "Monitoring", marketComp: 410, breakdown: { nb: 0, alt1: 3, alt2: 4 }, note: "Institutional density shift; Quality Housing Program validation." },
  { id: "r8", label: "East Midtown", area: "Midtown East", permits: 9, status: "Monitoring", marketComp: 480, breakdown: { nb: 1, alt1: 2, alt2: 6 }, note: "Special Midtown District height variance approved for 3rd Ave." },

  // TRANSFER INVENTORY (GOLD)
  { id: "y1", label: "LIC Air Rights", area: "Long Island City", permits: 2, status: "Monitoring", marketComp: 185, breakdown: { nb: 0, alt1: 0, alt2: 2 }, note: "32,010 sq ft transfer inventory identified on Block 100 (Transfer value: +$12.0M)." },
  { id: "y2", label: "Grand Central Terminal", area: "Midtown East", permits: 42, status: "High Volatility", marketComp: 587, breakdown: { nb: 5, alt1: 12, alt2: 25 }, note: "Massive landmark transfer; highest TDR value-unlock in Manhattan." },
  { id: "y3", label: "Court Square TDR", area: "Long Island City", permits: 4, status: "Monitoring", marketComp: 210, breakdown: { nb: 1, alt1: 1, alt2: 2 }, note: "High-density M.1-5/R9 assemblage; excess FAR available." },
  { id: "y4", label: "UES Development Site", area: "Upper East Side", permits: 1, status: "Monitoring", marketComp: 320, breakdown: { nb: 0, alt1: 0, alt2: 1 }, note: "E 72nd St unused FAR confirmed; 18.5k sq ft available." },
  { id: "y5", label: "DUMBO Waterfront", area: "Brooklyn", permits: 3, status: "Monitoring", marketComp: 290, breakdown: { nb: 0, alt1: 1, alt2: 2 }, note: "Air rights easement detected for waterfront over-build." },
  { id: "y6", label: "Seaport District", area: "Financial District", permits: 5, status: "Monitoring", marketComp: 340, breakdown: { nb: 1, alt1: 1, alt2: 3 }, note: "Historic Pier TDRs confirmed; waterfront synergy play." },
  { id: "y7", label: "Meatpacking TDR", area: "West Village", permits: 4, status: "Monitoring", marketComp: 410, breakdown: { nb: 0, alt1: 2, alt2: 2 }, note: "Special West Chelsea District commercial air rights inventory." },
  { id: "y8", label: "Downtown BK Alpha", area: "Brooklyn", permits: 8, status: "High Volatility", marketComp: 260, breakdown: { nb: 2, alt1: 2, alt2: 4 }, note: "Albee Square West excess tower capacity; C6-4 validation." },

  // APPROVED UNLOCKS & AMBER REVIEW
  { id: "g1", label: "Flatiron District - Needs a human", area: "Flatiron", permits: 4, status: "Amber - Withheld", marketComp: 0, breakdown: { nb: 0, alt1: 1, alt2: 3 }, note: "BBL 1-00850-0012 • Amber: Prior agreement review pending. Withheld - pending evidence." },
  { id: "g2", label: "Civic Center Validation", area: "Financial District", permits: 2, status: "Monitoring", marketComp: 275, breakdown: { nb: 0, alt1: 0, alt2: 2 }, note: "Realized financial upside from C6-4 commercial validation." },
  { id: "g3", label: "Lincoln Center North", area: "Upper West Side", permits: 6, status: "High Volatility", marketComp: 440, breakdown: { nb: 1, alt1: 2, alt2: 3 }, note: "Broadway Transit Bonus confirmed; +25k sq ft validated." },
  { id: "g4", label: "Brooklyn Heights Upside", area: "Brooklyn", permits: 3, status: "Monitoring", marketComp: 310, breakdown: { nb: 0, alt1: 1, alt2: 2 }, note: "Landmarks Variance height increase confirmed for residential use." },
  { id: "g5", label: "Gantry Plaza Alpha", area: "Long Island City", permits: 5, status: "Monitoring", marketComp: 225, breakdown: { nb: 1, alt1: 1, alt2: 3 }, note: "Special LIC District waterfront density locked; Center Blvd site." },
  { id: "g6", label: "Battery Park West", area: "Financial District", permits: 3, status: "Monitoring", marketComp: 295, breakdown: { nb: 0, alt1: 1, alt2: 2 }, note: "Public Plaza Bonus validated for resiliency capitalization play." },
  { id: "g7", label: "Chelsea High Line", area: "Chelsea", permits: 14, status: "High Volatility", marketComp: 420, breakdown: { nb: 3, alt1: 4, alt2: 7 }, note: "Special West Chelsea District density bonus; elevated park synergy." },
  { id: "g8", label: "UWS Transit Unlock", area: "Upper West Side", permits: 5, status: "Monitoring", marketComp: 385, breakdown: { nb: 1, alt1: 1, alt2: 3 }, note: "Subway Improvement Bonus validated for TOD development." }
]

export function WatchlistView() {
  const [watchlistItems, setWatchlistItems] = useState<any[]>([])
  const [selectedAsset, setSelectedAsset] = useState<any>(null)

  const loadWatchlist = () => {
    const savedIds = JSON.parse(localStorage.getItem("air-agent-watchlist") || "[]")
    const enrichedData = savedIds.map((id: string) => {
      return PINS_DATA.find(p => p.id === id) || { 
        id, label: "Unknown Asset", area: "Manhattan", permits: 0, status: "Monitoring", marketComp: 0,
        breakdown: { nb: 0, alt1: 0, alt2: 0 }, note: "Loading intelligence..."
      }
    })
    setWatchlistItems(enrichedData)
  }

  useEffect(() => {
    loadWatchlist()
    window.addEventListener('storage', loadWatchlist)
    return () => window.removeEventListener('storage', loadWatchlist)
  }, [])

  const removeItem = (id: string) => {
    const currentIds = JSON.parse(localStorage.getItem("air-agent-watchlist") || "[]")
    const updatedIds = currentIds.filter((itemId: string) => itemId !== id)
    localStorage.setItem("air-agent-watchlist", JSON.stringify(updatedIds))
    loadWatchlist()
    window.dispatchEvent(new Event('storage'))
  }

  return (
    <div className="p-8 space-y-8 w-full font-sans bg-[#0F172A] min-h-full text-slate-200">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">Portfolio Watchlist</h2>
          <p className="text-[13px] text-slate-400 mt-1 font-medium tracking-tight uppercase">Cushman Reviewed Advisory: Monitored Parcels &amp; Precedent History</p>
        </div>
        <Badge className="bg-emerald-600/10 text-emerald-400 border border-emerald-600/20 px-4 py-1.5 font-bold uppercase tracking-widest text-[10px]">
          {watchlistItems.length} {watchlistItems.length === 1 ? "Tracking Node" : "Tracking Nodes"} Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900 border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-emerald-500 mb-2 text-[10px] font-bold uppercase tracking-widest">
              <TrendingUp className="h-4 w-4" /> Market Comp Avg
            </div>
            <div className="text-3xl font-black text-white">
              ${watchlistItems.length > 0 ? Math.round(watchlistItems.reduce((acc, curr) => acc + curr.marketComp, 0) / watchlistItems.length) : 0}
              <span className="text-sm font-medium text-slate-500 ml-2">/ BSF</span>
            </div>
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
              <Zap className="h-4 w-4" /> Signal Integrity
            </div>
            <div className="text-2xl font-black text-white uppercase tracking-tight">Demo Snapshot (Feb 2026)</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-900 border-slate-800 shadow-2xl overflow-hidden rounded-xl border-t-emerald-500/20">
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
                  <p className="text-sm font-bold uppercase tracking-widest opacity-30">Portfolio Offline</p>
                  <p className="text-xs mt-2 text-slate-500 uppercase font-medium">Select sites on the Zoning Map to begin monitoring.</p>
                </TableCell>
              </TableRow>
            ) : (
              watchlistItems.map((item) => (
                <TableRow key={item.id} className="group border-slate-800 hover:bg-slate-800/30 transition-all">
                  <TableCell className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-800 group-hover:border-emerald-500/40 transition-colors">
                        <MapPin className="h-5 w-5 text-slate-600 group-hover:text-emerald-500 transition-colors" />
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
                      <Badge className="bg-slate-950 text-amber-500 border border-amber-500/30 px-3 cursor-pointer hover:bg-slate-900">
                        {item.permits} ACTIVE
                      </Badge>
                    </button>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className={cn(
                      "text-[10px] font-black px-3 py-1 border-none uppercase tracking-tighter",
                      item.status === "High Volatility" 
                        ? "bg-red-500/10 text-red-500 border border-red-500/20" 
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

      <Dialog open={!!selectedAsset} onOpenChange={() => setSelectedAsset(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-slate-200 sm:max-w-lg">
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
              <div className="bg-slate-950 p-4 rounded-xl border border-red-500/20 flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-black text-red-500 uppercase">NB (New Building)</p>
                  <p className="text-[11px] text-slate-500 max-w-[240px]">Ground-up development. Site density utilization play.</p>
                </div>
                <p className="text-3xl font-black text-white px-4">{selectedAsset?.breakdown.nb}</p>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/20 flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-black text-amber-500 uppercase">Alt-1 (Major Alteration)</p>
                  <p className="text-[11px] text-slate-500 max-w-[240px]">Significant structural change or change in use.</p>
                </div>
                <p className="text-3xl font-black text-white px-4">{selectedAsset?.breakdown.alt1}</p>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase">Alt-2 (Standard Work)</p>
                  <p className="text-[11px] text-slate-500 max-w-[240px]">Interior fit-outs and mechanical upgrades.</p>
                </div>
                <p className="text-3xl font-black text-white px-4">{selectedAsset?.breakdown.alt2}</p>
              </div>
            </div>
            <div className="bg-emerald-600/5 border border-emerald-600/20 p-5 rounded-xl flex gap-4 items-start">
              <div className="h-8 w-8 rounded bg-emerald-600/20 flex items-center justify-center shrink-0">
                <Info className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Market Alpha Insight</p>
                <p className="text-sm text-slate-200 leading-relaxed font-medium italic">"{selectedAsset?.note}"</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}