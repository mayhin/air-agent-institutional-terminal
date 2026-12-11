"use client"

import React, { useState, useMemo } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Radio,
  ChevronRight,
  Zap,
  FileText,
  LineChart,
  ShieldAlert,
  Info,
  Sparkles,
  Download,
  Printer,
  RotateCcw,
  MapPin,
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
  date: string
  type: string
  location: string
  subdistrict: string
  sourceLine: string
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
  categories: ("CITYWIDE" | "MIDTOWN" | "FAR & ZONING")[]
  whatItMeans: string
  howDeskUsesIt: string
  whatToVerify: string[]
  suggestedActions: string[]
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
    date: "Feb 16, 2026",
    type: "ULURP Filing",
    location: "Long Island City",
    subdistrict: "Block 100 • Queens",
    sourceLine: "NYC DCP / DOB NOW / ACRIS",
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
    sourceDoc: "City Record Filing 2024-LIC-01 (Adopted Feb 2026)",
    categories: ["CITYWIDE", "FAR & ZONING"],
    whatItMeans:
      "Proposed C6-4 to C6-5 density corridor in Court Square expands buildable floor area by +3.0 FAR across 45 tax lots (~380k sq ft).",
    howDeskUsesIt:
      "Flags Block 100 generating parcels for preliminary counterparty outreach and alpha sensitivity underwriting.",
    whatToVerify: [
      "Confirm Community Board 2 MIH set-aside requirements",
      "Verify ACRIS title chain for any pre-1990 ZLDA restrictions",
    ],
    suggestedActions: [
      "Run Alpha Sensitivity Simulator on Block 100 parameters",
      "Add Block 100 receiving candidates to Portfolio Watchlist",
    ],
  },
  {
    id: "sig-2",
    time: "10:18 AM",
    date: "Feb 14, 2026",
    type: "Air Rights Transfer",
    location: "West Chelsea",
    subdistrict: "Block 695 • Manhattan",
    sourceLine: "NYC DCP / DOB NOW / ACRIS",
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
    sourceDoc: "DOB / DCP Transfer App 2026-WCH-695 (Feb 2026)",
    categories: ["MIDTOWN", "FAR & ZONING"],
    whatItMeans:
      "Special West Chelsea District transfer mechanism enables +2.5 FAR density injection for Block 695 assemblage (~185k sq ft at $392 / BSF).",
    howDeskUsesIt:
      "Matches active High Line transfer inventory with marketed West Chelsea receiving sites.",
    whatToVerify: [
      "Confirm High Line Transfer Corridor eligibility under ZR 98-33",
      "Check prior easement filings on W 26th St frontage",
    ],
    suggestedActions: [
      "Review REP-002 Block 695 capital gain underwriting ($1,777,000 net)",
      "Inspect parcel boundaries on Zoning Map",
    ],
  },
  {
    id: "sig-3",
    time: "9:54 AM",
    date: "Feb 12, 2026",
    type: "Zoning Amendment",
    location: "Midtown East",
    subdistrict: "3rd Ave Corridor • Manhattan",
    sourceLine: "NYC DCP / DOB NOW / ACRIS",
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
    sourceDoc: "CB6 Hearing Notice 2026-MTE-C55 (Feb 2026)",
    categories: ["MIDTOWN"],
    whatItMeans:
      "Scheduled CB6 review for C5-3 to C5-5 district upgrade expands commercial receiving-site capacity along 3rd Ave.",
    howDeskUsesIt:
      "Tracks landmark TDR absorption capacity and transit-improvement bonus eligibility under Special Midtown District.",
    whatToVerify: [
      "Confirm MTA transit improvement easement scope",
      "Verify LPC landmark status on adjacent granting parcels",
    ],
    suggestedActions: [
      "Cross-check against Decision Desk Case 1 (East Midtown)",
      "Monitor CB6 hearing minutes for height-variance conditions",
    ],
  },
  {
    id: "sig-4",
    time: "9:31 AM",
    date: "Feb 10, 2026",
    type: "Council Review",
    location: "Hudson Yards",
    subdistrict: "Western Rail Yard • Manhattan",
    sourceLine: "NYC DCP / DOB NOW / ACRIS",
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
    sourceDoc: "City Council Subcommittee Deferral 2026-HY-WRY",
    categories: ["CITYWIDE"],
    whatItMeans:
      "Subcommittee deferral introduces timeline friction on Western Rail Yard commercial-to-mixed-use text amendment.",
    howDeskUsesIt:
      "Adjusts underwriting timeline assumptions and flags political-risk discount in client memos.",
    whatToVerify: [
      "Confirm rescheduled City Council Land Use Committee docket date",
      "Review updated affordable housing percentage negotiations",
    ],
    suggestedActions: [
      "Flag Hudson Yards Phase 2 as High Volatility on Watchlist",
      "Hold binding TDR commitments until subcommittee vote",
    ],
  },
  {
    id: "sig-5",
    time: "9:05 AM",
    date: "Feb 08, 2026",
    type: "BSA Variance",
    location: "Upper West Side",
    subdistrict: "200 Amsterdam • Manhattan",
    sourceLine: "NYC DCP / DOB NOW / ACRIS",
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
    sourceDoc: "BSA Variance Denial 2026-UWS-200A",
    categories: [],
    whatItMeans:
      "BSA denial removes contested upper-story height waiver, capping developable envelope at as-of-right zoning limits.",
    howDeskUsesIt:
      "Demonstrates why specialist verification prevents underwriting unapproved variance upside.",
    whatToVerify: [
      "Confirm whether Article 78 appeal window has expired",
      "Verify zoning lot merger boundaries for tax lots 1–6",
    ],
    suggestedActions: [
      "Remove variance premium from UWS comp benchmarks",
      "Document denial in Cushman permissioned outcome history",
    ],
  },
]

