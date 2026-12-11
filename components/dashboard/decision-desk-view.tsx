"use client"

import React, { useState, useMemo, useEffect, useRef } from "react"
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
  Building2,
  Scale,
  Play,
  Eye,
  EyeOff,
  Clock,
  Printer,
  ClipboardList,
  Calculator
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList
} from "recharts"

type CaseId = "case-1" | "case-2" | "case-3"

interface ExtractionField {
  field: string
  value: string | null
  passage: string | null
  startIndex: number
  endIndex: number
}

interface ExtractionResult {
  logs: string[]
  durationMs: number
  fields: ExtractionField[]
  extractedCount: number
  missingCount: number
  priorAgreementStatus: string
  hasMissingMaterialField: boolean
}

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
  sourceDocumentText: string
  revealedDocumentText?: string
  searchScope: string
  missingRecordsChecklist: string[]
  relationshipsSummary: string
  relationshipsDetail: string
  adjacentLots: { lot: string; status: string; covenant: string }[]
  statusColor: "green" | "red" | "amber"
  decisionNote: string
  reviewer: string
  aiSuggestion: string
  specialistCheck: string
  specialistDecision: string
  nextActions: { text: string; done: boolean }[]
  calcNote: string
}

const CASES: Record<CaseId, CaseData> = {
  "case-1": {
    id: "case-1",
    tag: "Case 1: Clean Unlock",
    title: "200 Park Avenue — East Midtown Landmark TDR",
    subtitle: "200 Park Avenue, New York, NY 10166 • Special Midtown District receiving site",
    bbl: "1-01280-0014",
    zoningLot: "Zoning Lot 14 (Tax Lots 14, 15, 16)",
    zoning: "C5-3 / Special Midtown District",
    lotArea: "15,000 sq ft",
    baseFar: "12.0",
    sqFt: "180,000 sq ft",
    potentialUnlock: "$45.0M",
    evidenceDoc: "NYC DCP / CPC Resolution & Special Midtown District Text Amendment (N 170186(A) ZRM)",
    evidenceDate: "Adopted Feb 2026 (Author: Group 38, demo data)",
    evidenceVersion: "v2.4 (Certified by City Planning Commission)",
    evidencePassage: "In C5-3 and C6-4.5 Districts within the East Midtown Subdistrict, the City Planning Commission may grant special permits allowing the transfer of qualifying landmark development rights up to a maximum FAR of 12.0 for qualifying commercial receiving sites meeting transit improvement criteria.",
    sourceDocumentText: `CITY PLANNING COMMISSION RESOLUTION N 170186(A) ZRM
Adopted Feb 2026 — 200 Park Avenue, New York, NY 10166 (BBL 1-01280-0014, District C5-3)
Lot Area: 15,000 sq ft | Built: 132,000 sq ft | Zoning Max FAR: 12.0

In C5-3 and C6-4.5 Districts within the East Midtown Subdistrict, the City Planning Commission may grant special permits allowing the transfer of qualifying landmark development rights up to a maximum FAR of 12.0 for qualifying commercial receiving sites meeting transit improvement criteria.`,
    searchScope: "ACRIS, NYC DCP, DOB NOW, BSA filings through Feb 2026",
    missingRecordsChecklist: [
      "No conflicting private easements found in Title search (Feb 2026)",
      "Landmark status verified with Landmarks Preservation Commission (LPC)",
      "Transit improvement easement certified with MTA capital program"
    ],
    relationshipsSummary: "Clean contiguous assemblage path. No prior transfer or negative covenant blocks this route.",
    relationshipsDetail: "Direct adjacency to designated landmark transfer corridor. Grantor retains required light/air clearance under ZR 81-64.",
    adjacentLots: [
      { lot: "Tax Lot 14 (Subject)", status: "RECEIVING SITE CANDIDATE", covenant: "Clear of encumbrance" },
      { lot: "Tax Lot 15 (Adjacent)", status: "CONTIGUOUS COMMERCIAL", covenant: "No adverse prior agreement" },
      { lot: "Tax Lot 16 (Corner)", status: "TRANSIT EASEMENT PARCEL", covenant: "MTA Covenant compatible" }
    ],
    statusColor: "green",
    decisionNote: "Green means pursue preliminary discussions, not approved transfer.",
    reviewer: "Reviewed by: Senior Zoning Specialist (Group 38, Feb 2026 demo data)",
    aiSuggestion: "Provisional Green (CPC Resolution N 170186(A) ZRM — 48,000 sq ft TDR @ $938/BSF)",
    specialistCheck: "Verified CPC Resolution N 170186(A) ZRM, BBL 1-01280-0014, 48,000 sq ft transferable, $45.0M",
    specialistDecision: "Green - Pursue preliminary discussions ($45.0M)",
    nextActions: [
      { text: "Initiate preliminary counterparty outreach to landmark holder", done: false },
      { text: "Commission receiving-site massing and daylight evaluation study", done: false },
    ],
    calcNote: "Starting calculation only - not proof of available, transferable, or buildable floor area."
  },
  "case-2": {
    id: "case-2",
    tag: "Case 2: No Unlock",
    title: "Long Island City — DOB Alteration Review",
    subtitle: "Record review confirms zero transferable development rights",
    bbl: "4-00073-0001",
    zoningLot: "Zoning Lot 1 (Tax Lot 1)",
    zoning: "C4-6 / Special District",
    lotArea: "Not stated",
    baseFar: "Not stated",
    sqFt: "0 sq ft",
    potentialUnlock: "$0",
    evidenceDoc: "DOB Alteration Type 1 Filing #12398402 (Façade & Interior Renovations)",
    evidenceDate: "Filed Jan 2026 (Author: Group 38, demo data)",
    evidenceVersion: "v1.1 (DOB NOW Pending Examiner Review)",
    evidencePassage: "No floor-area increase, no zoning-lot merger, and no development-rights transfer is requested in this filing.",
    sourceDocumentText: `NYC DOB ALT-1 FILING #12398402 (Filed Jan 2026)
Location: 41-15 Crescent St, Long Island City, Queens • BBL 4-00073-0001 • Zoning: C4-6
Proposed Work: interior reconfiguration of second-story commercial footprint and building envelope repair to existing non-complying commercial structure.
No enlargement or addition to zoning floor area is proposed or permitted under this alteration filing.`,
    searchScope: "DOB NOW, NYC CPC Land Use Application Portal, ACRIS",
    missingRecordsChecklist: [
      "No CPC Special Permit application filed",
      "DOB Alt-1 filing does not modify certificate of occupancy floor area",
      "No TDR instrument or adjacent generating lot identified"
    ],
    relationshipsSummary: "A DOB alteration filing does not itself create development rights.",
    relationshipsDetail: "Earlier estimate $22.5M was corrected to $0 because no TDR was documented. The filing is an ordinary renovation permit; no adjacent lot or TDR instrument exists.",
    adjacentLots: [
      { lot: "Subject Parcel (Tax Lot 1)", status: "ALTERATION PERMIT ONLY", covenant: "No transferable FAR created" },
      { lot: "Adjacent Lot", status: "NONE DOCUMENTED", covenant: "No assemblage path" },
      { lot: "TDR Instrument", status: "NOT FOUND", covenant: "No documented TDR" }
    ],
    statusColor: "red",
    decisionNote: "Red means stop this route, not this property can never develop.",
    reviewer: "Reviewed by: Senior Zoning Specialist (Group 38, Feb 2026 demo data)",
    aiSuggestion: "Provisional Flag - Alteration Filing Detected",
    specialistCheck: "Checked DOB Alt-1 Filing #12398402, 'No enlargement or addition to zoning floor area', $0",
    specialistDecision: "Red - Stop this route ($0)",
    nextActions: [
      { text: "Notify client of non-viability ($0 because no adjacent lot and no documented TDR were found)", done: false },
      { text: "Archive review packet; do not commit senior advisory resources", done: false }
    ],
    calcNote: "Starting calculation only - not proof of available, transferable, or buildable floor area."
  },
  "case-3": {
    id: "case-3",
    tag: "Case 3: Needs a Human",
    title: "West Chelsea — Prior Agreement Discovery",
    subtitle: "Promising zoning bonus invalidated by a discovered 1988 restrictive covenant",
    bbl: "1-00376-0011/0013",
    zoningLot: "Zoning Lot 12 (Tax Lots 11, 12, 13 - Pending)",
    zoning: "C6-4M / Historic District Boundary",
    lotArea: "Not stated",
    baseFar: "Not stated",
    sqFt: "Not stated",
    potentialUnlock: "WITHHELD - Pending Evidence",
    evidenceDoc: "Adopted Zoning Text Amendment vs. Fictional ZLDA Liber 1988-P-0442",
    evidenceDate: "Adopted Nov 2025 / Recorded Dec 1988 (Author: Group 38, demo data)",
    evidenceVersion: "ACRIS Reel 1422 Page 0881 (Fictional agreement - demo only)",
    evidencePassage: "Grantor covenants for itself and successors that all unutilized development rights and floor area allowances appurtenant to Lot 11/13 are irrevocably dedicated to the southern contiguous parcel in perpetuity, precluding subsequent severances without joint consent.",
    sourceDocumentText: `ADOPTED ZONING TEXT AMENDMENT — WEST CHELSEA / C6-4M HISTORIC DISTRICT BOUNDARY
Adopted Nov 2025 • BBL 1-00376-0011/0013 • District: C6-4M
This amendment permits qualifying floor area transfers for eligible receiving sites subject to clean title and unencumbered zoning lot status.
Prior agreement search not yet run. A 1988 Zoning Lot Development Agreement, Liber 1988-P-0442, is referenced in the file index, but the agreement itself was not in the document provided.`,
    revealedDocumentText: `ZONING LOT DEVELOPMENT AGREEMENT (ZLDA) Liber 1988-P-0442 | Recorded Dec 1988 (Fictional agreement - demo only)
Subject Parcel BBL 1-00376-0011/0013 • District: C6-4M
Grantor covenants for itself and successors that all unutilized development rights and floor area allowances appurtenant to Lot 11/13 are irrevocably dedicated to the southern contiguous parcel in perpetuity, precluding subsequent severances without joint consent.`,
    searchScope: "ACRIS Pre-1990 Microfilm Index, Title Insurance Exceptions Schedule B",
    missingRecordsChecklist: [
      "PRIOR RESTRICTION DISCOVERED: 1988 ZLDA, Liber 1988-P-0442",
      "Unresolved zoning-lot boundary and cross-lot light & air easements",
      "Chain of title shows 1988 conveyance was never extinguished or subordinated"
    ],
    relationshipsSummary: "Prior transfer and restrictive covenant overlap prevents clean conveyance.",
    relationshipsDetail: "Unresolved boundary encumbrance. The subject tax lot was consolidated into a larger zoning lot in 1988. Excess floor area cannot be severed without all parties to the original ZLDA executing a cancellation agreement.",
    adjacentLots: [
      { lot: "Tax Lots 11/13 (Subject)", status: "ENCUMBERED BY 1988 ZLDA", covenant: "1988 ZLDA, Liber 1988-P-0442" },
      { lot: "Contiguous South Lot", status: "BENEFICIARY PARCEL", covenant: "Holds exclusive floor area rights" },
      { lot: "Adjacent North Lot", status: "LANDMARK FRONTAGE", covenant: "Restricted light/air easement" }
    ],
    statusColor: "amber",
    decisionNote: "Amber means obtain specific additional evidence and route to specialist. Dollar unlock is withheld pending review.",
    reviewer: "Reviewed by: Senior Zoning Specialist (Group 38, Feb 2026 demo data)",
    aiSuggestion: "Provisional Amber - Prior Agreement Not Found",
    specialistCheck: "1988 ZLDA Liber 1988-P-0442 referenced in file index, agreement not in document provided, no figure released",
    specialistDecision: "Amber, get specific additional evidence (Withheld)",
    nextActions: [
      { text: "1988 ZLDA (Liber 1988-P-0442) reviewed — encumbrance confirmed", done: true },
      { text: "Route to Cushman legal specialist for formal cancellation/subordination feasibility", done: false }
    ],
    calcNote: "Starting calculation only - not proof of available, transferable, or buildable floor area."
  }
}

