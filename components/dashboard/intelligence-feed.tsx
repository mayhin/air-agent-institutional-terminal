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
    subdistrict: "Block 100 • Queens (REP-001 site)",
    sourceLine: "City Record Filing 2024-LIC-01",
    description: "Department of City Planning proposes text amendment for LIC core (32,010 sq ft transfer @ $375/BSF spread).",
    confidence: "92%",
    impact: "Spread gain: +$12.0M (REP-001)",
    trend: "up",
    pinId: "y1",
    currentFar: "5.0",
    proposedFar: "8.0",
    farDelta: "+3.0",
    taxLots: "32,010 sq ft (TDR)",
    sqFt: "32,010 sq ft",
    avgBsf: "$285 (5-card avg)",
    totalSiteValue: "Spread gain: +$12.0M (32,010 sq ft × $375/BSF)",
    sourceDoc: "City Record Filing 2024-LIC-01 (Adopted Feb 2026)",
    categories: ["CITYWIDE", "FAR & ZONING"],
    whatItMeans:
      "Proposed C6-4 to C6-5 density corridor in Court Square (separate from Case 2) models a 32,010 sq ft TDR transfer at $375/BSF spread = +$12.0M.",
    howDeskUsesIt:
      "Flags Block 100 generating parcels for preliminary counterparty outreach. Note: $285/BSF is the 5-card Signal Feed average, not the Case 1 subject price ($938/BSF).",
    whatToVerify: [
      "Confirm Community Board 2 MIH set-aside requirements",
      "Verify ACRIS title chain for any pre-1990 ZLDA restrictions",
    ],
    suggestedActions: [
      "Run Alpha Sensitivity Simulator on reconciled Case 1 parameters",
      "Inspect REP-001 (Long Island City site) in Reports",
    ],
  },
  {
    id: "sig-2",
    time: "10:18 AM",
    date: "Feb 14, 2026",
    type: "Air Rights Transfer",
    location: "West Chelsea",
    subdistrict: "Block 695 • Manhattan (Site 2)",
    sourceLine: "DOB / DCP App 2026-WCH-695",
    description: "New transfer application filed for Block 695 (different site from Case 3). Development site actively marketed.",
    confidence: "87%",
    impact: "Exposure: $8.2M at risk",
    trend: "up",
    pinId: "r1",
    currentFar: "5.0",
    proposedFar: "7.5",
    farDelta: "+2.5",
    taxLots: "12 lots",
    sqFt: "18,500 sq ft (REP-002)",
    avgBsf: "$392 (Comp)",
    totalSiteValue: "Resale $8,252,000 (REP-002)",
    sourceDoc: "DOB / DCP Transfer App 2026-WCH-695 (Feb 2026)",
    categories: ["MIDTOWN", "FAR & ZONING"],
    whatItMeans:
      "Special West Chelsea District transfer mechanism enables +2.5 FAR density injection for Block 695 (REP-002: 18,500 sq ft TDR, $8,252,000 resale vs $6,475,000 acquisition = $1,777,000 gain).",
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
    subdistrict: "200 Park Ave Corridor • Manhattan",
    sourceLine: "CB6 Notice 2026-MTE-C53",
    description: "CB6 hearing scheduled for Special Midtown District C5-3 landmark TDR receiving framework (12.0 Max FAR).",
    confidence: "78%",
    impact: "Subject unlock: $45.0M (Case 1)",
    trend: "up",
    pinId: "r8",
    currentFar: "12.0",
    proposedFar: "12.0 (Max)",
    farDelta: "0.0",
    taxLots: "3 lots (14, 15, 16)",
    sqFt: "48,000 sq ft TDR",
    avgBsf: "$938 (Case 1)",
    totalSiteValue: "Case 1 Subject: $45.0M ($938/BSF)",
    sourceDoc: "CB6 Hearing Notice 2026-MTE-C53 (Feb 2026)",
    categories: ["MIDTOWN"],
    whatItMeans:
      "Special Midtown District C5-3 framework (Zoning Max FAR 12.0) supports 48,000 sq ft transferable floor area at 200 Park Avenue ($45.0M / 48,000 sq ft = $938 per BSF).",
    howDeskUsesIt:
      "Tracks landmark TDR absorption capacity and transit-improvement bonus eligibility under Special Midtown District.",
    whatToVerify: [
      "Confirm MTA transit improvement easement scope",
      "Verify LPC landmark status on adjacent granting parcels",
    ],
    suggestedActions: [
      "Cross-check against Decision Desk Case 1 (200 Park Avenue)",
      "Monitor CB6 hearing minutes for daylight conditions",
    ],
  },
  {
    id: "sig-4",
    time: "9:31 AM",
    date: "Feb 10, 2026",
    type: "Council Review",
    location: "Hudson Yards",
    subdistrict: "Western Rail Yard • Manhattan",
    sourceLine: "Council Deferral 2026-HY-WRY",
    description: "City Council subcommittee deferred vote on Western Rail Yard text amendment.",
    confidence: "65%",
    impact: "Risk impact: -$2.4M",
    trend: "down",
    pinId: "r5",
    currentFar: "15.0",
    proposedFar: "15.0",
    farDelta: "0.0",
    taxLots: "8 lots",
    sqFt: "Illustrative corridor",
    avgBsf: "$300 (Comp)",
    totalSiteValue: "Deferral risk flag",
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
    sourceLine: "BSA Denial 2026-UWS-200A",
    description: "Application for height waiver at 200 Amsterdam denied. Immediate valuation impact.",
    confidence: "94%",
    impact: "Risk impact: -$14.2M",
    trend: "down",
    pinId: "g8",
    currentFar: "10.0",
    proposedFar: "10.0",
    farDelta: "0.0",
    taxLots: "6 lots",
    sqFt: "As-of-right cap",
    avgBsf: "$385 (Comp)",
    totalSiteValue: "Height waiver denied",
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

type FilterKey = "ALL" | "CITYWIDE" | "MIDTOWN" | "FAR & ZONING"

const FILTER_PILLS: { key: FilterKey; label: string; count: number }[] = [
  { key: "ALL", label: "ALL • 5", count: 5 },
  { key: "CITYWIDE", label: "CITYWIDE • 2", count: 2 },
  { key: "MIDTOWN", label: "MIDTOWN • 2", count: 2 },
  { key: "FAR & ZONING", label: "FAR & ZONING • 2", count: 2 },
]

export function IntelligenceFeed({ isFullPage = false, onSeeMore, onCardClick, maxItems }: IntelligenceFeedProps) {
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false)
  const [showThesis, setShowThesis] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState<FilterKey>("ALL")
  const [selectedSignalId, setSelectedSignalId] = useState<string>("sig-1")

  const [farBonus, setFarBonus] = useState([0.0])
  const [exitPrice, setExitPrice] = useState([938])

  const filteredSignals = useMemo(() => {
    if (selectedFilter === "ALL") return signals
    return signals.filter((sig) => sig.categories.includes(selectedFilter))
  }, [selectedFilter])

  const displaySignals = maxItems ? filteredSignals.slice(0, maxItems) : filteredSignals

  const activeSignal = useMemo(() => {
    return signals.find((s) => s.id === selectedSignalId) || signals[0]
  }, [selectedSignalId])

  // Non-circular sensitivity model anchored to Case 1 (15,000 sq ft lot, 132,000 sq ft built)
  const lotAreaSqFt = 15000
  const builtSqFt = 132000
  const totalFar = 12.0 + farBonus[0]
  const simulatedAllowedSqFt = Math.round(lotAreaSqFt * totalFar)
  const simulatedTdrSqFt = Math.max(0, simulatedAllowedSqFt - builtSqFt)
  const simulatedUnlockValue = simulatedTdrSqFt * exitPrice[0]
  const baselineUnlockValue = 48000 * 937.5 // Case 1 canonical: $45.0M (48,000 sq ft * $938/BSF)
  const devCostPerSqFt = 850
  const totalDevCost = Math.max(1, simulatedTdrSqFt * devCostPerSqFt)
  const estAnnualNoi = simulatedUnlockValue * 0.0475
  const yieldOnCost = ((estAnnualNoi / totalDevCost) * 100).toFixed(1)
  const equityMultiple = (simulatedUnlockValue / totalDevCost).toFixed(2)

  const isDefaultInputs = farBonus[0] === 0.0 && exitPrice[0] === 938
  const onePagerMetrics = useMemo(() => {
    return {
      address: "200 Park Avenue, NY 10166",
      bbl: "1-01280-0014",
      zoning: "C5-3 (Zoning Max FAR 12.0)",
      lotArea: "15,000 sq ft",
      allowedSqFt: `${simulatedAllowedSqFt.toLocaleString()} sq ft`,
      builtSqFt: "132,000 sq ft",
      transferableSqFt: `${simulatedTdrSqFt.toLocaleString()} sq ft`,
      impliedBsf: `$${exitPrice[0]} / BSF`,
      decisionValue: `$${(simulatedUnlockValue / 1000000).toFixed(1)}M`,
    }
  }, [simulatedAllowedSqFt, simulatedTdrSqFt, exitPrice, simulatedUnlockValue])

  const handleResetSliders = () => {
    setFarBonus([0.0])
    setExitPrice([938])
  }

  // Compact Dashboard Mode
  if (!isFullPage) {
    return (
      <div className="flex flex-col h-full w-full min-h-0 bg-[#F8FFFC] font-sans">
        <div className="px-4 py-3 border-b border-[#A7F3D0] flex items-center justify-between shrink-0 bg-[#ECFDF5]">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
            <h2 className="text-xs font-semibold tracking-wider uppercase text-[#065F46]">
              Demo Signals - Feb 2026
            </h2>
          </div>
          <Badge variant="outline" className="border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46] text-[10px] font-medium">
            {signals.length} Signals
          </Badge>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
          {displaySignals.map((signal) => (
            <div
              key={signal.id}
              onClick={() => (onCardClick ? onCardClick(signal) : onSeeMore?.())}
              className="rounded-lg border border-[#A7F3D0] bg-[#F0FDF4] p-3.5 hover:border-[#059669] hover:bg-[#ECFDF5] transition-colors cursor-pointer space-y-2 shadow-xs"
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
              className="w-full text-xs font-semibold border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5] cursor-pointer"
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
    <div className="flex flex-col w-full bg-[#F0FDF4] font-sans overflow-x-hidden">
      {/* Filter Bar */}
      <div className="px-6 py-3.5 border-b border-[#A7F3D0] bg-[#ECFDF5] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          {FILTER_PILLS.map((pill) => {
            const isActive = selectedFilter === pill.key
            return (
              <button
                key={pill.key}
                type="button"
                onClick={() => setSelectedFilter(isActive && pill.key !== "ALL" ? "ALL" : pill.key)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                  isActive
                    ? "bg-[#059669] border-[#059669] text-white cursor-pointer shadow-xs"
                    : "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46] hover:bg-[#D1FAE5] cursor-pointer"
                }`}
              >
                {pill.label}
              </button>
            )
          })}
          <span className="text-[11px] text-[#065F46]/80 font-medium">
            Cards can have more than one tag, counts overlap.
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#065F46]">
          Sources: NYC DCP / DOB NOW / ACRIS, Feb 2026 demo data.
        </span>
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
                className={`bg-[#F8FFFC] border transition-all cursor-pointer shadow-xs ${
                  isSelected
                    ? "border-[#059669] ring-1 ring-emerald-500/30 bg-[#D1FAE5]/30"
                    : "border-[#A7F3D0] hover:border-[#059669]"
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
                            ? "border-[#059669] bg-[#059669] text-white hover:bg-emerald-700 hover:text-white"
                            : "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5]"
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
                        className="h-7 px-2.5 text-xs font-medium border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5] gap-1 cursor-pointer"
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
          <Card className="bg-[#F0FDF4] border-[#A7F3D0] shadow-xs overflow-hidden">
            <CardHeader className="pb-3.5 border-b border-[#A7F3D0] bg-[#ECFDF5]">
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
              <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-3 p-3.5 bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg">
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

      {/* Glossary Strip */}
      <div className="px-5 pb-5">
        <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] p-3.5 text-xs text-slate-800 flex flex-wrap gap-x-6 gap-y-1.5">
          <span className="font-bold text-[#065F46] uppercase tracking-wider">Glossary:</span>
          <span><strong className="font-mono text-[#065F46]">BBL</strong> Borough-Block-Lot tax parcel ID (not a zoning lot).</span>
          <span><strong className="font-mono text-[#065F46]">FAR</strong> Floor Area Ratio (allowed building sq ft ÷ lot area).</span>
          <span><strong className="font-mono text-[#065F46]">BSF</strong> Buildable Square Feet (price basis per transferable sq ft).</span>
          <span><strong className="font-mono text-[#065F46]">TDR</strong> Transferable Development Rights between qualifying lots.</span>
          <span><strong className="font-mono text-[#065F46]">ULURP</strong> Uniform Land Use Review Procedure (NYC public rezoning).</span>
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
              What-if sensitivity anchored to Case 1 (200 Park Avenue, 15,000 sq ft lot, 132,000 sq ft built, Zoning Max FAR 12.0).
            </p>
          </div>

          {!showThesis ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
              <div className="space-y-5">
                <div className="space-y-3 bg-[#ECFDF5] p-4 rounded-lg border border-[#A7F3D0]">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-semibold text-[#065F46] uppercase tracking-wider">
                      What-If Bonus Above 12.0 FAR
                    </label>
                    <span className="text-sm font-mono font-bold text-slate-900">+{farBonus[0].toFixed(1)} FAR (Total {totalFar.toFixed(1)})</span>
                  </div>
                  <Slider value={farBonus} onValueChange={setFarBonus} max={6.0} step={0.5} className="py-1" />
                  <div className="flex justify-between text-[11px] text-[#065F46] font-mono">
                    <span>Zoning Max: 12.0 (+0.0)</span>
                    <span>What-if: +6.0</span>
                  </div>
                </div>

                <div className="space-y-3 bg-[#ECFDF5] p-4 rounded-lg border border-[#A7F3D0]">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-semibold text-[#065F46] uppercase tracking-wider">
                      Transfer Rate ($/BSF)
                    </label>
                    <span className="text-sm font-mono font-bold text-slate-900">${exitPrice[0]}/BSF</span>
                  </div>
                  <Slider value={exitPrice} onValueChange={setExitPrice} min={250} max={1100} step={10} className="py-1" />
                  <div className="flex justify-between text-[11px] text-[#065F46] font-mono">
                    <span>$250/BSF</span>
                    <span>$1,100/BSF</span>
                  </div>
                </div>

                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-800">
                    <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span className="text-[11px] font-semibold uppercase tracking-wider">
                      Cushman Specialist Review Note
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-snug">
                    Baseline uses Case 1 (48,000 sq ft transferable × $938/BSF = $45.0M). Values above 12.0 FAR are what-if only.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#ECFDF5] p-5 rounded-lg border border-[#A7F3D0]">
                <div>
                  <span className="text-xs font-semibold text-[#065F46] uppercase tracking-wider block">
                    Simulated Transfer Value ({simulatedTdrSqFt.toLocaleString()} sq ft)
                  </span>
                  <p className="text-3xl font-bold font-mono text-slate-900 tracking-tight mt-1">
                    ${(simulatedUnlockValue / 1000000).toFixed(1)}M
                  </p>
                  <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                    Baseline Case 1: ${(baselineUnlockValue / 1000000).toFixed(1)}M (48,000 sq ft × $938/BSF)
                  </p>
                </div>

                <div className="space-y-3 my-4 py-3 border-y border-[#A7F3D0] text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700">Implied Yield on $850/sq ft Dev Cost</span>
                    <span className="font-mono font-bold text-slate-900">{yieldOnCost}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700">Value / Dev Cost Ratio</span>
                    <span className="font-mono font-bold text-slate-900">{equityMultiple}x</span>
                  </div>
                  <p className="text-[11px] text-[#065F46] font-mono leading-snug pt-1">
                    Formula: TDR = (15,000 × FAR) − 132,000 • Value = TDR × $/BSF • Yield = (Value × 4.75% Cap) ÷ (TDR × $850)
                  </p>
                </div>

                <Button
                  onClick={() => setShowThesis(true)}
                  className="w-full bg-[#059669] hover:bg-emerald-700 text-white font-semibold uppercase tracking-wider text-xs py-2.5 gap-2 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                  Generate Alpha One-Pager
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-5 py-3">
              <div className="bg-[#ECFDF5] p-5 rounded-lg border border-[#A7F3D0] space-y-4 text-xs">
                <div className="border-b border-[#A7F3D0] pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#065F46] block">
                      Cushman &amp; Wakefield • NYC Development-Site Practice
                    </span>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
                      Alpha One-Pager: 200 Park Avenue (Case 1)
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-[#065F46] block">
                      {isDefaultInputs ? "Canonical Baseline • BBL 1-01280-0014" : "Based on current what-if inputs"}
                    </span>
                    <span className="text-xs font-semibold text-emerald-700">
                      {onePagerMetrics.zoning}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white p-3 rounded border border-[#A7F3D0]">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Lot Area</span>
                    <span className="text-base font-bold text-slate-900 font-mono">{onePagerMetrics.lotArea}</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-[#A7F3D0]">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Allowed Sq Ft</span>
                    <span className="text-base font-bold text-slate-900 font-mono">{onePagerMetrics.allowedSqFt}</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-[#A7F3D0]">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Built Sq Ft</span>
                    <span className="text-base font-bold text-slate-900 font-mono">{onePagerMetrics.builtSqFt}</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-[#A7F3D0]">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Transferable</span>
                    <span className="text-base font-bold text-emerald-700 font-mono">{onePagerMetrics.transferableSqFt}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white p-3 rounded border border-[#A7F3D0]">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Implied Transfer Rate</span>
                    <span className="text-lg font-bold text-slate-900 font-mono">{onePagerMetrics.impliedBsf}</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-[#A7F3D0]">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Subject Decision Value</span>
                    <span className="text-lg font-bold text-emerald-700 font-mono">{onePagerMetrics.decisionValue}</span>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border border-[#A7F3D0] text-xs leading-relaxed text-slate-700">
                  <span className="font-semibold text-[#065F46] uppercase text-[10px] tracking-wider block mb-1">
                    Reconciled Formula:
                  </span>
                  {onePagerMetrics.transferableSqFt} transferable × {onePagerMetrics.impliedBsf} ={" "}
                  <span className="font-mono font-bold text-emerald-700">{onePagerMetrics.decisionValue}</span> (200 Park Avenue, BBL 1-01280-0014, C5-3, Zoning Max FAR 12.0).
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
