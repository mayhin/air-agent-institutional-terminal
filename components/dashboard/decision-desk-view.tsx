"use client"

import React, { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  ShieldCheck, 
  AlertTriangle, 
  XCircle, 
  FileText, 
  Layers, 
  CheckCircle2, 
  HelpCircle,
  ArrowRight,
  Sparkles,
  Building2,
  Scale,
  UserCheck
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts"

type CaseId = "case-1" | "case-2" | "case-3"

interface CaseData {
  id: CaseId
  tag: string
  title: string
  subtitle: string
  bbl: string
  zoningLot: string
  zoning: string
  lotArea: string
  baseFar: string
  sqFt: string
  potentialUnlock: string
  evidenceDoc: string
  evidenceDate: string
  evidenceVersion: string
  evidencePassage: string
  searchScope: string
  missingRecordsChecklist: string[]
  relationshipsSummary: string
  relationshipsDetail: string
  adjacentLots: { lot: string; status: string; covenant: string }[]
  initialState: "Provisional - record review incomplete" | "Reviewed"
  finalDecision: "Pursue preliminary discussions" | "Stop this route" | "Get specific additional evidence - route to specialist"
  statusColor: "green" | "red" | "amber"
  decisionNote: string
  reviewer: string
  nextActions: { text: string; done: boolean }[]
  calcNote: string
}

const CASES: Record<CaseId, CaseData> = {
  "case-1": {
    id: "case-1",
    tag: "Case 1: Clean Unlock",
    title: "East Midtown - Landmark TDR Transfer",
    subtitle: "Qualifying receiving site under Special Midtown District framework",
    bbl: "1-01280-0014",
    zoningLot: "Zoning Lot 14 (Tax Lots 14, 15, 16)",
    zoning: "C5-3 / Special Midtown District",
    lotArea: "15,000 sq ft",
    baseFar: "12.0",
    sqFt: "180,000 sq ft",
    potentialUnlock: "$45.0M",
    evidenceDoc: "NYC DCP / CPC Resolution & Special Midtown District Text Amendment (N 170186(A) ZRM)",
    evidenceDate: "Adopted Feb 2026",
    evidenceVersion: "v2.4 (Certified by City Planning Commission)",
    evidencePassage: "In C5-3 and C6-4.5 Districts within the East Midtown Subdistrict, the City Planning Commission may grant special permits allowing the transfer of qualifying landmark development rights up to a maximum FAR of 21.6 for qualifying commercial receiving sites meeting transit improvement criteria.",
    searchScope: "ACRIS, NYC DCP, DOB NOW, BSA filings through Feb 2026",
    missingRecordsChecklist: [
      "No conflicting private easements found in Title search (Feb 2026)",
      "Landmark status verified with Landmarks Preservation Commission (LPC)",
      "Transit improvement easement certified with MTA capital program"
    ],
    relationshipsSummary: "Clean contiguous assemblage path. No prior transfer or negative covenant blocks this route.",
    relationshipsDetail: "Direct adjacency to designated landmark transfer corridor. Grantor retains required light/air clearance under ZR 81-64.",
    adjacentLots: [
      { lot: "Tax Lot 14 (Subject)", status: "Receiving Site Candidate", covenant: "Clear of encumbrance" },
      { lot: "Tax Lot 15 (Adjacent)", status: "Contiguous Commercial", covenant: "No adverse ZLDA" },
      { lot: "Tax Lot 16 (Corner)", status: "Transit Easement Parcel", covenant: "MTA Covenant compatible" }
    ],
    initialState: "Provisional - record review incomplete",
    finalDecision: "Pursue preliminary discussions",
    statusColor: "green",
    decisionNote: "Green means pursue preliminary discussions, not approved transfer.",
    reviewer: "Reviewed by: Specialist - Group 38",
    nextActions: [
      { text: "Initiate preliminary counterparty outreach to landmark holder", done: true },
      { text: "Commission receiving-site massing and daylight evaluation study", done: true },
      { text: "Prepare draft Cushman advisory representation term sheet", done: false }
    ],
    calcNote: "Starting calculation only - not proof of available, transferable, or buildable floor area."
  },
  "case-2": {
    id: "case-2",
    tag: "Case 2: No Unlock",
    title: "Seaport District - DOB Alteration Review",
    subtitle: "Pin flagged $22.5M, but record review confirms zero transferable rights",
    bbl: "1-00073-0001",
    zoningLot: "Pier 17 Historic District Assemblage",
    zoning: "C4-6 / South Street Seaport Special District",
    lotArea: "22,500 sq ft",
    baseFar: "3.4 (Actual non-complying)",
    sqFt: "76,500 sq ft",
    potentialUnlock: "$0",
    evidenceDoc: "DOB Alteration Type 1 Filing #12398402 (Pier 17 South Façade & Interior Renovations)",
    evidenceDate: "Filed Feb 2026",
    evidenceVersion: "v1.1 (DOB NOW Pending Examiner Review)",
    evidencePassage: "Proposed interior reconfiguration of second-story commercial footprint and building envelope repair to existing non-complying commercial structure. No enlargement or addition to zoning floor area is proposed or permitted under this alteration filing.",
    searchScope: "DOB NOW, NYC CPC Land Use Application Portal, ACRIS",
    missingRecordsChecklist: [
      "No CPC Special Permit application filed under ZR 91-60",
      "DOB Alt-1 filing does not modify certificate of occupancy floor area",
      "No TDR instrument or generating transfer parcel identified"
    ],
    relationshipsSummary: "A DOB alteration filing does not itself create development rights.",
    relationshipsDetail: "The filing is an ordinary renovation permit; it does not rezone the parcel, nor does it generate TDR credits without an approved City Planning Commission Special Permit.",
    adjacentLots: [
      { lot: "Pier 17 (Subject)", status: "Alteration Permit Only", covenant: "No transferable FAR created" },
      { lot: "Fulton St Waterfront", status: "Public Access Easement", covenant: "Strict height moratorium" },
      { lot: "South St Slip", status: "Maritime / Open Space", covenant: "Non-transferable parcel" }
    ],
    initialState: "Provisional - record review incomplete",
    finalDecision: "Stop this route",
    statusColor: "red",
    decisionNote: "Red means stop this route, not this property can never develop.",
    reviewer: "Reviewed by: Specialist - Group 38",
    nextActions: [
      { text: "Notify client and investment committee of non-viability under DOB filing", done: true },
      { text: "Correct automated pin valuation from $22.5M to $0 in internal desk records", done: true },
      { text: "Archive review packet; do not commit senior advisory resources", done: false }
    ],
    calcNote: "Starting calculation only - not proof of available, transferable, or buildable floor area."
  },
  "case-3": {
    id: "case-3",
    tag: "Case 3: Needs a Human",
    title: "Flatiron / Chelsea Assemblage - Prior Agreement Discovery",
    subtitle: "Promising zoning bonus invalidated by a discovered 1988 restrictive covenant",
    bbl: "1-00850-0012",
    zoningLot: "1988 Consolidated Zoning Lot (Tax Lots 11, 12, 13)",
    zoning: "C6-4M / Historic District Boundary",
    lotArea: "12,200 sq ft",
    baseFar: "10.0 (Starting)",
    sqFt: "122,000 sq ft",
    potentialUnlock: "WITHHELD - Pending Evidence",
    evidenceDoc: "Adopted Zoning Text Amendment vs. Fictional ZLDA Liber 1988-P-0442",
    evidenceDate: "Adopted Feb 2026 / Recorded Dec 1988",
    evidenceVersion: "ACRIS Reel 1422 Page 0881 (Fictional agreement - demo only)",
    evidencePassage: "Grantor covenants for itself and successors that all unutilized development rights and floor area allowances appurtenant to Lot 12 are irrevocably dedicated to the southern contiguous parcel in perpetuity, precluding subsequent severances without joint consent.",
    searchScope: "ACRIS Pre-1990 Microfilm Index, Title Insurance Exceptions Schedule B",
    missingRecordsChecklist: [
      "PRIOR RESTRICTION DISCOVERED: 1988 Zoning Lot Development Agreement (ZLDA)",
      "Unresolved zoning-lot boundary and cross-lot light & air easements",
      "Chain of title shows 1988 conveyance was never extinguished or subordinated"
    ],
    relationshipsSummary: "Prior transfer and restrictive covenant overlap prevents clean conveyance.",
    relationshipsDetail: "Unresolved boundary encumbrance. The subject tax lot was consolidated into a larger zoning lot in 1988. Excess floor area cannot be severed without all parties to the original ZLDA executing a cancellation agreement.",
    adjacentLots: [
      { lot: "Tax Lot 12 (Subject)", status: "Encumbered by 1988 ZLDA", covenant: "Dedicated to adjacent building" },
      { lot: "Tax Lot 11 (South)", status: "Beneficiary Parcel", covenant: "Holds exclusive floor area rights" },
      { lot: "Tax Lot 13 (North)", status: "Landmark Frontage", covenant: "Restricted light/air easement" }
    ],
    initialState: "Provisional - record review incomplete",
    finalDecision: "Get specific additional evidence - route to specialist",
    statusColor: "amber",
    decisionNote: "Amber means obtain specific additional evidence and route to specialist. Dollar unlock is withheld pending review.",
    reviewer: "Reviewed by: Specialist - Group 38",
    nextActions: [
      { text: "Obtain full certified copy of 1988 ZLDA Liber 1988-P-0442 from ACRIS archive", done: false },
      { text: "Confirm receiving-site structural and light/air boundary constraints", done: false },
      { text: "Order commercial title search and comprehensive survey inspection", done: false },
      { text: "Route to Cushman legal specialist for formal encumbrance opinion", done: false }
    ],
    calcNote: "Starting calculation only - not proof of available, transferable, or buildable floor area."
  }
}

const COMPARISON_CHART_DATA = [
  { name: "Case 1: Clean", value: 45.0, status: "green", label: "$45.0M", fill: "#10b981" },
  { name: "Case 2: No Unlock", value: 0.0, status: "red", label: "$0M", fill: "#ef4444" },
  { name: "Case 3: Needs Human", value: 0.0, status: "amber", label: "Withheld - pending evidence", fill: "#f59e0b" },
]

export function DecisionDeskView() {
  const [selectedCaseId, setSelectedCaseId] = useState<CaseId>("case-1")
  const [isCase3Revealed, setIsCase3Revealed] = useState<boolean>(false)

  const activeCase = CASES[selectedCaseId]

  // Case 3 dynamic state: before reveal it looks green/provisional, after reveal it turns amber
  const isCase3Active = selectedCaseId === "case-3"
  const currentStatus = isCase3Active 
    ? (isCase3Revealed ? "amber" : "provisional-green")
    : activeCase.statusColor

  const handleCaseChange = (caseId: CaseId) => {
    setSelectedCaseId(caseId)
    if (caseId !== "case-3") {
      setIsCase3Revealed(false)
    }
  }

  return (
    <div className="flex flex-col h-full w-full bg-[#0B1120] text-slate-200 overflow-y-auto font-sans">
      {/* Top Header & Context Framing */}
      <div className="px-6 py-5 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white tracking-tight uppercase flex items-center gap-2">
                  Air Rights Decision Desk
                  <Badge variant="outline" className="border-blue-500/30 text-blue-400 text-[10px] uppercase font-bold py-0.5">
                    NYC Development-Site Practice
                  </Badge>
                </h1>
                <p className="text-[12px] text-slate-400 mt-0.5">
                  Reviewed Advisory Desk • Preserving Cushman&apos;s information advantage through human judgement &amp; permissioned history.
                </p>
              </div>
            </div>
          </div>

          {/* Framing Quote Banner */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-3 max-w-xl text-[11px] text-slate-300 leading-snug">
            <span className="font-bold text-blue-400 uppercase tracking-wider block text-[9px] mb-0.5">Strategic Framing</span>
            &ldquo;Cushman is growing today, but AI threatens the information advantage supporting parts of its advisory business. We propose a reviewed Air Rights Decision Desk to preserve its value as basic research becomes cheaper.&rdquo;
          </div>
        </div>

        {/* Case Selector Tabs */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2">Select Case:</span>
            
            <button
              onClick={() => handleCaseChange("case-1")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
                selectedCaseId === "case-1"
                  ? "bg-emerald-950/70 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-950/50"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              <div className="h-2 w-2 rounded-full bg-emerald-500" />
              Case 1: Clean Unlock (Green)
            </button>

            <button
              onClick={() => handleCaseChange("case-2")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
                selectedCaseId === "case-2"
                  ? "bg-red-950/70 border-red-500 text-red-300 shadow-lg shadow-red-950/50"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              <div className="h-2 w-2 rounded-full bg-red-500" />
              Case 2: No Unlock (Red)
            </button>

            <button
              onClick={() => handleCaseChange("case-3")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
                selectedCaseId === "case-3"
                  ? "bg-amber-950/70 border-amber-500 text-amber-300 shadow-lg shadow-amber-950/50"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              <div className="h-2 w-2 rounded-full bg-amber-500" />
              Case 3: Needs a Human (Amber)
            </button>
          </div>

          {/* Workflow Pipeline Indicator */}
          <div className="hidden xl:flex items-center gap-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
            <span>Doc Extraction</span>
            <ArrowRight className="h-3 w-3 text-slate-600" />
            <span>Structured Fields</span>
            <ArrowRight className="h-3 w-3 text-slate-600" />
            <span>Relationship Checks</span>
            <ArrowRight className="h-3 w-3 text-slate-600" />
            <span>Coded Calc</span>
            <ArrowRight className="h-3 w-3 text-slate-600" />
            <span className="text-blue-400">Specialist Review</span>
          </div>
        </div>
      </div>

      {/* 4-PANEL LAYOUT (Evidence, Relationships, Decision, Visualization) */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 flex-1 min-h-0">
        
        {/* ================= PANEL 1: EVIDENCE ================= */}
        <Card className="bg-slate-900/90 border-slate-800 flex flex-col shadow-xl">
          <CardHeader className="pb-3 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Panel 1</span>
              <FileText className="h-4 w-4 text-blue-400" />
            </div>
            <CardTitle className="text-base font-bold text-white uppercase tracking-tight">
              Evidence Extraction
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Tax Lot vs. Zoning Lot • Source passages with verifiable citations
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pt-4 space-y-4 flex-1 overflow-y-auto text-xs">
            {/* Tax Lot vs Zoning Lot (Stored Separately) */}
            <div className="space-y-2 p-3 bg-slate-950/80 rounded-lg border border-slate-800">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Subject BBL:</span>
                <span className="font-mono font-bold text-white bg-slate-800 px-2 py-0.5 rounded text-[11px]">
                  {activeCase.bbl}
                </span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Zoning Lot:</span>
                <span className="font-mono text-right text-slate-300 text-[11px] max-w-[180px]">
                  {activeCase.zoningLot}
                </span>
              </div>
              <p className="text-[10px] text-amber-400/90 font-medium italic pt-1 border-t border-slate-800/80">
                Notice: A BBL identifies a tax lot, not a zoning lot and not a right. Stored separately.
              </p>
            </div>

            {/* Arithmetic Formula with Mandatory Warning Note */}
            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Coded Starting Calculation</span>
              <div className="font-mono text-slate-200 text-[11px] bg-slate-900 p-2 rounded border border-slate-800">
                {activeCase.lotArea} × {activeCase.baseFar} FAR = <span className="font-bold text-blue-400">{activeCase.sqFt}</span>
              </div>
              <p className="text-[10px] text-slate-400 italic font-medium leading-relaxed">
                *{activeCase.calcNote}
              </p>
            </div>

            {/* Source Document Citation & Highlighted Passage */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Source Citation</span>
                <span className="text-[10px] font-mono text-emerald-400 font-semibold">{activeCase.evidenceDate}</span>
              </div>
              <p className="font-semibold text-slate-200 text-[11px] leading-tight">
                {activeCase.evidenceDoc}
              </p>
              <div className="text-[9px] text-slate-500 font-mono">
                Version: {activeCase.evidenceVersion}
              </div>

              {/* Source Passage Box */}
              <div className="p-3 bg-blue-950/30 border border-blue-500/20 rounded-lg text-slate-300 text-[11px] leading-relaxed relative">
                <div className="absolute top-1 right-2 text-[9px] font-bold text-blue-400 uppercase tracking-tighter">
                  Verified Passage
                </div>
                <p className="italic pt-2">
                  &ldquo;{activeCase.evidencePassage}&rdquo;
                </p>
              </div>

              {/* Fictional Disclaimer if Case 3 */}
              {isCase3Active && (
                <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded text-[10px] text-amber-300">
                  <span className="font-bold block uppercase">Fictional agreement - demo only:</span>
                  Do not attach a fictional restriction to an identifiable real property as if it were factual.
                </div>
              )}
            </div>

            {/* Search Scope & Missing-Records Checklist */}
            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Search Scope &amp; Records Checklist</span>
              <p className="text-[10px] text-slate-400 font-mono">
                Scope: {activeCase.searchScope}
              </p>
              <ul className="space-y-1">
                {activeCase.missingRecordsChecklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-[10px] text-slate-300">
                    <CheckCircle2 className="h-3 w-3 text-blue-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[9px] text-slate-500 italic pt-1 border-t border-slate-800">
                &ldquo;No agreement found does not mean none exists.&rdquo;
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ================= PANEL 2: RELATIONSHIPS ================= */}
        <Card className="bg-slate-900/90 border-slate-800 flex flex-col shadow-xl">
          <CardHeader className="pb-3 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Panel 2</span>
              <Layers className="h-4 w-4 text-indigo-400" />
            </div>
            <CardTitle className="text-base font-bold text-white uppercase tracking-tight">
              Relationships &amp; Lots
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Boundary graph, covenants, and counterparty continuity
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-4 space-y-4 flex-1 overflow-y-auto text-xs">
            {/* Summary */}
            <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Lot Boundary Analysis</span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {activeCase.relationshipsSummary}
              </p>
            </div>

            {/* Adjacent Lots Topology */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Contiguous Assemblage Chain</span>
              <div className="space-y-2">
                {activeCase.adjacentLots.map((lot, idx) => (
                  <div key={idx} className="p-2.5 rounded bg-slate-950/60 border border-slate-800 flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-white text-[11px]">{lot.lot}</span>
                      <Badge variant="outline" className="text-[9px] border-slate-700 text-slate-400 uppercase">
                        {lot.status}
                      </Badge>
                    </div>
                    <span className="text-[10px] text-slate-400 italic">
                      Covenant: <span className="text-slate-300 font-medium">{lot.covenant}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Relationship Check Detail */}
            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Legal &amp; Regulatory Finding</span>
              <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                {activeCase.relationshipsDetail}
              </p>
            </div>

            {/* Counterparty & Permissioned History Adv */}
            <div className="p-3 bg-blue-950/20 border border-blue-900/40 rounded-lg text-[10px] text-slate-400 space-y-1">
              <span className="font-bold text-blue-400 uppercase tracking-wider block">Desk Advantage:</span>
              <p>
                The raw zoning data is public. Cushman&apos;s defensible moat is verified counterparty history, precedent review files, and institutional advisory judgement.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ================= PANEL 3: DECISION ================= */}
        <Card className="bg-slate-900/90 border-slate-800 flex flex-col shadow-xl">
          <CardHeader className="pb-3 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Panel 3</span>
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
            </div>
            <CardTitle className="text-base font-bold text-white uppercase tracking-tight">
              Specialist Review
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Provisional gate ➔ Specialist review ➔ Versioned packet
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-4 space-y-4 flex-1 overflow-y-auto text-xs">
            {/* Decision Status Badge / Box */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Decision State</span>
              
              {currentStatus === "green" && (
                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    <span className="text-sm font-black uppercase tracking-tight">Green: Pursue Preliminary Discussions</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-emerald-200/90 font-medium">
                    {activeCase.decisionNote}
                  </p>
                </div>
              )}

              {currentStatus === "red" && (
                <div className="p-4 rounded-xl bg-red-950/60 border border-red-500/50 text-red-300 space-y-2">
                  <div className="flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-red-400" />
                    <span className="text-sm font-black uppercase tracking-tight">Red: Stop This Route</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-red-200/90 font-medium">
                    {activeCase.decisionNote}
                  </p>
                </div>
              )}

              {currentStatus === "amber" && (
                <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-500/50 text-amber-300 space-y-2 animate-in fade-in duration-300">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-400" />
                    <span className="text-sm font-black uppercase tracking-tight">Amber: Get Specific Additional Evidence</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-amber-200/90 font-medium">
                    {activeCase.decisionNote}
                  </p>
                  <div className="pt-2 border-t border-amber-500/30 font-bold text-[10px] text-amber-300">
                    STATUS: Gain estimate withheld. No dollar unlock shown while under review.
                  </div>
                </div>
              )}

              {currentStatus === "provisional-green" && (
                <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 space-y-2">
                  <div className="flex items-center gap-2">
                    <HelpCircle className="h-5 w-5 text-blue-400" />
                    <span className="text-sm font-black uppercase tracking-tight">Provisional - Record Review Incomplete</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-400 font-medium">
                    Automated data extraction preliminary stage. Requires certified document check.
                  </p>
                </div>
              )}
            </div>

            {/* Case 3 Live Demo Trigger Button */}
            {isCase3Active && (
              <div className="p-3 bg-amber-950/30 border border-amber-500/40 rounded-xl space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 block">
                  Interactive Class Demo Trigger
                </span>
                <p className="text-[11px] text-slate-300">
                  Click to simulate uncovering the archived 1988 ZLDA restriction:
                </p>
                <Button
                  onClick={() => setIsCase3Revealed(!isCase3Revealed)}
                  className={`w-full font-bold text-xs uppercase tracking-wider py-2.5 transition-all ${
                    isCase3Revealed
                      ? "bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30"
                      : "bg-amber-600 hover:bg-amber-500 text-slate-950 shadow-lg shadow-amber-950/50"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 mr-2" />
                  {isCase3Revealed ? "Reset to Provisional State" : "Reveal Prior Agreement"}
                </Button>
              </div>
            )}

            {/* Named Reviewer Field */}
            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-blue-400" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Review Authority</span>
              </div>
              <span className="font-semibold text-white text-[11px]">
                {activeCase.reviewer}
              </span>
            </div>

            {/* Next Action Checklist */}
            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Next Required Actions Checklist
              </span>
              <ul className="space-y-1.5">
                {activeCase.nextActions.map((action, i) => (
                  <li key={i} className="flex items-start gap-2 text-[10px] text-slate-300">
                    <input 
                      type="checkbox" 
                      checked={action.done} 
                      readOnly 
                      className="mt-0.5 rounded border-slate-700 bg-slate-900 text-blue-500 pointer-events-none" 
                    />
                    <span className={action.done ? "line-through text-slate-500" : "font-medium"}>
                      {action.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* ================= PANEL 4: VISUALIZATION ================= */}
        <Card className="bg-slate-900/90 border-slate-800 flex flex-col shadow-xl">
          <CardHeader className="pb-3 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">Panel 4</span>
              <Building2 className="h-4 w-4 text-amber-400" />
            </div>
            <CardTitle className="text-base font-bold text-white uppercase tracking-tight">
              3D Massing &amp; Comps
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Conditional illustration &amp; cross-case valuation chart
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-4 space-y-4 flex-1 overflow-y-auto text-xs">
            {/* Conditional 3D Massing Illustration */}
            <div className="relative rounded-xl border border-slate-800 bg-slate-950 p-4 overflow-hidden flex flex-col items-center justify-center min-h-[160px]">
              <div className="absolute top-2 left-3 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                Conditional illustration - not an approved design
              </div>

              {/* Isometric Building Representation */}
              <div className="mt-4 flex items-end justify-center gap-3">
                {/* Base Lot Building */}
                <div className="w-14 h-24 bg-slate-700 rounded-t border-t border-x border-slate-500 flex flex-col justify-end p-1">
                  <span className="text-[8px] font-mono text-center text-slate-300">Existing Base</span>
                </div>

                {/* Simulated Air Rights Massing Top */}
                <div 
                  className={`w-14 rounded-t border-t border-x flex flex-col justify-center items-center transition-all duration-500 ${
                    currentStatus === "green" 
                      ? "h-36 bg-emerald-500/30 border-emerald-400 text-emerald-300"
                      : currentStatus === "red"
                      ? "h-36 bg-slate-800/20 border-slate-700 text-slate-600 opacity-40 line-through"
                      : "h-36 bg-amber-500/30 border-amber-400 text-amber-300 animate-pulse"
                  }`}
                >
                  <span className="text-[9px] font-black text-center uppercase tracking-tighter">
                    {currentStatus === "green" && "+FAR Bonus"}
                    {currentStatus === "red" && "Blocked"}
                    {currentStatus === "amber" && "Pending Check"}
                  </span>
                </div>
              </div>

              {/* Unlock Value Display */}
              <div className="mt-3 text-center">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Estimated Value Unlock</span>
                {currentStatus === "green" && (
                  <span className="text-xl font-black text-emerald-400">{activeCase.potentialUnlock}</span>
                )}
                {currentStatus === "red" && (
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-sm font-mono text-slate-500 line-through">$22.5M</span>
                    <span className="text-xl font-black text-red-500">$0</span>
                  </div>
                )}
                {currentStatus === "amber" && (
                  <div className="text-center">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-tight block">
                      Withheld - Pending Evidence
                    </span>
                    <span className="text-[9px] text-slate-500 italic">No dollar unlock released</span>
                  </div>
                )}
                {currentStatus === "provisional-green" && (
                  <span className="text-base font-bold text-slate-400">Provisional ($45M est.)</span>
                )}
              </div>
            </div>

            {/* Simple Case Comparison Bar Chart */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Valuation Comparison ($M)
                </span>
                <span className="text-[9px] font-mono text-slate-500">Demo Data Comps</span>
              </div>

              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={COMPARISON_CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                    <XAxis 
                      dataKey="name" 
                      tick={{ fill: '#94a3b8', fontSize: 9 }} 
                      interval={0}
                      angle={-15}
                      textAnchor="end"
                    />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} unit="M" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', fontSize: '11px' }}
                      formatter={(val: any, _name: any, item: any) => [item.payload.label, "Valuation Unlock"]}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {COMPARISON_CHART_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex items-center justify-between text-[9px] text-slate-400 border-t border-slate-800 pt-1.5">
                <span className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" /> Case 1: $45M
                </span>
                <span className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-red-500" /> Case 2: $0
                </span>
                <span className="flex items-center gap-1 text-amber-400 font-semibold">
                  <div className="h-2 w-2 rounded-full bg-amber-500" /> Case 3: Withheld
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}