const COMPARISON_CHART_DATA = [
  { name: "Case 1", value: 45.0, visualValue: 45.0, status: "green", label: "$45.0M", fill: "#059669" },
  { name: "Case 2", value: 0.0, visualValue: 0.0, status: "red", label: "$0", fill: "#DC2626" },
  { name: "Case 3", value: 0.0, visualValue: 0.0, status: "amber", label: "Withheld, no value", fill: "#D97706" },
]

function runDeterministicExtraction(
  docText: string,
  options: { isCase3Revealed: boolean; caseId: CaseId }
): ExtractionResult {
  const start = performance.now()
  const logs: string[] = []
  const fields: ExtractionField[] = []

  logs.push(`Reading document text... ${docText.length} characters`)

  const bblMatch = /\b([1-5])-(\d{5})-(\d{4}(?:\/\d{4})?)\b/.exec(docText)
  if (bblMatch) {
    const fullBbl = bblMatch[0]
    const pos = bblMatch.index
    const bblLine = docText.split("\n").find((l) => l.includes(fullBbl))?.trim() || fullBbl
    logs.push(`Searching for BBL pattern... found ${fullBbl} at character ${pos}`)
    fields.push({
      field: "BBL",
      value: `${fullBbl}\n(Borough ${bblMatch[1]}, Block ${bblMatch[2]}, Lot ${bblMatch[3]})`,
      passage: bblLine,
      startIndex: pos,
      endIndex: pos + fullBbl.length,
    })
  } else {
    logs.push(`Searching for BBL pattern... not stated in this document`)
    fields.push({ field: "BBL", value: null, passage: null, startIndex: -1, endIndex: -1 })
  }

  const zoningMatch = /\b(C[1-8]-[1-9][A-Z0-9.]*|R[1-9][0-9]?[A-Z]?|M[1-3]-[1-9][A-Z]?)\b/.exec(docText)
  if (zoningMatch) {
    const zLine = docText.split("\n").find((l) => l.includes(zoningMatch[0]))?.trim() || zoningMatch[0]
    logs.push(`Searching for zoning district... found ${zoningMatch[0]}`)
    fields.push({
      field: "Zoning District",
      value: zoningMatch[0],
      passage: zLine,
      startIndex: zoningMatch.index,
      endIndex: zoningMatch.index + zoningMatch[0].length,
    })
  } else {
    logs.push(`Searching for zoning district... not stated in this document`)
    fields.push({ field: "Zoning District", value: null, passage: null, startIndex: -1, endIndex: -1 })
  }

  const lotAreaMatch = /Lot\s+Area:\s*(\d{1,3}(?:,\d{3})+)\s*sq\s*ft/i.exec(docText)
  const builtAreaMatch = /Built:\s*(\d{1,3}(?:,\d{3})+)\s*sq\s*ft/i.exec(docText)
  const farMatch = /(?:Zoning\s+Max\s+FAR|Base\s+FAR|maximum\s+FAR\s+of|FAR)[:\s]+(\d+(?:\.\d+)?)/i.exec(docText)

  if (lotAreaMatch && farMatch) {
    logs.push(`Searching for lot area and FAR... found ${lotAreaMatch[1]} sq ft, FAR ${farMatch[1]}`)
  } else if (lotAreaMatch) {
    logs.push(`Searching for lot area and FAR... found ${lotAreaMatch[1]} sq ft; FAR not stated in this document`)
  } else if (farMatch) {
    logs.push(`Searching for lot area and FAR... lot area not stated in this document; found FAR ${farMatch[1]}`)
  } else {
    logs.push(`Searching for lot area and FAR... not stated in this document`)
  }

  fields.push({
    field: "Lot Area",
    value: lotAreaMatch ? `${lotAreaMatch[1]} sq ft` : null,
    passage: lotAreaMatch
      ? "Lot Area: 15,000 sq ft | Built: 132,000 sq ft"
      : options.caseId === "case-2"
      ? "No passage in this document for this field — Alt-1 renovation filing omits lot area."
      : "No passage in this document for this field — text amendment covers district rules, not lot area.",
    startIndex: lotAreaMatch ? lotAreaMatch.index : -1,
    endIndex: lotAreaMatch ? lotAreaMatch.index + lotAreaMatch[0].length : -1,
  })

  fields.push({
    field: "Built Sq Ft",
    value: builtAreaMatch ? `${builtAreaMatch[1]} sq ft` : null,
    passage: builtAreaMatch
      ? "Built: 132,000 sq ft | Zoning Max FAR: 12.0"
      : options.caseId === "case-2"
      ? "No passage in this document for this field — Alt-1 renovation filing omits built floor area."
      : "No passage in this document for this field — text amendment omits parcel built area.",
    startIndex: builtAreaMatch ? builtAreaMatch.index : -1,
    endIndex: builtAreaMatch ? builtAreaMatch.index + builtAreaMatch[0].length : -1,
  })

  fields.push({
    field: "FAR",
    value: farMatch ? farMatch[1] : null,
    passage: farMatch
      ? "allowing the transfer of qualifying landmark development rights up to a maximum FAR of 12.0"
      : options.caseId === "case-2"
      ? "No passage in this document for this field — Alt-1 renovation filing omits FAR."
      : "No passage in this document for this field — text amendment omits parcel Max FAR.",
    startIndex: farMatch ? farMatch.index : -1,
    endIndex: farMatch ? farMatch.index + farMatch[0].length : -1,
  })

  const docTypeMatch = /(CITY PLANNING COMMISSION RESOLUTION N 170186\(A\) ZRM|NYC DOB ALT-1 FILING #12398402|ZONING LOT DEVELOPMENT AGREEMENT \(ZLDA\) Liber 1988-P-0442|ADOPTED ZONING TEXT AMENDMENT[^\n]*)/i.exec(docText)
  fields.push({
    field: "Document Type",
    value: docTypeMatch
      ? (options.caseId === "case-1"
          ? "CPC Resolution N 170186(A) ZRM"
          : options.caseId === "case-2"
          ? "DOB Alt-1 Filing #12398402"
          : docTypeMatch[0].includes("ZLDA")
          ? "Zoning Lot Development Agreement (ZLDA)"
          : "Adopted Zoning Text Amendment")
      : null,
    passage: docTypeMatch ? docTypeMatch[0].trim() : null,
    startIndex: docTypeMatch ? docTypeMatch.index : -1,
    endIndex: docTypeMatch ? docTypeMatch.index + docTypeMatch[0].length : -1,
  })

  const dateMatch = /(?:Adopted|Filed|Recorded)\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}/i.exec(docText)
  const dateLine = dateMatch ? docText.split("\n").find((l) => l.includes(dateMatch[0]))?.trim() || dateMatch[0] : null
  fields.push({
    field: "Document Date",
    value: dateMatch ? dateMatch[0] : null,
    passage: dateLine,
    startIndex: dateMatch ? dateMatch.index : -1,
    endIndex: dateMatch ? dateMatch.index + dateMatch[0].length : -1,
  })

  const noIncreaseMatch = /No enlargement or addition to zoning floor area is proposed or permitted under this alteration filing\./i.exec(docText)
  const devIncreaseMatch = !noIncreaseMatch
    ? /(allowing the transfer of qualifying landmark development rights up to a maximum FAR of \d+(?:\.\d+)?|permits qualifying floor area transfers for eligible receiving sites subject to clean title and unencumbered zoning lot status\.)/i.exec(docText)
    : null
  fields.push({
    field: "Development-Rights Increase",
    value: devIncreaseMatch
      ? (options.caseId === "case-1"
          ? "Transfer of qualifying landmark development rights up to FAR 12.0"
          : "Qualifying floor area transfers permitted (subject to clean title)")
      : null,
    passage: devIncreaseMatch ? devIncreaseMatch[0] : (noIncreaseMatch ? noIncreaseMatch[0] : null),
    startIndex: devIncreaseMatch ? devIncreaseMatch.index : (noIncreaseMatch ? noIncreaseMatch.index : -1),
    endIndex: devIncreaseMatch
      ? devIncreaseMatch.index + devIncreaseMatch[0].length
      : (noIncreaseMatch ? noIncreaseMatch.index + noIncreaseMatch[0].length : -1),
  })

  const priorIndexRefMatch = /Prior agreement search not yet run\. A 1988 Zoning Lot Development Agreement, Liber 1988-P-0442, is referenced in the file index, but the agreement itself was not in the document provided\./i.exec(docText)
  const priorRevealedMatch = /irrevocably dedicated to the southern contiguous parcel in perpetuity/i.exec(docText)
  let priorAgreementStatus = "not found"
  if (priorRevealedMatch) {
    priorAgreementStatus = "found, 1988 ZLDA"
    logs.push(`Checking for prior agreement keywords... found, 1988 ZLDA (Liber 1988-P-0442)`)
    fields.push({
      field: "Prior Agreement",
      value: "Found: 1988 ZLDA (Liber 1988-P-0442)",
      passage: priorRevealedMatch[0],
      startIndex: priorRevealedMatch.index,
      endIndex: priorRevealedMatch.index + priorRevealedMatch[0].length,
    })
  } else if (priorIndexRefMatch) {
    priorAgreementStatus = "referenced in index, agreement not in document"
    logs.push(`Checking for prior agreement keywords... 1988 ZLDA Liber 1988-P-0442 referenced in index, agreement not in document`)
    fields.push({
      field: "Prior Agreement",
      value: null,
      passage: priorIndexRefMatch[0],
      startIndex: priorIndexRefMatch.index,
      endIndex: priorIndexRefMatch.index + priorIndexRefMatch[0].length,
    })
  } else {
    logs.push(`Checking for prior agreement keywords... not found`)
    fields.push({
      field: "Prior Agreement",
      value: null,
      passage:
        options.caseId === "case-1"
          ? "No passage in this document for this field — the CPC Resolution records no prior encumbrance."
          : "No passage in this document for this field — DOB Alt-1 filings do not record prior agreements.",
      startIndex: -1,
      endIndex: -1,
    })
  }

  const missingFieldsList = fields.filter((f) => f.value === null).map((f) => f.field)
  const extractedCount = fields.filter((f) => f.value !== null).length
  const missingCount = missingFieldsList.length
  const hasMissingMaterialField = fields.some(
    (f) => ["BBL", "Zoning District", "Lot Area", "FAR", "Document Type", "Development-Rights Increase"].includes(f.field) && f.value === null
  )

  const durationMs = Math.max(1, Math.round((performance.now() - start) * 10) / 10)
  const extractedWord = extractedCount === 1 ? "field" : "fields"
  const missingWord = missingCount === 1 ? "field" : "fields"
  if (options.caseId === "case-1") {
    logs.push(`Extraction complete. ${extractedCount} ${extractedWord} extracted, 1 finding: no prior agreement found.`)
  } else if (options.caseId === "case-3" && !options.isCase3Revealed) {
    logs.push(`Extraction complete. ${extractedCount} ${extractedWord} extracted, ${missingCount} ${missingWord} not stated, prior agreement not found.`)
  } else {
    logs.push(`Extraction complete. ${extractedCount} ${extractedWord} extracted, ${missingCount} ${missingWord} not stated.`)
  }

  const timedLogs = logs.map((line, i) => `[${(i * 0.3).toFixed(1)}s] ${line}`)

  return {
    logs: timedLogs,
    durationMs,
    fields,
    extractedCount,
    missingCount,
    priorAgreementStatus,
    hasMissingMaterialField,
  }
}

