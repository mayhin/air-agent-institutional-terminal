"use client"

import React, { useState, useMemo } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { 
  Radio, 
  TrendingUp, 
  ChevronRight,
  Zap,
  FileText,
  LineChart,
  ShieldAlert,
  Info,
  Sparkles,
  Download,
  Printer,
  X,
  CheckCircle2,
  Building,
  DollarSign,
  Percent,
  TrendingDown
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

interface IntelligenceFeedProps {
  isFullPage?: boolean
  onSeeMore?: () => void
  onCardClick?: (signal: any) => void
  maxItems?: number
}

const signals = [
  { id: "sig-1", time: "10:42 AM", type: "ULURP Filing", location: "Long Island City", description: "Department of City Planning proposes text amendment for LIC core.", confidence: "92%", impact: "+$12.0M", trend: "up", pinId: "y1" },
  { id: "sig-2", time: "10:18 AM", type: "Air Rights Transfer", location: "West Chelsea", description: "New transfer application filed for Block 695. Development site actively marketed.", confidence: "87%", impact: "+$8.2M", trend: "up", pinId: "r1" },
  { id: "sig-3", time: "9:54 AM", type: "Zoning Amendment", location: "Midtown East", description: "CB6 hearing scheduled for proposed C5-3 to C5-5 upgrade along 3rd Ave corridor.", confidence: "78%", impact: "+$5.1M", trend: "up", pinId: "r8" },
  { id: "sig-4", time: "9:31 AM", type: "Council Review", location: "Hudson Yards", description: "City Council subcommittee deferred vote on Western Rail Yard text amendment.", confidence: "65%", impact: "-$2.4M", trend: "down", pinId: "r5" },
  { id: "sig-5", time: "9:05 AM", type: "BSA Variance", location: "Upper West Side", description: "Application for height waiver at 200 Amsterdam denied. Immediate valuation impact.", confidence: "94%", impact: "-$14.2M", trend: "down", pinId: "g8" },
]

type SignalFilter = "All Signals" | "ULURP Filings" | "Air Rights Transfers" | "Zoning Changes" | "Market Intel"

export function IntelligenceFeed({ isFullPage = false, onSeeMore, onCardClick, maxItems }: IntelligenceFeedProps) {
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false)
  const [showThesis, setShowThesis] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState<SignalFilter>("All Signals")
  
  // Simulation Sliders (Kept dynamic)
  const [farBonus, setFarBonus] = useState([3.0])
  const [exitPrice, setExitPrice] = useState([450])
  
  const filteredSignals = useMemo(() => {
    return signals.filter(sig => {
      if (selectedFilter === "All Signals") return true
      if (selectedFilter === "ULURP Filings") return sig.type === "ULURP Filing"
      if (selectedFilter === "Air Rights Transfers") return sig.type === "Air Rights Transfer"
      if (selectedFilter === "Zoning Changes") return sig.type === "Zoning Amendment"
      if (selectedFilter === "Market Intel") return sig.type === "Council Review" || sig.type === "BSA Variance"
      return true
    })
  }, [selectedFilter])

  const displaySignals = maxItems ? filteredSignals.slice(0, maxItems) : filteredSignals

  const baseSqFt = 380000
  const baseValue = baseSqFt * 285
  const simulatedSqFt = baseSqFt * (1 + (farBonus[0] / 10))
  const simulatedValue = simulatedSqFt * exitPrice[0]
  const profitDelta = simulatedValue - baseValue

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="flex flex-col h-full w-full min-h-0 bg-background font-sans">
      {/* Feed Header */}
      <div className="p-4 border-b border-border flex items-center justify-between shrink-0 bg-background/95 backdrop-blur-md z-10">
        <div className="flex items-center gap-2">
          <Radio className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-bold tracking-tight uppercase text-foreground">
            Demo Signals - Feb 2026 snapshot
          </h2>
        </div>
        <Badge variant="secondary" className="bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] font-bold">
          DEMO SNAPSHOT
        </Badge>
      </div>

      {/* Filter Tabs (Full Page Mode) */}
      {isFullPage && (
        <div className="px-6 py-2.5 border-b border-border/80 bg-slate-950/60 flex items-center gap-2 flex-wrap shrink-0">
          {(["All Signals", "ULURP Filings", "Air Rights Transfers", "Zoning Changes", "Market Intel"] as SignalFilter[]).map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3 py-1.5 rounded text-[11px] font-bold transition-all ${
                selectedFilter === filter
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      )}

      {/* Main Scrollable Area - Houses both the signal cards AND the Alpha Analysis panel below */}
      <div className="flex-1 overflow-y-auto min-h-0 p-4 space-y-4">
        {displaySignals.map((signal) => (
          <div 
            key={signal.id} 
            onClick={() => {
              if (onCardClick) {
                onCardClick(signal)
              } else if (onSeeMore) {
                onSeeMore()
              }
            }}
            className="rounded-lg border border-border bg-card p-4 shadow-sm hover:border-primary/60 hover:bg-slate-900/40 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-2">
              <span className="text-[10px] font-bold text-muted-foreground">{signal.time} (Feb 2026)</span>
              <Badge variant="outline" className="text-[9px] font-bold uppercase py-0 bg-muted/50 border-border text-muted-foreground">
                {signal.type}
              </Badge>
            </div>
            <h3 className="text-[13px] font-bold text-foreground mb-1 group-hover:text-primary transition-colors flex items-center justify-between">
              <span>{signal.location}</span>
              <span className="text-[10px] text-primary/70 opacity-0 group-hover:opacity-100 transition-opacity font-normal">
                Inspect Parcel →
              </span>
            </h3>
            <p className="text-[11px] text-muted-foreground leading-relaxed mb-3 font-medium italic">
              &ldquo;{signal.description}&rdquo;
            </p>
            <div className="flex items-center justify-between pt-2.5 border-t border-border/50">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="h-3 w-3 text-success" />
                <span className="text-[11px] font-bold text-foreground/80">Confidence: {signal.confidence}</span>
              </div>
              <div className={`text-[12px] font-black flex items-center gap-1 ${signal.trend === 'up' ? 'text-success' : 'text-destructive'}`}>
                {signal.impact}
              </div>
            </div>
          </div>
        ))}

        {!isFullPage && onSeeMore && (
          <Button 
            variant="ghost" 
            className="w-full text-[11px] font-bold text-primary hover:bg-primary/5 group border border-dashed border-primary/20 h-10 mb-2"
            onClick={onSeeMore}
          >
            See More on Signal Feed
            <ChevronRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
          </Button>
        )}

        {/* Mandatory Demo Data Footnote */}
        <div className="pt-2 pb-1 text-[10.5px] text-slate-500 italic border-t border-slate-800">
          Demo data for class presentation. Not live market data.
        </div>

        {/* Full Page Mode: Alpha Analysis Panel (Positioned in-flow to prevent overlap or clipping) */}
        {isFullPage && (
          <div className="pt-4 pb-12">
            <div className="rounded-xl border border-primary/30 bg-card p-6 shadow-2xl max-w-5xl mx-auto space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary fill-primary" />
                  <h3 className="text-sm font-black text-foreground uppercase tracking-tight">
                    Signal Analysis: LIC Core Rezoning &amp; TDR Arbitrage
                  </h3>
                </div>
                <Badge variant="outline" className="border-blue-500/30 text-blue-400 text-[10px] font-mono">
                  Block 100 • Queens
                </Badge>
              </div>
              
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3 pt-1">
                {[
                  { label: "Current FAR", val: "5.0" },
                  { label: "Proposed FAR", val: "8.0" },
                  { label: "FAR Delta", val: "+3.0", highlight: true },
                  { label: "Tax Lots", val: "45" },
                  { label: "Sq Ft", val: "~380k" },
                  { label: "Avg $/BSF", val: "$285" }
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col border-r border-border last:border-0 pr-2">
                    <span className="text-[8px] uppercase font-bold text-muted-foreground tracking-tighter">{stat.label}</span>
                    <span className={`text-[15px] font-black ${stat.highlight ? 'text-primary' : 'text-foreground'}`}>{stat.val}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-border">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-[10px] font-bold text-muted-foreground tracking-tight">
                    Source Document: <span className="underline text-slate-300">City Record Filing 2024-LIC-01 (Adopted Feb 2026)</span>
                  </span>
                </div>
                
                <Button 
                  onClick={() => setIsSimulatorOpen(true)}
                  size="sm" 
                  className="h-9 text-[11px] font-bold bg-blue-600 hover:bg-blue-500 text-white gap-2 shadow-lg shadow-blue-900/30 px-4"
                >
                  <LineChart className="h-3.5 w-3.5" />
                  RUN ALPHA SENSITIVITY SIMULATOR
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ================= ALPHA SIMULATOR & ONE-PAGER DIALOG ================= */}
      <Dialog open={isSimulatorOpen} onOpenChange={(val) => { setIsSimulatorOpen(val); if(!val) setShowThesis(false); }}>
        <DialogContent className="sm:max-w-[760px] max-h-[90vh] overflow-y-auto bg-[#0F172A] border-slate-700 text-slate-200 shadow-2xl">
          <DialogHeader className="border-b border-slate-800 pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                  <Zap className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <DialogTitle className="text-lg font-bold text-white uppercase tracking-tight">
                    Cushman Alpha Sensitivity Simulator
                  </DialogTitle>
                  <DialogDescription className="text-slate-400 text-xs">
                    Dynamic valuation &amp; advisory underwriting • Block 100, Long Island City
                  </DialogDescription>
                </div>
              </div>
            </div>
          </DialogHeader>

          {/* Engine Briefing */}
          <div className="mt-2 p-3 bg-blue-600/10 border border-blue-500/20 rounded-lg flex items-start gap-2.5">
            <Info className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-300 leading-relaxed">
              <span className="text-blue-400 font-bold uppercase tracking-tight">Desk Underwriting:</span> Adjust the 
              <span className="text-white font-semibold"> Zoning Bonus</span> to simulate municipal rezoning outcomes. 
              The engine applies <span className="text-white font-semibold">Computational Law</span> to translate text amendments 
              into transferable development rights (TDR) and verified financial upside.
            </p>
          </div>

          {!showThesis ? (
            /* Simulator Controls & Sensitivity View */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
              <div className="space-y-6">
                <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Zoning Bonus (FAR)
                    </label>
                    <span className="text-sm font-mono font-bold text-emerald-400">+{farBonus[0].toFixed(1)} FAR</span>
                  </div>
                  <Slider 
                    value={farBonus} 
                    onValueChange={setFarBonus} 
                    max={6.0} 
                    step={0.1} 
                    className="py-1"
                  />
                  <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                    <span>Base: 0.0</span>
                    <span>Max Bonus: +6.0</span>
                  </div>
                </div>

                <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Market Exit ($/BSF)
                    </label>
                    <span className="text-sm font-mono font-bold text-blue-400">${exitPrice[0]}/BSF</span>
                  </div>
                  <Slider 
                    value={exitPrice} 
                    onValueChange={setExitPrice} 
                    min={250} 
                    max={650} 
                    step={10} 
                    className="py-1"
                  />
                  <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                    <span>$250/BSF</span>
                    <span>$650/BSF</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-amber-400">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span className="text-[10px] font-bold uppercase tracking-tight">Cushman Specialist Review Flag</span>
                  </div>
                  <p className="text-[10.5px] text-slate-400 italic leading-snug">
                    &ldquo;Community Board 2 commentary confirms support for Court Square density bonuses with mandatory inclusionary housing (MIH) set-asides.&rdquo;
                  </p>
                </div>
              </div>

              {/* Dynamic Sensitivity Outputs */}
              <div className="flex flex-col justify-between bg-slate-950 p-5 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                    Simulated Valuation Delta
                  </span>
                  <p className="text-3xl font-black text-white tracking-tighter mt-1">
                    ${(profitDelta / 1000000).toFixed(2)}M
                  </p>
                  <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">
                    +{Math.round((profitDelta / baseValue) * 100)}% over base valuation
                  </p>
                </div>

                <div className="space-y-3 my-4 py-3 border-y border-slate-800 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium">Yield on Cost</span>
                    <span className="font-mono font-bold text-white">8.4%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium">Equity Multiple</span>
                    <span className="font-mono font-bold text-white">2.1x</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium">IRR Delta</span>
                    <span className="font-mono font-bold text-emerald-400">+{Math.floor(farBonus[0] * 140)} bps</span>
                  </div>
                </div>

                <Button 
                  onClick={() => setShowThesis(true)}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-wider text-xs py-2.5 shadow-lg shadow-blue-900/30 gap-2"
                >
                  <Sparkles className="h-4 w-4" />
                  Generate Alpha One-Pager
                </Button>
              </div>
            </div>
          ) : (
            /* ================= THE ALPHA ONE-PAGER EXPORT VIEW ================= */
            <div className="space-y-5 py-3 animate-in fade-in duration-300">
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4 text-xs">
                
                {/* Institutional Document Header */}
                <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-blue-400 block">
                      Cushman &amp; Wakefield • NYC Development-Site Practice
                    </span>
                    <h3 className="text-base font-black text-white uppercase tracking-tight mt-0.5">
                      Alpha Investment One-Pager: LIC Core
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-mono text-slate-400 block">Snapshot Ref: CW-LIC-2026</span>
                    <span className="text-[10px] font-bold text-emerald-400">Underwriting Validated</span>
                  </div>
                </div>

                {/* EXACT SPECIFIED PARAMETERS & METRICS */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Transfer Price</span>
                    <span className="text-base font-black text-white font-mono">$315</span>
                    <span className="text-[9px] text-slate-500 block">/ sq ft</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Development Cost</span>
                    <span className="text-base font-black text-white font-mono">$850</span>
                    <span className="text-[9px] text-slate-500 block">/ sq ft</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Exit Cap</span>
                    <span className="text-base font-black text-white font-mono">4.75%</span>
                    <span className="text-[9px] text-slate-500 block">Terminal capitalization</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">JV Structure</span>
                    <span className="text-base font-black text-white font-mono">50/50</span>
                    <span className="text-[9px] text-slate-500 block">Sponsor / Capital split</span>
                  </div>
                </div>

                {/* EXACT SPECIFIED RETURN OUTPUTS */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Gross Value</span>
                    <span className="text-lg font-black text-white font-mono">$67.5M</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Net Profit</span>
                    <span className="text-lg font-black text-emerald-400 font-mono">$22.5M</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">ROI</span>
                    <span className="text-lg font-black text-blue-400 font-mono">68.4%</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Project IRR</span>
                    <span className="text-lg font-black text-emerald-400 font-mono">34.1%</span>
                  </div>
                </div>

                {/* Narrative Summary */}
                <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 text-[11px] leading-relaxed text-slate-300">
                  <span className="font-bold text-white uppercase text-[9px] tracking-wider block mb-1">
                    Advisory Desk Assessment:
                  </span>
                  Proposed C6-4 to C6-5 rezoning on Block 100 in Court Square creates an optimal air rights assemblage. At a transfer basis of $315/BSF and total development budget of $850/BSF, the site supports an institutional exit at 4.75% cap rate yielding <span className="text-emerald-400 font-bold">$22.5M in net profit</span> (68.4% ROI, 34.1% IRR).
                </div>
              </div>

              {/* ACTION BUTTONS (Download PDF, Print, Back to Simulator) */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <Button 
                  variant="outline" 
                  onClick={() => setShowThesis(false)}
                  className="w-full sm:w-auto border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-bold"
                >
                  ← Back to Simulator
                </Button>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <Button 
                    onClick={handlePrint}
                    variant="outline" 
                    className="flex-1 sm:flex-none border-slate-700 text-slate-200 hover:bg-slate-800 text-xs font-bold gap-2"
                  >
                    <Printer className="h-4 w-4" />
                    Print
                  </Button>

                  <a 
                    href="/downloads/alpha-one-pager.pdf" 
                    download="Cushman_Alpha_One_Pager_LIC_Core.pdf"
                    className="flex-1 sm:flex-none"
                  >
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold gap-2 shadow-lg shadow-blue-900/30"
                    >
                      <Download className="h-4 w-4" />
                      Download PDF
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}