type FilterKey = "ALL" | "CITYWIDE" | "MIDTOWN" | "FAR & ZONING" | "DOB & PERMITS" | "PRESS & CITY"

const FILTER_PILLS: { key: FilterKey; label: string; count: number; disabled?: boolean }[] = [
  { key: "CITYWIDE", label: "CITYWIDE • 2", count: 2 },
  { key: "MIDTOWN", label: "MIDTOWN • 2", count: 2 },
  { key: "FAR & ZONING", label: "FAR & ZONING • 2", count: 2 },
  { key: "DOB & PERMITS", label: "DOB & PERMITS • 0", count: 0, disabled: true },
  { key: "PRESS & CITY", label: "PRESS & CITY • 0", count: 0, disabled: true },
]

export function IntelligenceFeed({ isFullPage = false, onSeeMore, onCardClick, maxItems }: IntelligenceFeedProps) {
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false)
  const [showThesis, setShowThesis] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState<FilterKey>("ALL")
  const [selectedSignalId, setSelectedSignalId] = useState<string>("sig-1")

  const [farBonus, setFarBonus] = useState([3.0])
  const [exitPrice, setExitPrice] = useState([450])

  const filteredSignals = useMemo(() => {
    if (selectedFilter === "ALL") return signals
    if (selectedFilter === "DOB & PERMITS" || selectedFilter === "PRESS & CITY") return []
    return signals.filter((sig) => sig.categories.includes(selectedFilter))
  }, [selectedFilter])

  const displaySignals = maxItems ? filteredSignals.slice(0, maxItems) : filteredSignals

  const activeSignal = useMemo(() => {
    return signals.find((s) => s.id === selectedSignalId) || signals[0]
  }, [selectedSignalId])

  const baseSqFt = 380000
  const baseValue = baseSqFt * 285
  const simulatedSqFt = baseSqFt * (1 + farBonus[0] / 10)
  const simulatedValue = simulatedSqFt * exitPrice[0]
  const profitDelta = simulatedValue - baseValue
  const scaleFactor = Math.max(0.1, profitDelta / 114000000)
  const yieldOnCost = (8.4 * (0.5 + 0.5 * scaleFactor)).toFixed(1)
  const equityMultiple = (2.1 * (0.5 + 0.5 * scaleFactor)).toFixed(1)
  const irrDeltaBps = Math.floor(farBonus[0] * 140)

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

  // Compact Dashboard Mode
  if (!isFullPage) {
    return (
      <div className="flex flex-col h-full w-full min-h-0 bg-white font-sans">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between shrink-0 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-emerald-600" strokeWidth={1.75} />
            <h2 className="text-xs font-semibold tracking-wider uppercase text-slate-900">
              Demo Signals - Feb 2026
            </h2>
          </div>
          <Badge variant="outline" className="border-slate-200 bg-white text-slate-600 text-[10px] font-medium">
            {signals.length} Signals
          </Badge>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
          {displaySignals.map((signal) => (
            <div
              key={signal.id}
              onClick={() => (onCardClick ? onCardClick(signal) : onSeeMore?.())}
              className="rounded-lg border border-slate-200 bg-white p-3.5 hover:border-emerald-500 hover:bg-emerald-50/30 transition-colors cursor-pointer space-y-2 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900">{signal.location}</span>
                <Badge variant="outline" className="text-[10px] border-slate-200 bg-slate-50 text-slate-700 shrink-0">
                  {signal.type}
                </Badge>
              </div>
              <p className="text-xs text-slate-600 leading-snug">{signal.description}</p>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <span className="text-slate-500">
                  Confidence: <span className="font-mono text-slate-800">{signal.confidence}</span>
                </span>
                <span className={`font-semibold ${signal.trend === "up" ? "text-emerald-700" : "text-red-600"}`}>
                  {signal.impact}
                </span>
              </div>
            </div>
          ))}

          {onSeeMore && (
            <Button
              variant="outline"
              className="w-full text-xs font-semibold border-emerald-200 bg-emerald-50/70 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800 cursor-pointer"
              onClick={onSeeMore}
            >
              See More on Signal Feed
              <ChevronRight className="ml-1 h-3.5 w-3.5" strokeWidth={1.75} />
            </Button>
          )}
        </div>
      </div>
    )
  }

  // Full-Page Signal Feed: Side-by-Side Feed (left) + Analysis Panel (right)
  return (
    <div className="flex flex-col w-full bg-slate-50/60 font-sans overflow-x-hidden">
      {/* Filter Bar */}
      <div className="px-6 py-3.5 border-b border-slate-200 bg-white flex items-center gap-2.5 flex-wrap shrink-0">
        {FILTER_PILLS.map((pill) => {
          const isActive = selectedFilter === pill.key
          return (
            <button
              key={pill.key}
              type="button"
              disabled={pill.disabled}
              onClick={() => setSelectedFilter(isActive ? "ALL" : pill.key)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                pill.disabled
                  ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-70"
                  : isActive
                  ? "bg-emerald-600 border-emerald-600 text-white cursor-pointer shadow-xs"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-800 cursor-pointer"
              }`}
            >
              {pill.label}
            </button>
          )
        })}
      </div>

      {/* Side-by-Side Workspace (no narrow inner scroll, fits viewport cleanly) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-5 items-start">
        {/* Left: Signal Cards */}
        <div className="lg:col-span-5 space-y-3 min-w-0">
          {displaySignals.map((signal) => {
            const isSelected = selectedSignalId === signal.id
            return (
              <Card
                key={signal.id}
                onClick={() => setSelectedSignalId(signal.id)}
                className={`bg-white border transition-all cursor-pointer shadow-xs ${
                  isSelected
                    ? "border-emerald-600 ring-1 ring-emerald-500/30 bg-emerald-50/20"
                    : "border-slate-200 hover:border-emerald-300"
                }`}
              >
                <CardContent className="p-4 flex flex-col gap-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                      {signal.location} — {signal.type}
                    </h3>
                    <span className="text-xs font-mono text-slate-500 shrink-0 pt-0.5">{signal.date}</span>
                  </div>
                  <div className="text-xs text-slate-500 font-medium">{signal.sourceLine}</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{signal.description}</p>
                  <div className="pt-3 mt-1 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedSignalId(signal.id)
                        }}
                        className={`h-7 px-2.5 text-xs font-medium cursor-pointer ${
                          isSelected
                            ? "border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700 hover:text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        Read Analysis
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          onCardClick?.(signal)
                        }}
                        className="h-7 px-2.5 text-xs font-medium border-slate-200 bg-white text-blue-600 hover:bg-blue-50 hover:border-blue-200 gap-1 cursor-pointer"
                      >
                        <MapPin className="h-3 w-3" strokeWidth={1.75} />
                        View on Zoning Map
                      </Button>
                    </div>
                    <span className="text-xs font-medium text-slate-700 whitespace-nowrap">
                      {signal.impact}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Right: Analysis Panel (Visible on first glance, sticky on desktop) */}
        <div className="lg:col-span-7 min-w-0 lg:sticky lg:top-4">
          <Card className="bg-white border-slate-200 shadow-xs">
            <CardHeader className="pb-3.5 border-b border-slate-200 bg-slate-50/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Zap className="h-4 w-4 text-emerald-600 shrink-0" strokeWidth={1.75} />
                  <CardTitle className="text-base font-bold text-slate-900 tracking-tight">
                    Signal Analysis: {activeSignal.location} ({activeSignal.type})
                  </CardTitle>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="outline" className="border-slate-200 bg-white text-slate-700 text-xs font-mono">
                    {activeSignal.subdistrict}
                  </Badge>
                  <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-sans font-medium">
                    Confidence: {activeSignal.confidence}
                  </Badge>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-5 space-y-5 text-xs">
              {/* Key Metrics Grid - labels on one line */}
              <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                {[
                  { label: "CURRENT FAR", val: activeSignal.currentFar },
                  { label: "PROPOSED FAR", val: activeSignal.proposedFar },
                  { label: "FAR DELTA", val: activeSignal.farDelta },
                  { label: "TAX LOTS", val: activeSignal.taxLots },
                  { label: "SQ FT", val: activeSignal.sqFt },
                  { label: "AVG $/BSF", val: activeSignal.avgBsf },
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col min-w-0">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 whitespace-nowrap">
                      {stat.label}
                    </span>
                    <span className="text-sm font-bold font-mono text-slate-900 mt-0.5 whitespace-nowrap">
                      {stat.val}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 pb-2.5 border-b border-slate-200 font-sans">
                <span className="font-medium">Impact: {activeSignal.impact}</span>
                <span className="font-medium">{activeSignal.totalSiteValue}</span>
              </div>

              {/* Structured Headings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700">What it means</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{activeSignal.whatItMeans}</p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700">How the desk uses it</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{activeSignal.howDeskUsesIt}</p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700">What to verify</h4>
                  <ul className="list-disc pl-4 space-y-1 text-slate-700">
                    {activeSignal.whatToVerify.map((v, i) => (
                      <li key={i}>{v}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700">Suggested actions</h4>
                  <ul className="list-disc pl-4 space-y-1 text-slate-700">
                    {activeSignal.suggestedActions.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Sources</h4>
                  <p className="text-xs text-slate-700 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-slate-400 shrink-0" strokeWidth={1.75} />
                    {activeSignal.sourceDoc}
                  </p>
                </div>

                <Button
                  onClick={() => setIsSimulatorOpen(true)}
                  size="sm"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold gap-2 cursor-pointer shrink-0"
                >
                  <LineChart className="h-3.5 w-3.5" strokeWidth={1.75} />
                  RUN ALPHA SENSITIVITY SIMULATOR
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ================= ALPHA SIMULATOR & ONE-PAGER DIALOG ================= */}
      <Dialog
        open={isSimulatorOpen}
        onOpenChange={(val) => {
          setIsSimulatorOpen(val)
          if (!val) setShowThesis(false)
        }}
      >
        <DialogContent className="sm:max-w-[760px] max-h-[90vh] overflow-y-auto bg-white border-slate-200 text-slate-900">
          <DialogHeader className="border-b border-slate-200 pb-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-emerald-50 flex items-center justify-center border border-emerald-200">
                  <Zap className="h-5 w-5 text-emerald-600" strokeWidth={1.75} />
                </div>
                <div>
                  <DialogTitle className="text-lg font-bold text-slate-900 tracking-tight">
                    Cushman Alpha Sensitivity Simulator
                  </DialogTitle>
                  <DialogDescription className="text-slate-500 text-xs">
                    Dynamic valuation &amp; advisory underwriting • Block 100, Long Island City (Total site value: $109M base)
                  </DialogDescription>
                </div>
              </div>
              {!isDefaultInputs && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleResetSliders}
                  className="border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold gap-1 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={1.75} /> Reset Default
                </Button>
              )}
            </div>
          </DialogHeader>

          <div className="mt-2 p-3 bg-emerald-50/60 border border-emerald-200 rounded-lg flex items-start gap-2.5">
            <Info className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" strokeWidth={1.75} />
            <p className="text-xs text-slate-700 leading-relaxed">
              Adjust the Zoning Bonus to simulate municipal rezoning outcomes and translate text amendments into transferable development rights (TDR).
            </p>
          </div>

          {!showThesis ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
              <div className="space-y-5">
                <div className="space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Zoning Bonus (FAR)
                    </label>
                    <span className="text-sm font-mono font-bold text-slate-900">+{farBonus[0].toFixed(1)} FAR</span>
                  </div>
                  <Slider value={farBonus} onValueChange={setFarBonus} max={6.0} step={0.1} className="py-1" />
                  <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                    <span>Base: 0.0</span>
                    <span>Max Bonus: +6.0</span>
                  </div>
                </div>

                <div className="space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Market Exit ($/BSF)
                    </label>
                    <span className="text-sm font-mono font-bold text-slate-900">${exitPrice[0]}/BSF</span>
                  </div>
                  <Slider value={exitPrice} onValueChange={setExitPrice} min={250} max={650} step={10} className="py-1" />
                  <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                    <span>$250/BSF</span>
                    <span>$650/BSF</span>
                  </div>
                </div>

                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-800">
                    <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span className="text-[11px] font-semibold uppercase tracking-wider">
                      Cushman Specialist Review Flag
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-snug">
                    Community Board 2 commentary confirms support for Court Square density bonuses with mandatory inclusionary housing (MIH) set-asides.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-slate-50 p-5 rounded-lg border border-slate-200">
                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                    Simulator Delta (Gross Site Upside)
                  </span>
                  <p className="text-3xl font-bold font-mono text-slate-900 tracking-tight mt-1">
                    ${(profitDelta / 1000000).toFixed(2)}M
                  </p>
                  <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                    +{Math.round((profitDelta / baseValue) * 100)}% over $109M base site value
                  </p>
                </div>

                <div className="space-y-3 my-4 py-3 border-y border-slate-200 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Yield on Cost</span>
                    <span className="font-mono font-bold text-slate-900">{yieldOnCost}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Equity Multiple</span>
                    <span className="font-mono font-bold text-slate-900">{equityMultiple}x</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">IRR Delta</span>
                    <span className="font-mono font-bold text-emerald-700">+{irrDeltaBps} bps</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono leading-snug pt-1">
                    Formula: Yield = 8.4% × (0.5 + 0.5 × Delta/$114M) • Multiple = 2.1x × (0.5 + 0.5 × Delta/$114M)
                  </p>
                </div>

                <Button
                  onClick={() => setShowThesis(true)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold uppercase tracking-wider text-xs py-2.5 gap-2 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                  Generate Alpha One-Pager
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-5 py-3">
              <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 space-y-4 text-xs">
                <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700 block">
                      Cushman &amp; Wakefield • NYC Development-Site Practice
                    </span>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
                      Alpha Investment One-Pager: LIC Core
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-slate-500 block">
                      {isDefaultInputs ? "Snapshot Ref: CW-LIC-2026" : "Based on current simulator inputs"}
                    </span>
                    <span className="text-xs font-semibold text-emerald-700">
                      {isDefaultInputs
                        ? "Underwriting Validated"
                        : `+${farBonus[0].toFixed(1)} FAR • $${exitPrice[0]}/BSF`}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Transfer Price</span>
                    <span className="text-base font-bold text-slate-900 font-mono">{onePagerMetrics.transferPrice}</span>
                    <span className="text-[10px] text-slate-500 block">/ sq ft</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Development Cost</span>
                    <span className="text-base font-bold text-slate-900 font-mono">{onePagerMetrics.devCost}</span>
                    <span className="text-[10px] text-slate-500 block">/ sq ft</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Exit Cap</span>
                    <span className="text-base font-bold text-slate-900 font-mono">{onePagerMetrics.exitCap}</span>
                    <span className="text-[10px] text-slate-500 block">Terminal cap</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">JV Structure</span>
                    <span className="text-base font-bold text-slate-900 font-mono">{onePagerMetrics.jvSplit}</span>
                    <span className="text-[10px] text-slate-500 block">Sponsor / Capital</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Gross Value</span>
                    <span className="text-lg font-bold text-slate-900 font-mono">{onePagerMetrics.grossValue}</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Net Profit</span>
                    <span className="text-lg font-bold text-emerald-700 font-mono">{onePagerMetrics.netProfit}</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">ROI</span>
                    <span className="text-lg font-bold text-slate-900 font-mono">{onePagerMetrics.roi}</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Project IRR</span>
                    <span className="text-lg font-bold text-emerald-700 font-mono">{onePagerMetrics.irr}</span>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border border-slate-200 text-xs leading-relaxed text-slate-700">
                  <span className="font-semibold text-slate-900 uppercase text-[10px] tracking-wider block mb-1">
                    Advisory Desk Assessment ({isDefaultInputs ? "Baseline Snapshot" : "Based on current simulator inputs"}):
                  </span>
                  Proposed C6-4 to C6-5 rezoning on Block 100 in Court Square creates an optimal air rights assemblage. At a transfer basis of {onePagerMetrics.transferPrice}/BSF and total development budget of {onePagerMetrics.devCost}/BSF, the site supports an institutional exit at {onePagerMetrics.exitCap} cap rate yielding Net profit:{" "}
                  <span className="font-mono font-bold text-emerald-700">{onePagerMetrics.netProfit}</span> ({onePagerMetrics.roi} ROI, {onePagerMetrics.irr} IRR).
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setShowThesis(false)}
                  className="w-full sm:w-auto border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
                >
                  ← Back to Simulator
                </Button>
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <Button
                    onClick={() => window.print()}
                    variant="outline"
                    className="flex-1 sm:flex-none border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold gap-2 cursor-pointer"
                  >
                    <Printer className="h-4 w-4" strokeWidth={1.75} />
                    Print
                  </Button>
                  <a href="/downloads/alpha-one-pager.pdf" download="alpha-one-pager.pdf" className="flex-1 sm:flex-none">
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold gap-2 cursor-pointer">
                      <Download className="h-4 w-4" strokeWidth={1.75} />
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