function HighlightedDocumentText({ text, spans }: { text: string; spans: { start: number; end: number }[] }) {
  const validSpans = spans
    .filter((s) => s.start >= 0 && s.end > s.start)
    .sort((a, b) => a.start - b.start)

  if (validSpans.length === 0) {
    return <span className="whitespace-pre-wrap">{text}</span>
  }

  const merged: { start: number; end: number }[] = []
  for (const s of validSpans) {
    const last = merged[merged.length - 1]
    if (!last || s.start > last.end) {
      merged.push({ ...s })
    } else {
      last.end = Math.max(last.end, s.end)
    }
  }

  const parts: React.ReactNode[] = []
  let cursor = 0
  merged.forEach((s, i) => {
    if (cursor < s.start) {
      parts.push(<span key={`t-${i}`}>{text.slice(cursor, s.start)}</span>)
    }
    parts.push(
      <mark key={`m-${i}`} className="bg-emerald-100 text-emerald-900 border border-emerald-300 rounded px-0.5 font-semibold">
        {text.slice(s.start, s.end)}
      </mark>
    )
    cursor = s.end
  })
  if (cursor < text.length) {
    parts.push(<span key="t-end">{text.slice(cursor)}</span>)
  }

  return <span className="whitespace-pre-wrap">{parts}</span>
}

