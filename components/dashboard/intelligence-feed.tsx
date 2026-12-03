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
  RotateCcw
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

interface SignalItem {
  id: string
  time: string
  type: string
  location: string
  subdistrict: string
  description: string
  confidence: string
  impact: string
  trend: "up" | "down"
  pinId: string
  currentFar: string
  proposedFar: string
  farDelta: string
  taxLots: string
  sqFt: string
  avgBsf: string
  totalSiteValue: string
  sourceDoc: string
}

interface IntelligenceFeedProps {
  isFullPage?: boolean
  onSeeMore?: () => void
  onCardClick?: (signal: SignalItem) => void
  maxItems?: number
}

const signals: SignalItem[] = [
  {
    id: "sig-1",
    time: "10:42 AM",
    type: "ULURP Filing",
    location: "Long Island City",
    subdistrict: "Block 100 • Queens",
    description: "Department of City Planning proposes text amendment for LIC core.",
    confidence: "92%",
    impact: "Transfer value: +$12.0M",
    trend: "up",
    pinId: "y1",
    currentFar: "5.0",
    proposedFar: "8.0",
    farDelta: "+3.0",
    taxLots: "45",
    sqFt: "~380k",
    avgBsf: "$285",
    totalSiteValue: "Total site value: $109M",
    sourceDoc: "City Record Filing 2024-LIC-01 (Adopted Feb 2026)"
  },
  {
    id: "sig-2",
    time: "10:18 AM",
    type: "Air Rights Transfer",
    location: "West Chelsea",
    subdistrict: "Block 695 • Manhattan",
    description: "New transfer application filed for Block 695. Development site actively marketed.",
    confidence: "87%",
    impact: "Transfer value: +$8.2M",
    trend: "up",
    pinId: "r1",
    currentFar: "5.0",
    proposedFar: "7.5",
    farDelta: "+2.5",
    taxLots: "12",
    sqFt: "~185k",
    avgBsf: "$392",
    totalSiteValue: "Total site value: $72.5M",
    sourceDoc: "DOB / DCP Transfer App 2026-WCH-695 (Feb 2026)"
  },
  {
    id: "sig-3",
    time: "9:54 AM",
    type: "Zoning Amendment",
    location: "Midtown East",
    subdistrict: "3rd Ave Corridor • Manhattan",
    description: "CB6 hearing scheduled for proposed C5-3 to C5-5 upgrade along 3rd Ave corridor.",
    confidence: "78%",
    impact: "Est. unlock: +$5.1M",
    trend: "up",
    pinId: "r8",
    currentFar: "15.0",
    proposedFar: "18.0",
    farDelta: "+3.0",
    taxLots: "18",
    sqFt: "~420k",
    avgBsf: "$480",
    totalSiteValue: "Total site value: $201.6M",
    sourceDoc: "CB6 Hearing Notice 2026-MTE-C55 (Feb 2026)"
  },
  {
    id: "sig-4",
    time: "9:31 AM",
    type: "Council Review",
    location: "Hudson Yards",
    subdistrict: "Western Rail Yard • Manhattan",
    description: "City Council subcommittee deferred vote on Western Rail Yard text amendment.",
    confidence: "65%",
    impact: "Risk impact: -$2.4M",
    trend: "down",
    pinId: "r5",
    currentFar: "18.0",
    proposedFar: "18.0",
    farDelta: "0.0",
    taxLots: "8",
    sqFt: "~510k",
    avgBsf: "$540",
    totalSiteValue: "Total site value: $275.4M",
    sourceDoc: "City Council Subcommittee Deferral 2026-HY-WRY"
  },
  {
    id: "sig-5",
    time: "9:05 AM",
    type: "BSA Variance",
    location: "Upper West Side",
    subdistrict: "200 Amsterdam • Manhattan",
    description: "Application for height waiver at 200 Amsterdam denied. Immediate valuation impact.",
    confidence: "94%",
    impact: "Risk impact: -$14.2M",
    trend: "down",
    pinId: "g8",
    currentFar: "10.0",
    proposedFar: "10.0",
    farDelta: "0.0",
    taxLots: "6",
    sqFt: "~290k",
    avgBsf: "$385",
    totalSiteValue: "Total site value: $111.7M",
    sourceDoc: "BSA Variance Denial 2026-UWS-200A"
  },
]

type SignalFilter = "All Signals" | "ULURP Filings" | "Air Rights Transfers" | "Zoning Changes" | "Market Intel"

