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
  CheckCircle2,
  AlertOctagon,
  AlertTriangle,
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
    taxLots: "Block 100",
    sqFt: "32,010 sq ft",
    avgBsf: "$285/BSF",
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

  const [purchasePrice, setPurchasePrice] = useState([938])
  const [sellingPrice, setSellingPrice] = useState([2500])
  const [constructionCost, setConstructionCost] = useState([850])
  const [additionalDevCost, setAdditionalDevCost] = useState([350])
  const [requiredMargin, setRequiredMargin] = useState([20])
  const [assumptionsVerified, setAssumptionsVerified] = useState(true)

  const filteredSignals = useMemo(() => {
    if (selectedFilter === "ALL") return signals
    return signals.filter((sig) => sig.categories.includes(selectedFilter))
  }, [selectedFilter])

  const displaySignals = maxItems ? filteredSignals.slice(0, maxItems) : filteredSignals

  const activeSignal = useMemo(() => {
    return signals.find((s) => s.id === selectedSignalId) || signals[0]
  }, [selectedSignalId])

  // Deal Feasibility & Negotiation Simulator (Fixed 48,000 sq ft from Case 1)
  const fixedAirRightsSqFt = 48000
  const askPrice = purchasePrice[0]
  const sellPrice = sellingPrice[0]
  const buildCost = constructionCost[0]
  const devCost = additionalDevCost[0]
  const targetMarginPct = requiredMargin[0]

  const additionalRevenue = fixedAirRightsSqFt * sellPrice
  const totalConstructionCosts = fixedAirRightsSqFt * buildCost
  const totalAdditionalDevCosts = fixedAirRightsSqFt * devCost
  const totalAcquisitionCost = fixedAirRightsSqFt * askPrice
  const expectedProfit = additionalRevenue - totalConstructionCosts - totalAdditionalDevCosts - totalAcquisitionCost
  const expectedMarginPct = additionalRevenue > 0 ? (expectedProfit / additionalRevenue) * 100 : 0
  const maxPurchasePrice = sellPrice * (1 - targetMarginPct / 100) - buildCost - devCost
  const negotiationGapDollars = (askPrice - maxPurchasePrice) * fixedAirRightsSqFt
  const recommendedDiscountPct = askPrice > 0 ? ((askPrice - maxPurchasePrice) / askPrice) * 100 : 0

  const hasMissingAssumptions = !assumptionsVerified || sellPrice <= 0 || buildCost <= 0 || askPrice <= 0
  const recommendationStatus: "renegotiate" | "proceed" | "specialist" = hasMissingAssumptions
    ? "specialist"
    : expectedMarginPct >= targetMarginPct
    ? "proceed"
    : "renegotiate"

  const isDefaultInputs =
    askPrice === 938 &&
    sellPrice === 2500 &&
    buildCost === 850 &&
    devCost === 350 &&
    targetMarginPct === 20 &&
    assumptionsVerified

  const handleResetSliders = () => {
    setPurchasePrice([938])
    setSellingPrice([2500])
    setConstructionCost([850])
    setAdditionalDevCost([350])
    setRequiredMargin([20])
    setAssumptionsVerified(true)
  }

  const fmtM = (dollars: number) => {
    const m = dollars / 1_000_000
    const absM = Math.abs(m)
    const formatted = absM % 1 === 0 ? `${absM.toFixed(0)}M` : `${absM.toFixed(2)}M`
    return m < 0 ? `-$${formatted}` : `$${formatted}`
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
              <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-slate-100 text-xs">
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
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg">
                {[
                  { label: "CURRENT FAR", val: activeSignal.currentFar },
                  { label: "PROPOSED FAR", val: activeSignal.proposedFar },
                  { label: "FAR DELTA", val: activeSignal.farDelta },
                  { label: "TAX LOTS / SITE", val: activeSignal.taxLots },
                  { label: "SQ FT", val: activeSignal.sqFt },
                  { label: "AVG $/BSF", val: activeSignal.avgBsf },
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col min-w-0">
                    <span className="text-[10px] uppercase font-semibold text-slate-500">
                      {stat.label}
                    </span>
                    <span className="text-sm font-bold font-mono text-slate-900 mt-0.5 break-words">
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
                  DEAL FEASIBILITY &amp; NEGOTIATION SIMULATOR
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

      {/* ================= DEAL FEASIBILITY & NEGOTIATION SIMULATOR DIALOG ================= */}
      <Dialog
        open={isSimulatorOpen}
        onOpenChange={(val) => {
          setIsSimulatorOpen(val)
          if (!val) setShowThesis(false)
        }}
      >
        <DialogContent className="sm:max-w-[860px] max-h-[90vh] overflow-y-auto bg-white border-[#A7F3D0] text-slate-900">
          <DialogHeader className="border-b border-[#A7F3D0] pb-3">
            <div className="flex items-center justify-between gap-2 pr-6">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#D1FAE5] flex items-center justify-center border border-[#A7F3D0]">
                  <Zap className="h-5 w-5 text-[#065F46]" strokeWidth={1.75} />
                </div>
                <div>
                  <DialogTitle className="text-lg font-bold text-slate-900 tracking-tight">
                    Deal Feasibility &amp; Negotiation Simulator
                  </DialogTitle>
                  <DialogDescription className="text-[#065F46] text-xs">
                    At what price does purchasing 48,000 sq ft of Case 1 air rights make financial sense for the developer?
                  </DialogDescription>
                </div>
              </div>
              {!isDefaultInputs && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleResetSliders}
                  className="border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5] text-xs font-semibold gap-1 cursor-pointer shrink-0"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={1.75} /> Reset Default
                </Button>
              )}
            </div>
          </DialogHeader>

          <div className="mt-2 p-3 bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" strokeWidth={1.75} />
              <p className="text-xs text-slate-800 leading-relaxed">
                Fixed Case 1 transferable volume: <strong className="font-mono text-[#065F46]">48,000 sq ft</strong> (200 Park Avenue, BBL 1-01280-0014).
              </p>
            </div>
            <label className="flex items-center gap-2 text-xs font-medium text-[#065F46] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={!assumptionsVerified}
                onChange={(e) => setAssumptionsVerified(!e.target.checked)}
                className="rounded border-[#A7F3D0] text-amber-600"
              />
              Simulate unverified financial assumptions
            </label>
          </div>

          {!showThesis ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 py-3">
              {/* Left: 5 Adjustable Sliders */}
              <div className="md:col-span-5 space-y-3">
                <div className="space-y-2 bg-[#ECFDF5] p-3 rounded-lg border border-[#A7F3D0]">
                  <div className="flex justify-between items-center gap-2">
                    <label className="text-[11px] font-semibold text-[#065F46]">
                      Air rights purchase price (/sq ft)
                    </label>
                    <span className="text-xs font-mono font-bold text-slate-900">${askPrice}</span>
                  </div>
                  <Slider value={purchasePrice} onValueChange={setPurchasePrice} min={200} max={1500} step={2} />
                  <div className="flex justify-between text-[10px] text-[#065F46]/80 font-mono">
                    <span>$200</span>
                    <span>$1,500</span>
                  </div>
                </div>

                <div className="space-y-2 bg-[#ECFDF5] p-3 rounded-lg border border-[#A7F3D0]">
                  <div className="flex justify-between items-center gap-2">
                    <label className="text-[11px] font-semibold text-[#065F46]">
                      Expected apartment selling price (/sq ft)
                    </label>
                    <span className="text-xs font-mono font-bold text-slate-900">${sellPrice.toLocaleString()}</span>
                  </div>
                  <Slider value={sellingPrice} onValueChange={setSellingPrice} min={1200} max={4500} step={50} />
                  <div className="flex justify-between text-[10px] text-[#065F46]/80 font-mono">
                    <span>$1,200</span>
                    <span>$4,500</span>
                  </div>
                </div>

                <div className="space-y-2 bg-[#ECFDF5] p-3 rounded-lg border border-[#A7F3D0]">
                  <div className="flex justify-between items-center gap-2">
                    <label className="text-[11px] font-semibold text-[#065F46]">
                      Construction cost (/sq ft)
                    </label>
                    <span className="text-xs font-mono font-bold text-slate-900">${buildCost}</span>
                  </div>
                  <Slider value={constructionCost} onValueChange={setConstructionCost} min={400} max={1500} step={10} />
                  <div className="flex justify-between text-[10px] text-[#065F46]/80 font-mono">
                    <span>$400</span>
                    <span>$1,500</span>
                  </div>
                </div>

                <div className="space-y-2 bg-[#ECFDF5] p-3 rounded-lg border border-[#A7F3D0]">
                  <div className="flex justify-between items-center gap-2">
                    <label className="text-[11px] font-semibold text-[#065F46]">
                      Additional development costs (/sq ft)
                    </label>
                    <span className="text-xs font-mono font-bold text-slate-900">${devCost}</span>
                  </div>
                  <Slider value={additionalDevCost} onValueChange={setAdditionalDevCost} min={100} max={800} step={10} />
                  <div className="flex justify-between text-[10px] text-[#065F46]/80 font-mono">
                    <span>$100</span>
                    <span>$800</span>
                  </div>
                </div>

                <div className="space-y-2 bg-[#ECFDF5] p-3 rounded-lg border border-[#A7F3D0]">
                  <div className="flex justify-between items-center gap-2">
                    <label className="text-[11px] font-semibold text-[#065F46]">
                      Developer&apos;s required profit margin
                    </label>
                    <span className="text-xs font-mono font-bold text-slate-900">{targetMarginPct}%</span>
                  </div>
                  <Slider value={requiredMargin} onValueChange={setRequiredMargin} min={5} max={35} step={1} />
                  <div className="flex justify-between text-[10px] text-[#065F46]/80 font-mono">
                    <span>5%</span>
                    <span>35%</span>
                  </div>
                </div>
              </div>

              {/* Right: Recommendation + Negotiation Range + Financial Outputs */}
              <div className="md:col-span-7 flex flex-col justify-between gap-3">
                {/* Dynamic Recommendation */}
                {recommendationStatus === "renegotiate" && (
                  <div className="p-3.5 rounded-lg bg-red-50 border border-red-300 text-red-900 flex items-start gap-2.5">
                    <AlertOctagon className="h-5 w-5 text-red-600 shrink-0 mt-0.5" strokeWidth={2} />
                    <div className="text-xs leading-snug">
                      <span className="font-bold uppercase tracking-wider block text-red-800">Renegotiate</span>
                      Projected profit margin of <strong className="font-mono">{expectedMarginPct.toFixed(2)}%</strong> falls below the developer&apos;s required <strong className="font-mono">{targetMarginPct}%</strong> return on sales.
                    </div>
                  </div>
                )}
                {recommendationStatus === "proceed" && (
                  <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-400 text-emerald-950 flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" strokeWidth={2} />
                    <div className="text-xs leading-snug">
                      <span className="font-bold uppercase tracking-wider block text-emerald-800">Proceed</span>
                      Purchase price meets the developer&apos;s required <strong className="font-mono">{targetMarginPct}%</strong> profit margin ({expectedMarginPct.toFixed(2)}% projected).
                    </div>
                  </div>
                )}
                {recommendationStatus === "specialist" && (
                  <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-400 text-amber-950 flex items-start gap-2.5">
                    <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" strokeWidth={2} />
                    <div className="text-xs leading-snug">
                      <span className="font-bold uppercase tracking-wider block text-amber-900">Specialist Review</span>
                      Missing or unverified financial assumptions. Verify cost and revenue inputs before quoting a bid.
                    </div>
                  </div>
                )}

                {/* Negotiation Range */}
                <div className="p-3.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#065F46]">
                    Negotiation Range
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="bg-white p-2 rounded border border-[#A7F3D0]">
                      <span className="text-[10px] text-slate-500 block">Seller asking price</span>
                      <span className="font-mono font-bold text-slate-900">${askPrice}/sq ft</span>
                    </div>
                    <div className="bg-white p-2 rounded border border-[#A7F3D0]">
                      <span className="text-[10px] text-slate-500 block">Developer max bid</span>
                      <span className="font-mono font-bold text-[#065F46]">${Math.round(maxPurchasePrice)}/sq ft</span>
                    </div>
                    <div className="bg-white p-2 rounded border border-[#A7F3D0]">
                      <span className="text-[10px] text-slate-500 block">Negotiation gap</span>
                      <span className={`font-mono font-bold ${negotiationGapDollars > 0 ? "text-red-600" : "text-emerald-700"}`}>
                        {negotiationGapDollars > 0 ? fmtM(negotiationGapDollars) : "$0 (No gap)"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 8 Financial Feasibility Outputs */}
                <div className="border border-[#A7F3D0] rounded-lg overflow-hidden bg-white">
                  <table className="w-full text-left border-collapse text-xs">
                    <tbody>
                      <tr className="border-b border-[#A7F3D0]/60 bg-[#F0FDF4]">
                        <th className="py-1.5 px-3 font-medium text-slate-700">Additional projected sales revenue</th>
                        <td className="py-1.5 px-3 text-right font-mono font-bold text-slate-900">{fmtM(additionalRevenue)}</td>
                      </tr>
                      <tr className="border-b border-[#A7F3D0]/60">
                        <th className="py-1.5 px-3 font-medium text-slate-700">Construction costs</th>
                        <td className="py-1.5 px-3 text-right font-mono font-semibold text-slate-800">{fmtM(totalConstructionCosts)}</td>
                      </tr>
                      <tr className="border-b border-[#A7F3D0]/60 bg-[#F0FDF4]">
                        <th className="py-1.5 px-3 font-medium text-slate-700">Additional development costs</th>
                        <td className="py-1.5 px-3 text-right font-mono font-semibold text-slate-800">{fmtM(totalAdditionalDevCosts)}</td>
                      </tr>
                      <tr className="border-b border-[#A7F3D0]/60">
                        <th className="py-1.5 px-3 font-medium text-slate-700">Air rights acquisition cost</th>
                        <td className="py-1.5 px-3 text-right font-mono font-semibold text-slate-800">{fmtM(totalAcquisitionCost)}</td>
                      </tr>
                      <tr className="border-b border-[#A7F3D0]/60 bg-[#F0FDF4]">
                        <th className="py-1.5 px-3 font-semibold text-[#065F46]">Expected developer profit</th>
                        <td className="py-1.5 px-3 text-right font-mono font-bold text-[#065F46]">{fmtM(expectedProfit)}</td>
                      </tr>
                      <tr className="border-b border-[#A7F3D0]/60">
                        <th className="py-1.5 px-3 font-semibold text-[#065F46]">Expected profit margin</th>
                        <td className={`py-1.5 px-3 text-right font-mono font-bold ${expectedMarginPct >= targetMarginPct ? "text-emerald-700" : "text-red-600"}`}>
                          {expectedMarginPct.toFixed(2)}%
                        </td>
                      </tr>
                      <tr className="border-b border-[#A7F3D0]/60 bg-[#F0FDF4]">
                        <th className="py-1.5 px-3 font-semibold text-[#065F46]">Maximum purchase price to achieve {targetMarginPct}% margin</th>
                        <td className="py-1.5 px-3 text-right font-mono font-bold text-[#065F46]">${Math.round(maxPurchasePrice)}/sq ft</td>
                      </tr>
                      <tr className="bg-[#ECFDF5]">
                        <th className="py-1.5 px-3 font-semibold text-[#065F46]">Recommended negotiation discount</th>
                        <td className="py-1.5 px-3 text-right font-mono font-bold text-[#065F46]">
                          {recommendedDiscountPct > 0 ? `${recommendedDiscountPct.toFixed(2)}%` : "0.00%"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <Button
                  onClick={() => setShowThesis(true)}
                  className="w-full bg-[#059669] hover:bg-emerald-700 text-white font-semibold uppercase tracking-wider text-xs py-2.5 gap-2 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                  Generate Deal Feasibility One-Pager
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-5 py-3">
              <div className="bg-[#ECFDF5] p-5 rounded-lg border border-[#A7F3D0] space-y-4 text-xs">
                <div className="border-b border-[#A7F3D0] pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#065F46] block">
                      Cushman &amp; Wakefield • Brokerage Mandate &amp; Feasibility Memo
                    </span>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
                      Deal Feasibility One-Pager: 200 Park Avenue (48,000 sq ft)
                    </h3>
                  </div>
                  <Badge className={
                    recommendationStatus === "proceed"
                      ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                      : recommendationStatus === "renegotiate"
                      ? "bg-red-100 text-red-800 border-red-300"
                      : "bg-amber-100 text-amber-900 border-amber-300"
                  }>
                    {recommendationStatus === "proceed" ? "PROCEED" : recommendationStatus === "renegotiate" ? "RENEGOTIATE" : "SPECIALIST REVIEW"}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white p-3 rounded border border-[#A7F3D0]">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Projected Revenue</span>
                    <span className="text-base font-bold text-slate-900 font-mono">{fmtM(additionalRevenue)}</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-[#A7F3D0]">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Total Dev + Build</span>
                    <span className="text-base font-bold text-slate-900 font-mono">{fmtM(totalConstructionCosts + totalAdditionalDevCosts)}</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-[#A7F3D0]">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Developer Profit</span>
                    <span className="text-base font-bold text-[#065F46] font-mono">{fmtM(expectedProfit)}</span>
                  </div>
                  <div className="bg-white p-3 rounded border border-[#A7F3D0]">
                    <span className="text-[10px] font-semibold uppercase text-slate-500 block">Projected Margin</span>
                    <span className={`text-base font-bold font-mono ${expectedMarginPct >= targetMarginPct ? "text-emerald-700" : "text-red-600"}`}>
                      {expectedMarginPct.toFixed(2)}%
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border border-[#A7F3D0] text-xs leading-relaxed text-slate-700">
                  <span className="font-semibold text-[#065F46] uppercase text-[10px] tracking-wider block mb-1">
                    Negotiation Guidance (48,000 sq ft Fixed Transferable Volume):
                  </span>
                  At an asking price of <strong className="font-mono">${askPrice}/sq ft</strong> ({fmtM(totalAcquisitionCost)}), projected margin is{" "}
                  <strong className="font-mono">{expectedMarginPct.toFixed(2)}%</strong> vs. the developer&apos;s <strong className="font-mono">{targetMarginPct}%</strong> target.
                  Maximum affordable bid is <strong className="font-mono">${Math.round(maxPurchasePrice)}/sq ft</strong>, implying a negotiation gap of{" "}
                  <strong className="font-mono">{negotiationGapDollars > 0 ? fmtM(negotiationGapDollars) : "$0"}</strong> ({recommendedDiscountPct > 0 ? `${recommendedDiscountPct.toFixed(2)}%` : "0.00%"} discount).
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