export function DecisionDeskView({ classroomMode = false }: { classroomMode?: boolean }) {
  const [selectedCaseId, setSelectedCaseId] = useState<CaseId>("case-1")
  const [isCase3Revealed, setIsCase3Revealed] = useState<boolean>(false)
  const [showDocText, setShowDocText] = useState<boolean>(false)
  const [extractionByKey, setExtractionByKey] = useState<Record<string, ExtractionResult>>({})
  const [visibleLogsByKey, setVisibleLogsByKey] = useState<Record<string, number>>({})
  const [hasHydrated, setHasHydrated] = useState<boolean>(false)
  const timerIdsRef = useRef<ReturnType<typeof setTimeout>[]>([])

  // Case 1 Interactive FAR Calculator state
  const [calcLotArea, setCalcLotArea] = useState<number>(15000)
  const [calcFar, setCalcFar] = useState<number>(12.0)
  const [calcBuilt, setCalcBuilt] = useState<number>(132000)

  const allowedSqFt = Math.round(calcLotArea * calcFar)
  const transferableSqFt = Math.max(0, allowedSqFt - calcBuilt)
  const sliderPct = Math.max(0, Math.min(100, (calcFar / 24.0) * 100))

  const handleResetFarCalc = () => {
    setCalcLotArea(15000)
    setCalcFar(12.0)
    setCalcBuilt(132000)
  }

  useEffect(() => {
    try {
      localStorage.removeItem("cw-decision-desk-state")
      const raw = localStorage.getItem("cw-decision-desk-state-v4")
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed.selectedCaseId) setSelectedCaseId(parsed.selectedCaseId)
        if (typeof parsed.isCase3Revealed === "boolean") setIsCase3Revealed(parsed.isCase3Revealed)
        if (parsed.extractionByKey && typeof parsed.extractionByKey === "object") {
          setExtractionByKey(parsed.extractionByKey)
          const restoredCounts: Record<string, number> = {}
          for (const [k, v] of Object.entries(parsed.extractionByKey)) {
            restoredCounts[k] = (v as ExtractionResult).logs.length
          }
          setVisibleLogsByKey(restoredCounts)
        }
      }
    } catch {
      // Ignore invalid JSON
    }
    setHasHydrated(true)
    return () => {
      timerIdsRef.current.forEach(clearTimeout)
    }
  }, [])

  useEffect(() => {
    if (!hasHydrated) return
    try {
      localStorage.setItem(
        "cw-decision-desk-state-v4",
        JSON.stringify({ selectedCaseId, isCase3Revealed, extractionByKey })
      )
    } catch {
      // Ignore storage errors
    }
  }, [hasHydrated, selectedCaseId, isCase3Revealed, extractionByKey])

  const activeCase = CASES[selectedCaseId]
  const isCase3Active = selectedCaseId === "case-3"

  const activeDocumentText = useMemo(() => {
    if (isCase3Active && isCase3Revealed && activeCase.revealedDocumentText) {
      return activeCase.revealedDocumentText
    }
    return activeCase.sourceDocumentText
  }, [activeCase, isCase3Active, isCase3Revealed])

  const extractionKey = `${selectedCaseId}-${isCase3Active && isCase3Revealed ? "revealed" : "initial"}`
  const currentExtraction = extractionByKey[extractionKey]
  const visibleLogCount = visibleLogsByKey[extractionKey] ?? (currentExtraction ? currentExtraction.logs.length : 0)
  const isExtractionComplete = Boolean(currentExtraction && visibleLogCount >= currentExtraction.logs.length)

  const currentStatus = isCase3Active
    ? (isCase3Revealed ? "amber" : "provisional-green")
    : activeCase.statusColor

  const handleCaseChange = (caseId: CaseId) => {
    setSelectedCaseId(caseId)
  }

  const handleRunLiveExtraction = () => {
    timerIdsRef.current.forEach(clearTimeout)
    timerIdsRef.current = []

    const result = runDeterministicExtraction(activeDocumentText, {
      isCase3Revealed,
      caseId: selectedCaseId,
    })
    setExtractionByKey((prev) => ({ ...prev, [extractionKey]: result }))
    setVisibleLogsByKey((prev) => ({ ...prev, [extractionKey]: 1 }))
    setShowDocText(true)

    result.logs.forEach((_, idx) => {
      if (idx === 0) return
      const tid = setTimeout(() => {
        setVisibleLogsByKey((prev) => ({ ...prev, [extractionKey]: idx + 1 }))
      }, idx * 300)
      timerIdsRef.current.push(tid)
    })
  }

  const highlightSpans = useMemo(() => {
    if (!currentExtraction) return []
    return currentExtraction.fields
      .filter((f) => f.startIndex >= 0 && f.endIndex > f.startIndex)
      .map((f) => ({ start: f.startIndex, end: f.endIndex }))
  }, [currentExtraction])

  const greenBlockedByMissingField =
    currentStatus === "green" && currentExtraction?.hasMissingMaterialField

  const formatNumInput = (val: number) => val.toLocaleString("en-US")
  const parseNumInput = (str: string) => {
    const cleaned = str.replace(/,/g, "").replace(/[^\d.]/g, "")
    const n = Number(cleaned)
    return Number.isFinite(n) ? n : 0
  }

  return (
    <div className={`flex flex-col h-full w-full bg-[#F0FDF4] text-gray-900 overflow-y-auto overflow-x-hidden font-sans ${classroomMode ? "text-[15px]" : ""}`}>
      {/* Classroom Mode Checklist */}
      {classroomMode && (
        <div className="px-6 py-2.5 bg-[#D1FAE5] border-b border-[#A7F3D0] text-[#065F46] flex flex-wrap items-center gap-3 text-xs shrink-0 print:hidden">
          <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#065F46]">
            <ClipboardList className="h-4 w-4" strokeWidth={1.75} /> Classroom Checklist:
          </span>
          <span className="font-medium">
            1. Open site 5 minutes early. 2. Wait for map tiles. 3. Start on Decision Desk, Case 1. 4. Case 3 Reveal is the key moment. 5. If Wi-Fi fails, use the still images below.
          </span>
        </div>
      )}

      {/* Top Header & Context Framing */}
      <div className="px-6 pt-5 pb-4 border-b border-[#A7F3D0] bg-[#ECFDF5] print:hidden">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-[#D1FAE5] border border-[#A7F3D0] flex items-center justify-center text-[#065F46] shrink-0">
              <Scale className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <div>
              <h1 className={`${classroomMode ? "text-2xl" : "text-xl"} font-bold text-gray-900 tracking-tight uppercase whitespace-nowrap`}>
                AIR RIGHTS DECISION DESK
              </h1>
              <p className="text-xs font-semibold tracking-wider text-[#065F46] uppercase mt-0.5 whitespace-nowrap">
                NYC DEVELOPMENT-SITE PRACTICE
              </p>
            </div>
          </div>

          <div className="bg-[#D1FAE5]/70 border border-[#A7F3D0] rounded-lg px-4 py-2.5 max-w-xl text-xs text-gray-900 leading-snug">
            <span className="font-semibold text-[#065F46] uppercase tracking-wider block text-[10px] mb-0.5">Strategic Framing</span>
            &ldquo;Cushman is growing today, but AI threatens the information advantage supporting parts of its advisory business. We propose a reviewed Air Rights Decision Desk to preserve its value as basic research becomes cheaper.&rdquo;
          </div>
        </div>

        {/* Case Selector + 5-Step Stepper */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#A7F3D0]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#065F46] uppercase tracking-wider mr-1">Select Case:</span>

            <button
              type="button"
              onClick={() => handleCaseChange("case-1")}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-2 border cursor-pointer ${
                selectedCaseId === "case-1"
                  ? "bg-[#D1FAE5] border-[#059669] text-[#065F46]"
                  : "bg-[#F8FFFC] border-[#A7F3D0] text-[#065F46] hover:bg-[#D1FAE5]/60"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Case 1: Clean Unlock (Green)
            </button>

            <button
              type="button"
              onClick={() => handleCaseChange("case-2")}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-2 border cursor-pointer ${
                selectedCaseId === "case-2"
                  ? "bg-red-50 border-red-500 text-red-800"
                  : "bg-[#F8FFFC] border-[#A7F3D0] text-[#065F46] hover:bg-[#D1FAE5]/60"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-red-600" />
              Case 2: No Unlock (Red)
            </button>

            <button
              type="button"
              onClick={() => handleCaseChange("case-3")}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-2 border cursor-pointer ${
                selectedCaseId === "case-3"
                  ? "bg-amber-50 border-amber-500 text-amber-900"
                  : "bg-[#F8FFFC] border-[#A7F3D0] text-[#065F46] hover:bg-[#D1FAE5]/60"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              Case 3: Needs a Human (Amber)
            </button>
          </div>

          <div className="hidden 2xl:flex items-center gap-2 text-[11px] font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">
            <span className="text-[#065F46] font-bold">Progress:</span>
            <span className="text-emerald-700 font-semibold">DOC EXTRACTION</span>
            <ArrowRight className="h-3 w-3 text-gray-400" strokeWidth={1.75} />
            <span>STRUCTURED FIELDS</span>
            <ArrowRight className="h-3 w-3 text-gray-400" strokeWidth={1.75} />
            <span>RELATIONSHIP CHECKS</span>
            <ArrowRight className="h-3 w-3 text-gray-400" strokeWidth={1.75} />
            <span>CODED CALC</span>
            <ArrowRight className="h-3 w-3 text-gray-400" strokeWidth={1.75} />
            <span className="text-emerald-700 font-semibold">SPECIALIST REVIEW</span>
          </div>
        </div>
      </div>

      {/* 2-COLUMN LAYOUT (Never 4 across!) */}
      <div className="p-4 sm:p-5 space-y-5 max-w-[1600px] w-full mx-auto min-w-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch print:hidden min-w-0">
          
          {/* ================= LEFT COLUMN: PANEL 1 (EVIDENCE) + PANEL 2 (RELATIONSHIPS) ================= */}
          <div className="flex flex-col gap-5 min-w-0">
            {/* PANEL 1: EVIDENCE EXTRACTION */}
            <Card className="bg-[#F8FFFC] border-[#A7F3D0] flex flex-col shadow-none overflow-hidden min-w-0">
              <CardHeader className="pb-3 pt-4 px-5 bg-[#ECFDF5] border-b border-[#A7F3D0]">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-sm font-bold text-[#065F46] uppercase tracking-tight flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
                    EVIDENCE EXTRACTION
                  </CardTitle>
                  <Badge variant="outline" className="border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46] text-[10px] font-semibold">
                    Panel 1
                  </Badge>
                </div>
                <CardDescription className="text-xs text-[#065F46]/80">
                  Tax Lot vs. Zoning Lot • Runtime parser &amp; verifiable citations
                </CardDescription>
              </CardHeader>

              <CardContent className="p-5 space-y-4 text-xs">
                {/* LIVE EXTRACTION CONTROLS */}
                <div className="p-4 bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg space-y-3">
                  <p className="text-xs text-gray-800 leading-relaxed">
                    Live extraction, run in your browser. Deterministic parser, no LLM call, no live API. It reads the document text shown here and extracts fields from it at runtime.
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <Button
                      size="sm"
                      onClick={handleRunLiveExtraction}
                      className="bg-[#059669] hover:bg-emerald-700 text-white font-semibold text-xs gap-1.5 h-8 cursor-pointer"
                    >
                      <Play className="h-3 w-3 fill-current" strokeWidth={1.75} />
                      Run Live Extraction
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowDocText(!showDocText)}
                      className="border-[#A7F3D0] bg-white text-[#065F46] hover:bg-[#D1FAE5] text-xs font-medium gap-1.5 h-8 cursor-pointer"
                    >
                      {showDocText ? <EyeOff className="h-3.5 w-3.5" strokeWidth={1.75} /> : <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />}
                      {showDocText ? "Hide document text" : "Show document text"}
                    </Button>
                  </div>

                  {showDocText && (
                    <div className="p-3 bg-white border border-gray-200 rounded text-xs font-mono text-gray-800 leading-relaxed">
                      <div className="text-[10px] font-sans uppercase font-semibold text-gray-500 mb-1.5">
                        Source Document Text ({activeDocumentText.length} characters)
                      </div>
                      <HighlightedDocumentText text={activeDocumentText} spans={highlightSpans} />
                    </div>
                  )}

                  {currentExtraction && (
                    <div className="space-y-2.5 pt-1">
                      <div className="p-3 bg-white border border-gray-200 rounded font-mono text-[11px] space-y-1 text-emerald-800">
                        {currentExtraction.logs.slice(0, visibleLogCount).map((line, i) => (
                          <div key={i} className="leading-snug">&gt; {line}</div>
                        ))}
                        {!isExtractionComplete && (
                          <div className="text-emerald-600 animate-pulse">&gt; Running parser...</div>
                        )}
                      </div>

                      {isExtractionComplete && (
                        <div className="overflow-x-auto border border-[#A7F3D0] rounded bg-white">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="border-b border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] uppercase text-[11px]">
                                <th className="p-2 font-semibold">Field</th>
                                <th className="p-2 font-semibold">Extracted Value</th>
                                <th className="p-2 font-semibold">Source Passage</th>
                              </tr>
                            </thead>
                            <tbody>
                              {currentExtraction.fields.map((f, idx) => {
                                const isCase3PriorMissing = isCase3Active && f.field === "Prior Agreement" && !f.value
                                const missingLabel =
                                  f.field === "Prior Agreement" && selectedCaseId === "case-1"
                                    ? "Not stated in this document. No prior agreement was found in the CPC Resolution, and none is required for this clean transfer."
                                    : f.field === "Prior Agreement" && selectedCaseId === "case-2"
                                    ? "Not stated in this document. No prior agreement was in the Alt-1 filing, and none is needed, the filing itself blocks a transfer."
                                    : isCase3PriorMissing
                                    ? "NOT FOUND IN THIS DOCUMENT. Next step: obtain the 1988 ZLDA before any figure can be released."
                                    : "Not stated in this document"
                                return (
                                  <tr
                                    key={idx}
                                    className={`border-b border-gray-100 last:border-0 ${
                                      isCase3PriorMissing ? "bg-amber-50/90" : ""
                                    }`}
                                  >
                                    <td className="p-2 font-medium text-gray-700 align-top whitespace-nowrap">
                                      <span className="inline-flex items-center gap-1">
                                        {isCase3PriorMissing && (
                                          <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0" strokeWidth={2} />
                                        )}
                                        {f.field}
                                      </span>
                                    </td>
                                    <td
                                      className={`p-2 align-top font-mono whitespace-pre-line ${
                                        f.value
                                          ? "text-gray-900"
                                          : isCase3PriorMissing
                                          ? "text-amber-900 font-bold font-sans"
                                          : "text-red-600 font-semibold font-sans"
                                      }`}
                                    >
                                      {f.value ?? missingLabel}
                                    </td>
                                    <td className="p-2 align-top text-gray-700">
                                      {f.passage ? (
                                        <mark
                                          className={`px-1 rounded ${
                                            isCase3PriorMissing
                                              ? "bg-amber-100 text-amber-950"
                                              : "bg-emerald-100 text-emerald-900"
                                          }`}
                                        >
                                          {f.passage}
                                        </mark>
                                      ) : (
                                        <span className="text-gray-500 italic">No passage in this document for this field</span>
                                      )}
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Two-Column Label/Value Table for BBL & Zoning Lot */}
                <div className="p-3.5 bg-[#ECFDF5] rounded-lg border border-[#A7F3D0] space-y-2.5">
                  <table className="w-full text-left border-collapse text-xs">
                    <tbody>
                      <tr className="border-b border-[#A7F3D0]">
                        <th className="py-1.5 pr-4 font-semibold uppercase tracking-wider text-[11px] text-[#065F46] w-32 align-top">
                          SUBJECT BBL
                        </th>
                        <td className="py-1.5 font-mono font-semibold text-gray-900 align-top whitespace-nowrap">
                          {activeCase.bbl}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-1.5 pr-4 font-semibold uppercase tracking-wider text-[11px] text-[#065F46] w-32 align-top">
                          ZONING LOT
                        </th>
                        <td className="py-1.5 font-mono text-gray-800 align-top">
                          {activeCase.zoningLot}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="text-xs text-gray-700 pt-2 border-t border-gray-200 leading-relaxed">
                    {selectedCaseId === "case-1"
                      ? "Tax BBL 1-01280-0014 verified against Zoning Lot 14 (Tax Lots 14, 15, 16) in CPC Resolution."
                      : selectedCaseId === "case-2"
                      ? "DOB Alt-1 #12398402 covers Tax Lot 1 only; no zoning lot merger or TDR filing exists."
                      : "BBL 1-00376-0011/0013 awaits 1988 ZLDA Liber 1988-P-0442 review before zoning-lot boundaries can be confirmed."}
                  </p>
                </div>

                {/* Source Citation & Passage */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Source Citation</span>
                    <span className="text-[11px] font-mono text-gray-600">
                      {isCase3Active && !isCase3Revealed
                        ? "Adopted Nov 2025"
                        : isCase3Active
                        ? "Recorded Dec 1988"
                        : activeCase.evidenceDate}
                    </span>
                  </div>
                  <p className="font-semibold text-gray-900 text-xs leading-snug">
                    {isCase3Active && !isCase3Revealed
                      ? "Adopted Zoning Text Amendment (West Chelsea / C6-4M Historic District Boundary)"
                      : isCase3Active
                      ? "1988 ZLDA, Liber 1988-P-0442 (Fictional agreement - demo only)"
                      : activeCase.evidenceDoc}
                  </p>

                  <div className={`p-3.5 rounded-lg text-xs leading-relaxed ${
                    isCase3Active && !isCase3Revealed
                      ? "bg-amber-50 border border-amber-300 text-amber-950"
                      : "bg-[#ECFDF5] border border-[#A7F3D0] text-gray-900"
                  }`}>
                    <div className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${
                      isCase3Active && !isCase3Revealed ? "text-amber-900" : "text-[#065F46]"
                    }`}>
                      Verified Passage
                    </div>
                    <p>
                      &ldquo;
                      {isCase3Active && !isCase3Revealed
                        ? "Prior agreement search not yet run. A 1988 Zoning Lot Development Agreement, Liber 1988-P-0442, is referenced in the title chain and must be reviewed before any value can be released."
                        : activeCase.evidencePassage}
                      &rdquo;
                    </p>
                  </div>

                  {isCase3Active && isCase3Revealed && (
                    <div className="p-2.5 bg-amber-50 border border-amber-300 rounded text-xs text-amber-900">
                      <span className="font-semibold block uppercase text-[10px]">Fictional agreement - demo only</span>
                      Do not attach a fictional restriction to an identifiable real property as if it were factual.
                    </div>
                  )}
                </div>

                {/* Search Scope & Checklist */}
                <div className="p-3.5 bg-[#ECFDF5] rounded-lg border border-[#A7F3D0] space-y-2">
                  <span className="text-[11px] font-semibold text-[#065F46] uppercase tracking-wider block">
                    Search Scope &amp; Records Checklist
                  </span>
                  <p className="text-xs text-gray-600">
                    Scope: {activeCase.searchScope}
                  </p>
                  <ul className="space-y-1">
                    {(isCase3Active && !isCase3Revealed
                      ? [
                          "Prior agreement search: not yet run",
                          "ACRIS pre-1990 microfilm index: Pending",
                          "Title Insurance Exceptions Schedule B: Pending",
                        ]
                      : isCase3Active && isCase3Revealed
                      ? [
                          "PRIOR RESTRICTION DISCOVERED: 1988 ZLDA, Liber 1988-P-0442",
                          "Unresolved zoning-lot boundary and cross-lot light & air easements",
                        ]
                      : activeCase.missingRecordsChecklist
                    ).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-800">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 mt-0.5 shrink-0" strokeWidth={1.75} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-gray-500 pt-1.5 border-t border-gray-200">
                    &ldquo;No agreement found does not mean none exists.&rdquo;
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* PANEL 2: RELATIONSHIPS & LOTS */}
            <Card className="flex-1 bg-[#F8FFFC] border-[#A7F3D0] flex flex-col shadow-none overflow-hidden">
              <CardHeader className="pb-3 pt-4 px-5 bg-[#ECFDF5] border-b border-[#A7F3D0]">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-bold text-[#065F46] uppercase tracking-tight whitespace-nowrap flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
                    RELATIONSHIPS &amp; LOTS
                  </CardTitle>
                  <Badge variant="outline" className="border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46] text-[10px] font-semibold">
                    Panel 2
                  </Badge>
                </div>
                <CardDescription className="text-xs text-[#065F46]/80">
                  Boundary graph, covenants, and counterparty continuity
                </CardDescription>
              </CardHeader>

              <CardContent className="p-5 space-y-4 flex-1 flex flex-col text-xs">
                {selectedCaseId === "case-2" ? (
                  <>
                    <div className="p-5 rounded-lg bg-red-50 border border-red-200 flex-1 flex flex-col justify-center space-y-2">
                      <div className="flex items-center gap-2 text-red-700 font-bold text-xs uppercase tracking-wider">
                        <XCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                        NO ASSEMBLAGE PATH / ALTERATION DOES NOT CREATE TDR
                      </div>
                      <p className="text-xs text-gray-800 leading-relaxed">
                        {activeCase.relationshipsSummary}
                      </p>
                    </div>

                    <div className="p-4 bg-red-50/60 border border-red-200 rounded-lg space-y-1.5">
                      <span className="text-[11px] font-semibold text-red-700 uppercase tracking-wider block">
                        LEGAL &amp; REGULATORY FINDING
                      </span>
                      <p className="text-xs text-gray-800 leading-relaxed">
                        {activeCase.relationshipsDetail}
                      </p>
                    </div>

                    <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-lg text-xs text-gray-800 space-y-1 mt-auto">
                      <span className="font-semibold text-emerald-800 uppercase tracking-wider block text-[11px]">DESK ADVANTAGE</span>
                      <p className="leading-relaxed">
                        The raw zoning data is public. Cushman&apos;s defensible moat is verified counterparty history, precedent review files, and institutional advisory judgement.
                      </p>
                    </div>
                  </>
                ) : isCase3Active && !isCase3Revealed ? (
                  <>
                    <div className="p-5 rounded-lg bg-amber-50 border border-amber-300 flex-1 flex flex-col justify-center space-y-2">
                      <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
                        <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" strokeWidth={1.75} />
                        PENDING RELATIONSHIPS
                      </div>
                      <p className="text-xs text-amber-900 leading-relaxed">
                        Relationship evidence is incomplete. No assemblage path can be confirmed yet.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-slate-50 border border-gray-200 space-y-1.5">
                      <span className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider block">
                        NO COVENANT / COUNTERPARTY FINDING YET
                      </span>
                      <p className="text-xs text-gray-700 leading-relaxed">
                        Pre-1990 zoning lot consolidation and ACRIS prior agreement search not yet completed.
                      </p>
                    </div>

                    <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-lg text-xs text-gray-800 space-y-1 mt-auto">
                      <span className="font-semibold text-emerald-800 uppercase tracking-wider block text-[11px]">DESK ADVANTAGE (CASE 3)</span>
                      <p className="leading-relaxed">
                        Pre-1990 ACRIS microfilm and ZLDA precedent tracking prevents premature advisory outreach on encumbered lots.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="p-3.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0]">
                      <span className="text-[11px] font-semibold text-[#065F46] uppercase tracking-wider block mb-1">Lot Boundary Analysis</span>
                      <p className="text-gray-900 text-xs leading-relaxed">
                        {isCase3Active && isCase3Revealed
                          ? "Prior transfer and restrictive covenant overlap (1988 ZLDA, Liber 1988-P-0442) prevents clean conveyance."
                          : activeCase.relationshipsSummary}
                      </p>
                    </div>

                    <div className="space-y-2.5 flex-1 flex flex-col">
                      <span className="text-[11px] font-semibold text-[#065F46] uppercase tracking-wider block">Contiguous Assemblage Chain</span>
                      <div className="space-y-2.5 flex-1 flex flex-col">
                        {activeCase.adjacentLots.map((lot, idx) => (
                          <div key={idx} className="flex-1 p-3.5 rounded-lg bg-[#F0FDF4] border border-[#A7F3D0] flex flex-col justify-between gap-2">
                            <div className="flex items-center justify-between gap-3">
                              <span className="font-mono font-semibold text-gray-900 text-xs">{lot.lot}</span>
                              <Badge
                                variant="outline"
                                className="min-w-[210px] justify-center text-center px-2.5 py-0.5 text-[10px] font-semibold border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] uppercase shrink-0 whitespace-nowrap"
                              >
                                {lot.status}
                              </Badge>
                            </div>
                            <div className="text-xs text-gray-700">
                              Covenant: <span className="text-gray-900 font-medium">{lot.covenant}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-3.5 bg-[#ECFDF5] rounded-lg border border-[#A7F3D0] space-y-1">
                      <span className="text-[11px] font-semibold text-[#065F46] uppercase tracking-wider block">Legal &amp; Regulatory Finding</span>
                      <p className="text-xs text-gray-800 leading-relaxed">
                        {isCase3Active && isCase3Revealed
                          ? "Unresolved boundary encumbrance under 1988 ZLDA, Liber 1988-P-0442. Excess floor area cannot be severed without all parties to the original ZLDA executing a cancellation agreement."
                          : activeCase.relationshipsDetail}
                      </p>
                    </div>

                    <div className="p-3.5 bg-emerald-50/50 border border-emerald-200 rounded-lg text-xs text-gray-800 space-y-1 mt-auto">
                      <span className="font-semibold text-emerald-800 uppercase tracking-wider block text-[11px]">DESK ADVANTAGE</span>
                      <p className="leading-relaxed">
                        {isCase3Active
                          ? "Pre-1990 ACRIS microfilm and ZLDA precedent tracking prevents premature advisory outreach on encumbered lots."
                          : "The raw zoning data is public. Cushman's defensible moat is verified counterparty history, precedent review files, and institutional advisory judgement."}
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* ================= RIGHT COLUMN: FAR CALCULATOR + PANEL 3 (SPECIALIST REVIEW) ================= */}
          <div className="flex flex-col gap-5 min-w-0">
            {/* FAR CALCULATOR (OR CODED STARTING CALCULATION) */}
            <Card className="bg-[#F8FFFC] border-[#A7F3D0] flex flex-col shadow-none overflow-hidden min-w-0">
              <CardHeader className="pb-3 pt-4 px-5 bg-[#ECFDF5] border-b border-[#A7F3D0]">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-sm font-bold text-[#065F46] uppercase tracking-tight flex items-center gap-2">
                    <Calculator className="h-4 w-4 text-[#059669] shrink-0" strokeWidth={1.75} />
                    {selectedCaseId === "case-1" ? "FAR CALCULATOR (STARTING CALCULATION)" : "CODED STARTING CALCULATION"}
                  </CardTitle>
                  <Badge variant="outline" className="border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46] text-[10px] font-semibold shrink-0">
                    Coded Math
                  </Badge>
                </div>
              </CardHeader>

              <CardContent
                className="p-5 space-y-3 text-xs"
                onKeyDown={(e) => {
                  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
                    e.stopPropagation()
                  }
                }}
              >
                {selectedCaseId === "case-1" ? (
                  <div className="space-y-3.5">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 items-end">
                      <div>
                        <label htmlFor="far-lot-area" className="text-xs text-gray-700 block mb-1 font-semibold">
                          Lot Area
                        </label>
                        <input
                          id="far-lot-area"
                          type="text"
                          inputMode="numeric"
                          value={formatNumInput(calcLotArea)}
                          onChange={(e) => setCalcLotArea(Math.max(0, parseNumInput(e.target.value)))}
                          className="w-full bg-[#ECFDF5] border border-[#A7F3D0] rounded-md px-2.5 py-1.5 text-gray-900 font-mono text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label htmlFor="far-input" className="text-xs text-gray-700 block mb-1 font-semibold">
                          FAR
                        </label>
                        <input
                          id="far-input"
                          type="text"
                          inputMode="decimal"
                          value={calcFar.toFixed(1)}
                          onChange={(e) => {
                            const n = parseFloat(e.target.value)
                            if (Number.isFinite(n)) setCalcFar(Math.max(0, Math.min(24, n)))
                          }}
                          className="w-full bg-[#ECFDF5] border border-[#A7F3D0] rounded-md px-2.5 py-1.5 text-gray-900 font-mono text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label htmlFor="far-built" className="text-xs text-gray-700 block mb-1 font-semibold">
                          Built Sq Ft
                        </label>
                        <input
                          id="far-built"
                          type="text"
                          inputMode="numeric"
                          value={formatNumInput(calcBuilt)}
                          onChange={(e) => setCalcBuilt(Math.max(0, parseNumInput(e.target.value)))}
                          className="w-full bg-[#ECFDF5] border border-[#A7F3D0] rounded-md px-2.5 py-1.5 text-gray-900 font-mono text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={handleResetFarCalc}
                          title="Restore Case 1 zoning max 12.0 ($45.0M / 48,000 sq ft)"
                          className="w-full h-[34px] border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5] text-[11px] font-semibold cursor-pointer px-2"
                        >
                          Reset 12.0
                        </Button>
                      </div>
                    </div>

                    {/* Slider with thumb-aligned Current label */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[#065F46]">
                        <span>What-if FAR (0-24.0), zoning max is 12.0</span>
                        <span className="font-mono">Current: {calcFar.toFixed(1)}</span>
                      </div>
                      <input
                        aria-label="FAR Slider"
                        type="range"
                        min={0}
                        max={24}
                        step={0.5}
                        value={calcFar}
                        onChange={(e) => setCalcFar(Number(e.target.value))}
                        className="w-full accent-emerald-600 cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] text-gray-500 font-mono">
                        <span>FAR 0.0</span>
                        <span>Zoning Max: 12.0</span>
                        <span>What-if: 24.0</span>
                      </div>
                    </div>

                    {/* Two separate lines + Live Decision Formula */}
                    <div className="font-mono text-gray-900 text-sm bg-[#ECFDF5] p-3 rounded-md border border-[#A7F3D0] space-y-1">
                      <div>
                        {calcLotArea.toLocaleString()} × {calcFar.toFixed(1)} = {allowedSqFt.toLocaleString()} allowed
                      </div>
                      <div className="font-bold text-gray-900">
                        {allowedSqFt.toLocaleString()} − {calcBuilt.toLocaleString()} built = {transferableSqFt.toLocaleString()} sq ft transferable
                      </div>
                      <div className="pt-1 border-t border-[#A7F3D0] text-xs text-[#065F46] font-semibold">
                        {transferableSqFt.toLocaleString()} sq ft × $938 per BSF = ${((transferableSqFt * 937.5) / 1000000).toFixed(1)}M
                        {calcFar > 12.0 ? " (What-if, above zoning max 12.0, not a decision — decision capped at $45.0M)" : " (Implied $938 per BSF)"}
                      </div>
                    </div>

                    {calcFar === 0 && (
                      <div className="p-3 rounded-md bg-amber-50 border border-amber-300 text-xs text-amber-900 leading-snug">
                        At FAR 0.0, maximum allowed zoning floor area is 0 sq ft — no transferable development rights exist under zero FAR (existing built area exceeds 0 allowed).
                      </div>
                    )}
                  </div>
                ) : selectedCaseId === "case-2" ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-3 opacity-60">
                      <div>
                        <span className="text-xs text-gray-500 block mb-1 font-semibold">Lot Area</span>
                        <input disabled value="—" aria-label="Lot Area disabled" className="w-full bg-gray-100 border border-gray-200 rounded-md px-3 py-1.5 text-gray-500 font-mono text-sm" />
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 block mb-1 font-semibold">FAR</span>
                        <input disabled value="—" aria-label="FAR disabled" className="w-full bg-gray-100 border border-gray-200 rounded-md px-3 py-1.5 text-gray-500 font-mono text-sm" />
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 block mb-1 font-semibold">Built Sq Ft</span>
                        <input disabled value="—" aria-label="Built Sq Ft disabled" className="w-full bg-gray-100 border border-gray-200 rounded-md px-3 py-1.5 text-gray-500 font-mono text-sm" />
                      </div>
                    </div>
                    <div className="p-3.5 rounded-md bg-red-50 border border-red-200 text-xs font-semibold text-red-800">
                      No calculation possible. Lot area and Max FAR are not stated in the Alt-1 filing. Alteration does not create TDR.
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-3 opacity-60">
                      <div>
                        <span className="text-xs text-gray-500 block mb-1 font-semibold">Lot Area</span>
                        <input disabled value="—" aria-label="Lot Area disabled" className="w-full bg-gray-100 border border-gray-200 rounded-md px-3 py-1.5 text-gray-500 font-mono text-sm" />
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 block mb-1 font-semibold">FAR</span>
                        <input disabled value="—" aria-label="FAR disabled" className="w-full bg-gray-100 border border-gray-200 rounded-md px-3 py-1.5 text-gray-500 font-mono text-sm" />
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 block mb-1 font-semibold">Built Sq Ft</span>
                        <input disabled value="—" aria-label="Built Sq Ft disabled" className="w-full bg-gray-100 border border-gray-200 rounded-md px-3 py-1.5 text-gray-500 font-mono text-sm" />
                      </div>
                    </div>
                    <div className="p-3.5 rounded-md bg-amber-50 border border-amber-300 text-xs font-semibold text-amber-900">
                      {isCase3Revealed
                        ? "1988 ZLDA Liber 1988-P-0442 has been reviewed — prior dedication confirmed; value remains Withheld (no calculation possible without lot area and unencumbered FAR)."
                        : "No calculation possible. Lot area and Max FAR are not stated in the text amendment, and the 1988 ZLDA Liber 1988-P-0442 has not been reviewed. Obtain the prior agreement first."}
                    </div>
                  </div>
                )}

                <p className="text-xs text-gray-600 leading-relaxed">
                  *{activeCase.calcNote}
                </p>
              </CardContent>
            </Card>

            {/* PANEL 3: SPECIALIST REVIEW */}
            <Card className="flex-1 bg-[#F8FFFC] border-[#A7F3D0] flex flex-col shadow-none overflow-hidden">
              <CardHeader className="pb-3 pt-4 px-5 bg-[#ECFDF5] border-b border-[#A7F3D0]">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-bold text-[#065F46] uppercase tracking-tight whitespace-nowrap flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
                    SPECIALIST REVIEW
                  </CardTitle>
                  <Badge variant="outline" className="border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46] text-[10px] font-semibold">
                    Panel 3
                  </Badge>
                </div>
                <CardDescription className="text-xs text-[#065F46]/80">
                  Provisional gate ➔ Specialist review ➔ Versioned packet
                </CardDescription>
              </CardHeader>

              <CardContent className="p-5 space-y-4 flex-1 flex flex-col text-xs">
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider block">Decision State</span>

                  {greenBlockedByMissingField ? (
                    <div className="p-4 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-sm uppercase">
                        <AlertTriangle className="h-5 w-5 text-amber-600" strokeWidth={1.75} />
                        Blocked: Missing Material Field
                      </div>
                      <p className="text-xs leading-relaxed">
                        Green is not allowed when a material extraction field is missing.
                      </p>
                    </div>
                  ) : (
                    <>
                      {currentStatus === "green" && (
                        <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 space-y-1.5">
                          <div className="flex items-center gap-2 font-bold text-sm uppercase text-emerald-800">
                            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" strokeWidth={1.75} />
                            GREEN: PURSUE PRELIMINARY DISCUSSIONS
                          </div>
                          <p className="text-xs leading-relaxed text-emerald-900">
                            {activeCase.decisionNote}
                          </p>
                        </div>
                      )}

                      {currentStatus === "red" && (
                        <div className="p-5 rounded-lg bg-red-50 border-2 border-red-500 text-red-900 space-y-2">
                          <div className="flex items-center gap-2.5 font-extrabold text-base uppercase tracking-tight text-red-700 whitespace-nowrap">
                            <XCircle className="h-6 w-6 text-red-600 shrink-0" strokeWidth={2} />
                            RED: STOP THIS ROUTE
                          </div>
                          <p className="text-xs leading-relaxed text-red-900">
                            {activeCase.decisionNote}
                          </p>
                        </div>
                      )}

                      {currentStatus === "amber" && (
                        <div className="p-4 rounded-lg bg-amber-50 border border-amber-400 text-amber-900 space-y-1.5">
                          <div className="flex items-center gap-2 font-bold text-sm uppercase text-amber-900">
                            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" strokeWidth={1.75} />
                            AMBER: ROUTE TO SPECIALIST
                          </div>
                          <p className="text-xs leading-relaxed">
                            Withheld - pending evidence. {activeCase.decisionNote}
                          </p>
                        </div>
                      )}

                      {currentStatus === "provisional-green" && (
                        <div className="p-4 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 space-y-1.5">
                          <div className="flex items-center gap-2 font-bold text-sm uppercase text-amber-900">
                            <HelpCircle className="h-5 w-5 text-amber-600 shrink-0" strokeWidth={1.75} />
                            AMBER: ROUTE TO SPECIALIST
                          </div>
                          <p className="text-xs leading-relaxed">
                            Withheld - pending evidence. Automated extraction preliminary stage; no dollar unlock is released until specialist review is complete.
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {isCase3Active && (
                  <div className="p-4 bg-amber-50/70 border border-amber-300 rounded-lg space-y-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-900 block">
                      Prior Agreement Review State
                    </span>
                    <p className="text-xs font-semibold text-amber-950">
                      {isCase3Revealed
                        ? "REVEALED — Prior agreement reviewed, 1988 ZLDA Liber 1988-P-0442. No dollar figure released."
                        : "WITHHELD — No figure released. Prior agreement not yet reviewed."}
                    </p>
                    <Button
                      onClick={() => setIsCase3Revealed(!isCase3Revealed)}
                      title={isCase3Revealed ? "Return Case 3 to its unreviewed state (no figure released)" : undefined}
                      className={`w-full font-semibold text-xs uppercase tracking-wider py-2 cursor-pointer ${
                        isCase3Revealed
                          ? "bg-white hover:bg-slate-50 text-amber-900 border border-amber-400"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white"
                      }`}
                    >
                      {isCase3Revealed ? "Reset to unreviewed state" : "Reveal prior agreement"}
                    </Button>
                    {isCase3Revealed && (
                      <p className="text-[11px] text-amber-900 leading-snug">
                        1988 ZLDA Liber 1988-P-0442 reviewed — encumbrance confirmed; value remains Withheld.
                      </p>
                    )}
                  </div>
                )}

                {/* AI vs Specialist Audit Trail (Single Reviewed by line) */}
                <div className="p-4 bg-[#ECFDF5] rounded-lg border border-[#A7F3D0] space-y-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#065F46] uppercase tracking-wider">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.75} /> AI vs. Specialist Audit Trail
                  </div>
                  <p className="text-xs text-gray-700 border-b border-[#A7F3D0] pb-2">
                    AI suggests, specialist decides. No Green is released without specialist review.
                  </p>
                  <ol className="space-y-2 text-xs leading-relaxed">
                    {!isExtractionComplete && !(isCase3Active && isCase3Revealed) ? (
                      <li className="text-gray-800">
                        <span className="font-mono text-gray-500 mr-1.5">
                          [{selectedCaseId === "case-1" ? "10:14:02" : selectedCaseId === "case-2" ? "10:22:05" : "10:31:10"}]
                        </span>
                        AI extracted / AI suggested: {activeCase.aiSuggestion} — <span className="font-semibold text-[#065F46]">specialist decision required (click Run Live Extraction to verify).</span>
                      </li>
                    ) : (
                      <>
                        {selectedCaseId === "case-1" && (
                          <>
                            <li className="text-gray-800">
                              <span className="font-mono text-gray-500 mr-1.5">[10:14:02]</span>
                              AI suggested: {activeCase.aiSuggestion}
                            </li>
                            <li className="text-gray-800">
                              <span className="font-mono text-gray-500 mr-1.5">[10:14:35]</span>
                              Specialist checked: {activeCase.specialistCheck}
                            </li>
                            <li className="text-gray-900 font-semibold">
                              <span className="font-mono text-gray-500 mr-1.5">[10:14:58]</span>
                              Specialist decided: {activeCase.specialistDecision}
                            </li>
                            <li className="text-emerald-800 font-semibold pt-2 border-t border-gray-200">
                              <span className="font-mono text-gray-500 mr-1.5">[10:15:14]</span>
                              {activeCase.reviewer}
                            </li>
                          </>
                        )}
                        {selectedCaseId === "case-2" && (
                          <>
                            <li className="text-gray-800">
                              <span className="font-mono text-gray-500 mr-1.5">[10:22:05]</span>
                              AI suggested: {activeCase.aiSuggestion}
                            </li>
                            <li className="text-gray-800">
                              <span className="font-mono text-gray-500 mr-1.5">[10:22:41]</span>
                              Specialist checked: {activeCase.specialistCheck}
                            </li>
                            <li className="text-red-700 font-semibold">
                              <span className="font-mono text-gray-500 mr-1.5">[10:23:09]</span>
                              Specialist decided: {activeCase.specialistDecision}
                            </li>
                            <li className="text-emerald-800 font-semibold pt-2 border-t border-gray-200">
                              <span className="font-mono text-gray-500 mr-1.5">[10:23:22]</span>
                              {activeCase.reviewer}
                            </li>
                          </>
                        )}
                        {selectedCaseId === "case-3" && (
                          <>
                            <li className="text-gray-800">
                              <span className="font-mono text-gray-500 mr-1.5">[10:31:10]</span>
                              AI suggested: {activeCase.aiSuggestion}
                            </li>
                            <li className="text-amber-900 font-semibold">
                              <span className="font-mono text-gray-500 mr-1.5">[10:31:44]</span>
                              Specialist checked: {activeCase.specialistCheck}
                            </li>
                            <li className="text-amber-900 font-bold">
                              <span className="font-mono text-gray-500 mr-1.5">[10:32:12]</span>
                              Specialist decided: {isCase3Revealed ? "Amber, 1988 ZLDA Liber 1988-P-0442 reviewed — no dollar figure released" : activeCase.specialistDecision}
                            </li>
                            <li className="text-emerald-800 font-semibold pt-2 border-t border-gray-200">
                              <span className="font-mono text-gray-500 mr-1.5">[10:32:30]</span>
                              {activeCase.reviewer}
                            </li>
                          </>
                        )}
                      </>
                    )}
                  </ol>
                </div>

                {/* Tight 2-Item Next Required Actions Checklist */}
                <div className="p-4 bg-[#ECFDF5] rounded-lg border border-[#A7F3D0] space-y-2 mt-auto">
                  <span className="text-[11px] font-semibold text-[#065F46] uppercase tracking-wider block">
                    NEXT REQUIRED ACTIONS CHECKLIST
                  </span>
                  <ul className="space-y-1.5">
                    {(isCase3Active && !isCase3Revealed
                      ? [
                          { text: "Run prior agreement search in ACRIS pre-1990 archive", done: false },
                          { text: "Order commercial title search and survey inspection", done: false },
                        ]
                      : activeCase.nextActions
                    ).map((action, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-800">
                        <input
                          type="checkbox"
                          checked={action.done}
                          readOnly
                          className="mt-0.5 rounded border-gray-300 text-emerald-600 pointer-events-none"
                        />
                        <span className={action.done ? "line-through text-gray-400" : "font-medium"}>
                          {action.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ================= PANEL 4: FULL-WIDTH 3D MASSING & COMPS ================= */}
        <Card className="bg-[#F8FFFC] border-[#A7F3D0] shadow-none print:hidden overflow-hidden">
          <CardHeader className="pb-3 pt-4 px-5 bg-[#ECFDF5] border-b border-[#A7F3D0]">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold text-[#065F46] uppercase tracking-tight whitespace-nowrap flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
                3D MASSING &amp; COMPS
              </CardTitle>
              <Badge variant="outline" className="border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46] text-[10px] font-semibold">
                Panel 4
              </Badge>
            </div>
            <CardDescription className="text-xs text-[#065F46]/80">
              Conditional illustration &amp; cross-case valuation comparison
            </CardDescription>
          </CardHeader>

          <CardContent className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left: Massing Diagram + Callout */}
            <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 p-5 flex flex-col items-center justify-between gap-4">
              <span className="text-xs font-medium text-gray-600 self-start">
                Conditional illustration - not an approved design
              </span>

              {currentStatus === "red" ? (
                /* Case 2: Flat grey bar for $0 case, clearly labeled */
                <div className="flex flex-col items-center gap-3 py-4 w-full">
                  <div className="w-52 h-14 rounded bg-gray-300 border border-gray-400 flex items-center justify-center px-3 text-center">
                    <span className="text-xs font-semibold text-gray-800">No transferable floor area</span>
                  </div>
                  <span className="text-xs text-gray-700 font-medium text-center">
                    Existing Base: Not stated in Alt-1 filing • +FAR Bonus: 0 sq ft • Total: Not stated
                  </span>
                  <span className="text-xs text-red-700 font-semibold">Alteration does not create TDR</span>
                </div>
              ) : currentStatus === "green" ? (
                <div className="flex items-end justify-center gap-10 py-2">
                  <div className="flex flex-col items-center gap-2">
                    <svg width="96" height="104" viewBox="0 0 96 104" aria-label="Existing Base Massing">
                      <polygon points="48,14 86,32 48,50 10,32" fill="#9CA3AF" stroke="#6B7280" strokeWidth="1.2" />
                      <polygon points="10,32 48,50 48,96 10,78" fill="#6B7280" stroke="#4B5563" strokeWidth="1.2" />
                      <polygon points="48,50 86,32 86,78 48,96" fill="#4B5563" stroke="#374151" strokeWidth="1.2" />
                    </svg>
                    <span className="text-xs font-semibold text-gray-700">Existing Base ({calcBuilt.toLocaleString()} sq ft)</span>
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <svg width="96" height="136" viewBox="0 0 96 136" aria-label="FAR Bonus Massing">
                      <polygon points="48,10 86,28 48,46 10,28" fill="#34D399" stroke="#059669" strokeWidth="1.2" />
                      <polygon points="10,28 48,46 48,84 10,66" fill="#10B981" stroke="#059669" strokeWidth="1.2" />
                      <polygon points="48,46 86,28 86,66 48,84" fill="#059669" stroke="#047857" strokeWidth="1.2" />
                      <polygon points="10,66 48,84 48,126 10,108" fill="#6B7280" stroke="#4B5563" strokeWidth="1.2" />
                      <polygon points="48,84 86,66 86,108 48,126" fill="#4B5563" stroke="#374151" strokeWidth="1.2" />
                    </svg>
                    <span className="text-xs font-bold text-emerald-700 uppercase">+FAR BONUS (+{transferableSqFt.toLocaleString()} sq ft)</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 py-4 w-full">
                  <svg width="96" height="118" viewBox="0 0 96 118" aria-label="Withheld Massing">
                    <polygon points="48,10 86,28 48,46 10,28" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 3" />
                    <polygon points="10,28 48,46 48,108 10,90" fill="#FDE68A" fillOpacity="0.45" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 3" />
                    <polygon points="48,46 86,28 86,90 48,108" fill="#FCD34D" fillOpacity="0.35" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 3" />
                  </svg>
                  <span className="text-xs font-bold text-amber-800 uppercase">Withheld, no value</span>
                  <span className="text-xs text-gray-700 font-medium text-center">
                    Existing Base: Not stated in text amendment • +FAR Bonus: Withheld • Total: Withheld • $ Withheld
                  </span>
                </div>
              )}

              {/* Callout Box */}
              {currentStatus === "green" && (
                <div className="w-full p-3 rounded-md bg-emerald-50 border border-emerald-300 text-center space-y-0.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 block">
                    {calcBuilt.toLocaleString()} sq ft Built + {transferableSqFt.toLocaleString()} sq ft Bonus = {allowedSqFt.toLocaleString()} sq ft Allowed
                  </span>
                  <span className="text-2xl font-bold font-mono text-emerald-700">
                    ${((transferableSqFt * 937.5) / 1000000).toFixed(1)}M
                  </span>
                  <span className="text-[11px] font-mono text-[#065F46] block">
                    {transferableSqFt.toLocaleString()} sq ft × $938 per BSF = ${((transferableSqFt * 937.5) / 1000000).toFixed(1)}M
                    {calcFar > 12.0 ? " (What-if above Zoning Max 12.0 — official decision capped at $45.0M)" : " (Zoning Max FAR 12.0)"}
                  </span>
                </div>
              )}

              {currentStatus === "red" && (
                <div className="w-full p-3.5 rounded-md bg-red-50 border-2 border-red-500 text-center space-y-1">
                  <span className="text-lg font-bold font-mono text-red-700 block">
                    $0
                  </span>
                  <span className="text-xs font-medium text-red-800 block">
                    $0 because no adjacent lot and no documented TDR were found.
                  </span>
                </div>
              )}

              {currentStatus === "amber" && (
                <div className="w-full p-3.5 rounded-md bg-amber-50 border border-amber-400 text-center space-y-0.5">
                  <span className="text-xs font-bold text-amber-900 uppercase block">
                    WITHHELD — PENDING EVIDENCE
                  </span>
                  <span className="text-xs text-amber-800 block">
                    No dollar unlock is released until evidence is captured
                  </span>
                </div>
              )}

              {currentStatus === "provisional-green" && (
                <div className="w-full p-3.5 rounded-md bg-amber-50 border border-amber-300 text-center">
                  <span className="text-xs font-bold text-amber-900 uppercase block">
                    PROVISIONAL - NO DOLLAR UNLOCK RELEASED
                  </span>
                </div>
              )}
            </div>

            {/* Right: Valuation Comparison Chart */}
            <div className="p-5 bg-[#ECFDF5]/60 rounded-lg border border-[#A7F3D0] space-y-3 flex flex-col">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                  Valuation Comparison ($M)
                </span>
                <span className="text-xs text-gray-600 font-medium">
                  Case 1: <span className="font-mono font-semibold text-emerald-700">$45.0M</span>, Case 2: <span className="font-mono font-semibold text-red-600">$0</span>, Case 3: <span className="font-mono font-semibold text-amber-700">Withheld, no value</span>
                </span>
              </div>

              <div className="h-60 w-full flex-1">
                <ResponsiveContainer width="100%" height="100%" minWidth={240} minHeight={200}>
                  <BarChart data={COMPARISON_CHART_DATA} margin={{ top: 24, right: 24, left: 4, bottom: 10 }}>
                    <defs>
                      <pattern id="withheldHatchLight" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                        <rect width="6" height="6" fill="#E5E7EB" />
                        <line x1="0" y1="0" x2="0" y2="6" stroke="#9CA3AF" strokeWidth="2" />
                      </pattern>
                    </defs>
                    <XAxis dataKey="name" tick={{ fill: '#374151', fontSize: 12 }} />
                    <YAxis width={44} tick={{ fill: '#6B7280', fontSize: 11 }} unit="M" domain={[0, 60]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB', color: '#111827', fontSize: '12px' }}
                      formatter={(_val: unknown, _name: unknown, item: { payload?: { label?: string } }) => [item?.payload?.label ?? "", "Valuation Unlock"]}
                    />
                    <Bar dataKey="visualValue" radius={[4, 4, 0, 0]} maxBarSize={72}>
                      {COMPARISON_CHART_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                      <LabelList dataKey="label" position="top" fill="#111827" fontSize={12} fontWeight={600} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ================= BACKUP STILLS SECTION (OFFLINE CLASSROOM BACKUP) ================= */}
        <div className="rounded-lg border border-[#A7F3D0] bg-[#F8FFFC] p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#A7F3D0] pb-3">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#065F46]">
                Cross-Case Backup Stills (Offline Classroom Fallback)
              </h2>
              <p className="text-xs text-gray-600 mt-0.5">
                Self-contained 4-panel comparison snapshots of all 3 cases if classroom Wi-Fi fails.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => window.print()}
              className="border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5] text-xs font-semibold gap-1.5 shrink-0 print:hidden cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
              Download stills (Print to PDF)
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {/* Still 1 */}
            <div
              onClick={() => handleCaseChange("case-1")}
              className="h-full rounded-lg border border-emerald-200 bg-emerald-50/40 p-4 flex flex-col justify-between gap-3 cursor-pointer hover:border-emerald-400 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-emerald-800 uppercase whitespace-nowrap">Case 1 - Green, $45.0M</span>
                <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 text-[10px]">
                  {selectedCaseId === "case-1" ? "ACTIVE STILL" : "Case 1 comparison still"}
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs flex-1">
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">1. Evidence</span>
                  <span className="text-gray-900 font-mono text-[11px]">BBL 1-01280-0014 • C5-3</span>
                </div>
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">2. Relationships</span>
                  <span className="text-gray-900 text-[11px]">Contiguous Lots 14–16 clear</span>
                </div>
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">3. Decision</span>
                  <span className="text-emerald-700 font-semibold text-[11px]">Pursue discussions</span>
                </div>
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">4. Visualization</span>
                  <span className="text-emerald-700 font-mono font-semibold text-[11px]">48,000 sq ft • $45.0M</span>
                </div>
              </div>
            </div>

            {/* Still 2 */}
            <div
              onClick={() => handleCaseChange("case-2")}
              className="h-full rounded-lg border border-red-200 bg-red-50/40 p-4 flex flex-col justify-between gap-3 cursor-pointer hover:border-red-400 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-red-700 uppercase whitespace-nowrap">Case 2 - Red, $0</span>
                <Badge className="bg-red-100 text-red-800 border-red-200 text-[10px]">STILL 2</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs flex-1">
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">1. Evidence</span>
                  <span className="text-gray-900 font-mono text-[11px]">BBL 4-00073-0001 • Alt-1</span>
                </div>
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">2. Relationships</span>
                  <span className="text-gray-900 text-[11px]">No TDR from alteration</span>
                </div>
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">3. Decision</span>
                  <span className="text-red-700 font-semibold text-[11px]">Stop this route</span>
                </div>
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">4. Visualization</span>
                  <span className="text-red-700 font-mono font-semibold text-[11px]">$0 • No documented TDR</span>
                </div>
              </div>
            </div>

            {/* Still 3 */}
            <div
              onClick={() => {
                setSelectedCaseId("case-3")
                setIsCase3Revealed(true)
              }}
              className="h-full rounded-lg border border-amber-300 bg-amber-50/40 p-4 flex flex-col justify-between gap-3 cursor-pointer hover:border-amber-500 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-amber-900 uppercase whitespace-nowrap">Case 3 - Amber, Withheld</span>
                <Badge className="bg-amber-100 text-amber-900 border-amber-300 text-[10px]">STILL 3</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs flex-1">
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">1. Evidence</span>
                  <span className="text-gray-900 font-mono text-[11px]">
                    {selectedCaseId === "case-3"
                      ? isCase3Revealed
                        ? "1988 ZLDA, Liber 1988-P-0442"
                        : "Prior agreement search not yet run. 1988 ZLDA Liber 1988-P-0442 referenced, must be reviewed."
                      : "Prior agreement search pending (see Case 3)"}
                  </span>
                </div>
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">2. Relationships</span>
                  <span className="text-gray-900 text-[11px]">
                    {selectedCaseId === "case-3" && isCase3Revealed ? "1988 ZLDA, Liber 1988-P-0442" : "Pending verification"}
                  </span>
                </div>
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">3. Decision</span>
                  <span className="text-amber-800 font-semibold text-[11px]">Route to specialist</span>
                </div>
                <div className="p-2.5 rounded bg-white border border-gray-200">
                  <span className="text-[10px] text-gray-500 font-semibold block uppercase">4. Visualization</span>
                  <span className="text-amber-800 font-semibold text-[11px]">Withheld - pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