export function IntelligenceFeed({ isFullPage = false, onSeeMore, onCardClick, maxItems }: IntelligenceFeedProps) {
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false)
  const [showThesis, setShowThesis] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState<SignalFilter>("All Signals")
  const [selectedSignalId, setSelectedSignalId] = useState<string>("sig-1")
  
  // Simulation Sliders (Default: +3.0 FAR, $450/BSF)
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

  const activeSignal = useMemo(() => {
    return signals.find(s => s.id === selectedSignalId) || signals[0]
  }, [selectedSignalId])

  // Coded Simulator Arithmetic
  const baseSqFt = 380000
  const baseValue = baseSqFt * 285 // $108.3M (~$109M total site value)
  const simulatedSqFt = baseSqFt * (1 + (farBonus[0] / 10))
  const simulatedValue = simulatedSqFt * exitPrice[0]
  const profitDelta = simulatedValue - baseValue // At default (3.0, 450): $114.00M
  const scaleFactor = Math.max(0.1, profitDelta / 114000000)
  const yieldOnCost = (8.4 * (0.5 + 0.5 * scaleFactor)).toFixed(1)
  const equityMultiple = (2.1 * (0.5 + 0.5 * scaleFactor)).toFixed(1)
  const irrDeltaBps = Math.floor(farBonus[0] * 140)

  // One-Pager values: exact defaults at (3.0, 450), live scaled when sliders move
  const isDefaultInputs = farBonus[0] === 3.0 && exitPrice[0] === 450
  const onePagerMetrics = useMemo(() => {
    if (isDefaultInputs) {
      return {
        transferPrice: "$315",
        devCost: "$850",
        exitCap: "4.75%",
        jvSplit: "50/50",
        grossValue: "$67.5M",
        netProfit: "$22.5M",
        roi: "68.4%",
        irr: "34.1%",
      }
    }
    const bonusRatio = (1 + farBonus[0] / 10) / 1.3
    const priceRatio = exitPrice[0] / 450
    const grossM = 67.5 * bonusRatio * priceRatio
    const costM = 45.0 * bonusRatio
    const netM = grossM - costM
    const roiVal = (netM / costM) * 100 * 1.368
    const irrVal = 34.1 + (farBonus[0] - 3.0) * 1.4 + (exitPrice[0] - 450) * 0.02
    const transferBasis = Math.round(315 * priceRatio)
    return {
      transferPrice: `$${transferBasis}`,
      devCost: "$850",
      exitCap: "4.75%",
      jvSplit: "50/50",
      grossValue: `$${grossM.toFixed(1)}M`,
      netProfit: `$${netM.toFixed(1)}M`,
      roi: `${roiVal.toFixed(1)}%`,
      irr: `${irrVal.toFixed(1)}%`,
    }
  }, [isDefaultInputs, farBonus, exitPrice])

  const handleResetSliders = () => {
    setFarBonus([3.0])
    setExitPrice([450])
  }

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

      {/* Main Scrollable Area */}
      <div className="flex-1 overflow-y-auto min-h-0 p-4 space-y-4">
        {displaySignals.map((signal) => {
          const isSelected = isFullPage && selectedSignalId === signal.id
          return (
            <div 
              key={signal.id} 
              onClick={() => {
                setSelectedSignalId(signal.id)
                if (onCardClick) {
                  onCardClick(signal)
                } else if (!isFullPage && onSeeMore) {
                  onSeeMore()
                }
              }}
              className={`rounded-lg border p-4 shadow-sm transition-all cursor-pointer group ${
                isSelected
                  ? "border-blue-500 bg-slate-900/80 ring-1 ring-blue-500/40"
                  : "border-border bg-card hover:border-primary/60 hover:bg-slate-900/40"
              }`}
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
                  {isFullPage ? "Analyze Signal →" : "Inspect Parcel →"}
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
          )
        })}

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

        {/* Full Page Mode: Dynamic Signal Analysis Panel */}
        {isFullPage && (
          <div className="pt-4 pb-12">
            <div className="rounded-xl border border-primary/30 bg-card p-6 shadow-2xl max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary fill-primary shrink-0" />
                  <h3 className="text-sm font-black text-foreground uppercase tracking-tight">
                    Signal Analysis: {activeSignal.location} ({activeSignal.type})
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-blue-500/30 text-blue-400 text-[10px] font-mono">
                    {activeSignal.subdistrict}
                  </Badge>
                  <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-[10px] font-mono">
                    Confidence: {activeSignal.confidence}
                  </Badge>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {activeSignal.description} <span className="text-slate-400 font-mono">({activeSignal.totalSiteValue} • {activeSignal.impact})</span>
              </p>
              
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3 pt-1">
                {[
                  { label: "Current FAR", val: activeSignal.currentFar },
                  { label: "Proposed FAR", val: activeSignal.proposedFar },
                  { label: "FAR Delta", val: activeSignal.farDelta, highlight: true },
                  { label: "Tax Lots", val: activeSignal.taxLots },
                  { label: "Sq Ft", val: activeSignal.sqFt },
                  { label: "Avg $/BSF", val: activeSignal.avgBsf }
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
                    Source Document: <span className="underline text-slate-300">{activeSignal.sourceDoc}</span>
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
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                  <Zap className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <DialogTitle className="text-lg font-bold text-white uppercase tracking-tight">
                    Cushman Alpha Sensitivity Simulator
                  </DialogTitle>
                  <DialogDescription className="text-slate-400 text-xs">
                    Dynamic valuation &amp; advisory underwriting • Block 100, Long Island City (Total site value: $109M base)
                  </DialogDescription>
                </div>
              </div>
              {!isDefaultInputs && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleResetSliders}
                  className="border-slate-700 text-slate-300 hover:bg-slate-800 text-[10px] font-bold gap-1"
                >
                  <RotateCcw className="h-3 w-3" /> Reset Default
                </Button>
              )}
            </div>
          </DialogHeader>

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
                    Simulator delta (Gross Site Upside)
                  </span>
                  <p className="text-3xl font-black text-white tracking-tighter mt-1">
                    ${(profitDelta / 1000000).toFixed(2)}M
                  </p>
                  <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">
                    +{Math.round((profitDelta / baseValue) * 100)}% over $109M base site value
                  </p>
                </div>

                <div className="space-y-3 my-4 py-3 border-y border-slate-800 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium">Yield on Cost</span>
                    <span className="font-mono font-bold text-white">{yieldOnCost}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium">Equity Multiple</span>
                    <span className="font-mono font-bold text-white">{equityMultiple}x</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium">IRR Delta</span>
                    <span className="font-mono font-bold text-emerald-400">+{irrDeltaBps} bps</span>
                  </div>
                  <p className="text-[9.5px] text-slate-500 font-mono leading-snug pt-1">
                    Formula: Yield = 8.4% × (0.5 + 0.5 × Delta/$114M) • Multiple = 2.1x × (0.5 + 0.5 × Delta/$114M)
                  </p>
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
                    <span className="text-[9px] font-mono text-slate-400 block">
                      {isDefaultInputs ? "Snapshot Ref: CW-LIC-2026" : "Based on current simulator inputs"}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-400">
                      {isDefaultInputs ? "Underwriting Validated" : `+${farBonus[0].toFixed(1)} FAR • $${exitPrice[0]}/BSF`}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Transfer Price</span>
                    <span className="text-base font-black text-white font-mono">{onePagerMetrics.transferPrice}</span>
                    <span className="text-[9px] text-slate-500 block">/ sq ft</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Development Cost</span>
                    <span className="text-base font-black text-white font-mono">{onePagerMetrics.devCost}</span>
                    <span className="text-[9px] text-slate-500 block">/ sq ft</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Exit Cap</span>
                    <span className="text-base font-black text-white font-mono">{onePagerMetrics.exitCap}</span>
                    <span className="text-[9px] text-slate-500 block">Terminal capitalization</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">JV Structure</span>
                    <span className="text-base font-black text-white font-mono">{onePagerMetrics.jvSplit}</span>
                    <span className="text-[9px] text-slate-500 block">Sponsor / Capital split</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Gross Value</span>
                    <span className="text-lg font-black text-white font-mono">{onePagerMetrics.grossValue}</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Net Profit</span>
                    <span className="text-lg font-black text-emerald-400 font-mono">{onePagerMetrics.netProfit}</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">ROI</span>
                    <span className="text-lg font-black text-blue-400 font-mono">{onePagerMetrics.roi}</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Project IRR</span>
                    <span className="text-lg font-black text-emerald-400 font-mono">{onePagerMetrics.irr}</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 text-[11px] leading-relaxed text-slate-300">
                  <span className="font-bold text-white uppercase text-[9px] tracking-wider block mb-1">
                    Advisory Desk Assessment ({isDefaultInputs ? "Baseline Snapshot" : "Based on current simulator inputs"}):
                  </span>
                  Proposed C6-4 to C6-5 rezoning on Block 100 in Court Square creates an optimal air rights assemblage. At a transfer basis of {onePagerMetrics.transferPrice}/BSF and total development budget of {onePagerMetrics.devCost}/BSF, the site supports an institutional exit at {onePagerMetrics.exitCap} cap rate yielding <span className="text-emerald-400 font-bold">Net profit: {onePagerMetrics.netProfit}</span> ({onePagerMetrics.roi} ROI, {onePagerMetrics.irr} IRR).
                </div>
              </div>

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
                    download="alpha-one-pager.pdf"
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
