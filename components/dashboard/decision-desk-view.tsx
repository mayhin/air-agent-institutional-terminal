"use client"

import React, { useState, useMemo, useEffect, useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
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
  RotateCcw,
  Search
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
    sourceDocumentText: `NYC DCP / CPC Resolution N 170186(A) ZRM | Adopted Feb 2026 | Subject Parcel BBL: 1-01280-0014 | Lot Area: 15,000 sq ft | Base FAR: 12.0.
In C5-3 and C6-4.5 Districts within the East Midtown Subdistrict, the City Planning Commission may grant special permits allowing the transfer of qualifying landmark development rights up to a maximum FAR of 21.6 for qualifying commercial receiving sites meeting transit improvement criteria.`,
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
      { lot: "Tax Lot 15 (Adjacent)", status: "CONTIGUOUS COMMERCIAL", covenant: "No adverse ZLDA" },
      { lot: "Tax Lot 16 (Corner)", status: "TRANSIT EASEMENT PARCEL", covenant: "MTA Covenant compatible" }
    ],
    statusColor: "green",
    decisionNote: "Green means pursue preliminary discussions, not approved transfer.",
    reviewer: "Reviewed by: Specialist - Group 38",
    aiSuggestion: "Provisional Green (Confidence: not stated)",
    specialistCheck: "Verified CPC Resolution N 170186(A) ZRM passage, BBL 1-01280-0014 tax/zoning lot separation, and prior agreement search",
    specialistDecision: "Green - Pursue preliminary discussions",
    nextActions: [
      { text: "Initiate preliminary counterparty outreach to landmark holder", done: true },
      { text: "Commission receiving-site massing and daylight evaluation study", done: true },
    ],
    calcNote: "Starting calculation only - not proof of available, transferable, or buildable floor area."
  },
  "case-2": {
    id: "case-2",
    tag: "Case 2: No Unlock",
    title: "Seaport District - DOB Alteration Review",
    subtitle: "Pin flagged $22.5M, but record review confirms zero transferable rights",
    bbl: "1-00073-0001",
    zoningLot: "Zoning Lot 1 (Tax Lot 1)",
    zoning: "C4-6 / South Street Seaport Special District",
    lotArea: "11,000 sq ft",
    baseFar: "1.0 (Alteration)",
    sqFt: "11,000 sq ft",
    potentialUnlock: "$0",
    evidenceDoc: "DOB Alteration Type 1 Filing #12398402 (Pier 17 South Façade & Interior Renovations)",
    evidenceDate: "Filed Feb 2026",
    evidenceVersion: "v1.1 (DOB NOW Pending Examiner Review)",
    evidencePassage: "Proposed interior reconfiguration of second-story commercial footprint and building envelope repair to existing non-complying commercial structure. No enlargement or addition to zoning floor area is proposed or permitted under this alteration filing.",
    sourceDocumentText: `DOB Alt-1 Filing #12398402 | Filed Feb 2026 | Subject Parcel BBL: 1-00073-0001 | Zoning District: C4-6 | Lot Area: 11,000 sq ft | FAR: 1.0.
Proposed interior reconfiguration of second-story commercial footprint and building envelope repair to existing non-complying commercial structure. No enlargement or addition to zoning floor area is proposed or permitted under this alteration filing.`,
    searchScope: "DOB NOW, NYC CPC Land Use Application Portal, ACRIS",
    missingRecordsChecklist: [
      "No CPC Special Permit application filed under ZR 91-60",
      "DOB Alt-1 filing does not modify certificate of occupancy floor area",
      "No TDR instrument or generating transfer parcel identified"
    ],
    relationshipsSummary: "A DOB alteration filing does not itself create development rights.",
    relationshipsDetail: "The filing is an ordinary renovation permit; it does not rezone the parcel, nor does it generate TDR credits without an approved City Planning Commission Special Permit.",
    adjacentLots: [
      { lot: "Pier 17 (Subject)", status: "ALTERATION PERMIT ONLY", covenant: "No transferable FAR created" },
      { lot: "Fulton St Waterfront", status: "PUBLIC ACCESS EASEMENT", covenant: "Strict height moratorium" },
      { lot: "South St Slip", status: "MARITIME / OPEN SPACE", covenant: "Non-transferable parcel" }
    ],
    statusColor: "red",
    decisionNote: "Red means stop this route, not this property can never develop.",
    reviewer: "Reviewed by: Specialist - Group 38",
    aiSuggestion: "Provisional Flag - Alteration Filing Detected (Confidence: not stated)",
    specialistCheck: "Checked DOB Alt-1 Filing #12398402 text, BBL 1-00073-0001, and confirmed no CPC Special Permit or TDR instrument",
    specialistDecision: "Red - Stop this route",
    nextActions: [
      { text: "Notify client of non-viability and correct pin valuation from $22.5M to $0", done: true },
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
    baseFar: "10.0",
    sqFt: "122,000 sq ft",
    potentialUnlock: "WITHHELD - Pending Evidence",
    evidenceDoc: "Adopted Zoning Text Amendment vs. Fictional ZLDA Liber 1988-P-0442",
    evidenceDate: "Adopted Feb 2026 / Recorded Dec 1988",
    evidenceVersion: "ACRIS Reel 1422 Page 0881 (Fictional agreement - demo only)",
    evidencePassage: "Grantor covenants for itself and successors that all unutilized development rights and floor area allowances appurtenant to Lot 12 are irrevocably dedicated to the southern contiguous parcel in perpetuity, precluding subsequent severances without joint consent.",
    sourceDocumentText: `Adopted Zoning Text Amendment | Adopted Feb 2026 | Subject Parcel BBL: 1-00850-0012 | Zoning District: C6-4M | Lot Area: 12,200 sq ft | Base FAR: 10.0.
Adopted text amendment in C6-4M Historic District Boundary permits qualifying floor area transfers for eligible receiving sites subject to clean title and unencumbered zoning lot status.`,
    revealedDocumentText: `Zoning Lot Development Agreement (ZLDA) Liber 1988-P-0442 | Recorded Dec 1988 (Fictional agreement - demo only) | Subject Parcel BBL: 1-00850-0012 | Zoning District: C6-4M.
Grantor covenants for itself and successors that all unutilized development rights and floor area allowances appurtenant to Lot 12 are irrevocably dedicated to the southern contiguous parcel in perpetuity, precluding subsequent severances without joint consent.`,
    searchScope: "ACRIS Pre-1990 Microfilm Index, Title Insurance Exceptions Schedule B",
    missingRecordsChecklist: [
      "PRIOR RESTRICTION DISCOVERED: 1988 ZLDA, Liber 1988-P-0442",
      "Unresolved zoning-lot boundary and cross-lot light & air easements",
      "Chain of title shows 1988 conveyance was never extinguished or subordinated"
    ],
    relationshipsSummary: "Prior transfer and restrictive covenant overlap prevents clean conveyance.",
    relationshipsDetail: "Unresolved boundary encumbrance. The subject tax lot was consolidated into a larger zoning lot in 1988. Excess floor area cannot be severed without all parties to the original ZLDA executing a cancellation agreement.",
    adjacentLots: [
      { lot: "Tax Lot 12 (Subject)", status: "ENCUMBERED BY 1988 ZLDA", covenant: "1988 ZLDA, Liber 1988-P-0442" },
      { lot: "Tax Lot 11 (South)", status: "BENEFICIARY PARCEL", covenant: "Holds exclusive floor area rights" },
      { lot: "Tax Lot 13 (North)", status: "LANDMARK FRONTAGE", covenant: "Restricted light/air easement" }
    ],
    statusColor: "amber",
    decisionNote: "Amber means obtain specific additional evidence and route to specialist. Dollar unlock is withheld pending review.",
    reviewer: "Reviewed by: Specialist - Group 38",
    aiSuggestion: "Provisional Green, 82% confidence",
    specialistCheck: "Source passage, BBL 1-00850-0012 match, ACRIS pre-1990 microfilm prior agreement search",
    specialistDecision: "Amber, get specific additional evidence",
    nextActions: [
      { text: "Obtain certified copy of 1988 ZLDA Liber 1988-P-0442 from ACRIS archive", done: false },
      { text: "Route to Cushman legal specialist for formal encumbrance opinion", done: false }
    ],
    calcNote: "Starting calculation only - not proof of available, transferable, or buildable floor area."
  }
}

const COMPARISON_CHART_DATA = [
  { name: "Case 1", value: 45.0, visualValue: 45.0, status: "green", label: "$45M", fill: "#22C55E" },
  { name: "Case 2", value: 0.0, visualValue: 2.0, status: "red", label: "$0", fill: "#EF4444" },
  { name: "Case 3", value: 0.0, visualValue: 18.0, status: "amber", label: "Withheld", fill: "url(#withheldHatch)" },
]

/**
 * Deterministic client-side regex & keyword parser.
 * Runs synchronously over the exact document text displayed in the Evidence panel.
 */
function runDeterministicExtraction(
  docText: string,
  options: { isCase3Revealed: boolean; caseId: CaseId }
): ExtractionResult {
  const start = performance.now()
  const logs: string[] = []
  const fields: ExtractionField[] = []

  logs.push(`Reading document text... ${docText.length} characters`)

  const bblMatch = /\b([1-5])-(\d{5})-(\d{4})\b/.exec(docText)
  if (bblMatch) {
    const fullBbl = bblMatch[0]
    const pos = bblMatch.index
    logs.push(`Searching for BBL pattern... found ${fullBbl} at character ${pos}`)
    fields.push({
      field: "BBL",
      value: `${fullBbl} (Borough ${bblMatch[1]}, Block ${bblMatch[2]}, Lot ${bblMatch[3]})`,
      passage: fullBbl,
      startIndex: pos,
      endIndex: pos + fullBbl.length,
    })
  } else {
    logs.push(`Searching for BBL pattern... not stated in this document`)
    fields.push({ field: "BBL", value: null, passage: null, startIndex: -1, endIndex: -1 })
  }

  const zoningMatch = /\b(C[1-8]-[1-9][A-Z0-9.]*|R[1-9][0-9]?[A-Z]?|M[1-3]-[1-9][A-Z]?)\b/.exec(docText)
  if (zoningMatch) {
    logs.push(`Searching for zoning district... found ${zoningMatch[0]}`)
    fields.push({
      field: "Zoning District",
      value: zoningMatch[0],
      passage: zoningMatch[0],
      startIndex: zoningMatch.index,
      endIndex: zoningMatch.index + zoningMatch[0].length,
    })
  } else {
    logs.push(`Searching for zoning district... not stated in this document`)
    fields.push({ field: "Zoning District", value: null, passage: null, startIndex: -1, endIndex: -1 })
  }

  const lotAreaMatch = /(\d{1,3}(?:,\d{3})+)\s*sq\s*ft/i.exec(docText)
  const farMatch = /(?:Base\s+FAR|maximum\s+FAR\s+of|FAR)[:\s]+(\d+(?:\.\d+)?)/i.exec(docText)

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
    passage: lotAreaMatch ? lotAreaMatch[0] : null,
    startIndex: lotAreaMatch ? lotAreaMatch.index : -1,
    endIndex: lotAreaMatch ? lotAreaMatch.index + lotAreaMatch[0].length : -1,
  })

  fields.push({
    field: "FAR",
    value: farMatch ? farMatch[1] : null,
    passage: farMatch ? farMatch[0] : null,
    startIndex: farMatch ? farMatch.index : -1,
    endIndex: farMatch ? farMatch.index + farMatch[0].length : -1,
  })

  const docTypeMatch = /(CPC Resolution[^\n|]*|DOB Alt-1 Filing[^\n|]*|Zoning Lot Development Agreement \(ZLDA\)[^\n|]*|Adopted Zoning Text Amendment)/i.exec(docText)
  fields.push({
    field: "Document Type",
    value: docTypeMatch ? docTypeMatch[0].trim() : null,
    passage: docTypeMatch ? docTypeMatch[0].trim() : null,
    startIndex: docTypeMatch ? docTypeMatch.index : -1,
    endIndex: docTypeMatch ? docTypeMatch.index + docTypeMatch[0].length : -1,
  })

  const dateMatch = /(?:Adopted|Filed|Recorded)\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}/i.exec(docText)
  fields.push({
    field: "Document Date",
    value: dateMatch ? dateMatch[0] : null,
    passage: dateMatch ? dateMatch[0] : null,
    startIndex: dateMatch ? dateMatch.index : -1,
    endIndex: dateMatch ? dateMatch.index + dateMatch[0].length : -1,
  })

  const noIncreaseMatch = /No enlargement or addition to zoning floor area/i.exec(docText)
  const devIncreaseMatch = !noIncreaseMatch
    ? /(transfer of qualifying landmark development rights up to a maximum FAR of \d+(?:\.\d+)?|permits qualifying floor area transfers)/i.exec(docText)
    : null
  fields.push({
    field: "Development-Rights Increase",
    value: devIncreaseMatch ? devIncreaseMatch[0] : null,
    passage: devIncreaseMatch ? devIncreaseMatch[0] : (noIncreaseMatch ? noIncreaseMatch[0] : null),
    startIndex: devIncreaseMatch ? devIncreaseMatch.index : -1,
    endIndex: devIncreaseMatch ? devIncreaseMatch.index + devIncreaseMatch[0].length : -1,
  })

  const priorAgreementMatch = /(Zoning Lot Development Agreement \(ZLDA\)[^\n|]*|irrevocably dedicated to the southern contiguous parcel|1988\s+ZLDA)/i.exec(docText)
  let priorAgreementStatus = "not found"
  if (priorAgreementMatch) {
    priorAgreementStatus = "found, 1988 ZLDA"
    logs.push(`Checking for prior agreement keywords... found, 1988 ZLDA`)
    fields.push({
      field: "Prior Agreement",
      value: "Found: 1988 ZLDA",
      passage: priorAgreementMatch[0],
      startIndex: priorAgreementMatch.index,
      endIndex: priorAgreementMatch.index + priorAgreementMatch[0].length,
    })
  } else {
    if (options.caseId === "case-3" && !options.isCase3Revealed) {
      priorAgreementStatus = "not found in the first document"
    }
    logs.push(`Checking for prior agreement keywords... ${priorAgreementStatus}`)
    fields.push({
      field: "Prior Agreement",
      value: options.caseId === "case-3" && !options.isCase3Revealed ? "Not found in the first document" : "None found in document",
      passage: null,
      startIndex: -1,
      endIndex: -1,
    })
  }

  const extractedCount = fields.filter((f) => f.value !== null).length
  const missingCount = fields.filter((f) => f.value === null).length
  const hasMissingMaterialField = fields.some(
    (f) => ["BBL", "Zoning District", "Lot Area", "FAR", "Document Type", "Development-Rights Increase"].includes(f.field) && f.value === null
  )

  const durationMs = Math.max(1, Math.round((performance.now() - start) * 10) / 10)
  const extractedWord = extractedCount === 1 ? "field" : "fields"
  const missingWord = missingCount === 1 ? "field" : "fields"
  logs.push(`Extraction complete. ${extractedCount} ${extractedWord} extracted, ${missingCount} ${missingWord} not stated.`)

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
      <mark key={`m-${i}`} className="bg-amber-400/25 text-amber-200 border border-amber-400/40 rounded px-0.5 font-semibold">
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
      const raw = localStorage.getItem("cw-decision-desk-state")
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
        "cw-decision-desk-state",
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
    <div className={`flex flex-col h-full w-full bg-[#0B1120] text-slate-200 overflow-y-auto font-sans ${classroomMode ? "text-[15px]" : ""}`}>
      {/* Classroom Mode Checklist */}
      {classroomMode && (
        <div className="px-6 py-2.5 bg-blue-950/60 border-b border-blue-500/40 text-blue-100 flex flex-wrap items-center gap-3 text-xs shrink-0 print:hidden">
          <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-blue-300">
            <ClipboardList className="h-4 w-4" strokeWidth={1.75} /> Classroom Checklist:
          </span>
          <span className="font-medium">
            1. Open site 5 minutes early. 2. Wait for map tiles. 3. Start on Decision Desk, Case 1. 4. Case 3 Reveal is the key moment. 5. If Wi-Fi fails, use the still images below.
          </span>
        </div>
      )}

      {/* Top Header & Context Framing */}
      <div className="px-6 pt-5 pb-4 border-b border-slate-800 bg-slate-950 print:hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <Scale className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <div>
              <h1 className={`${classroomMode ? "text-2xl" : "text-xl"} font-bold text-white tracking-tight uppercase whitespace-nowrap`}>
                AIR RIGHTS DECISION DESK
              </h1>
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase mt-0.5 whitespace-nowrap">
                NYC DEVELOPMENT-SITE PRACTICE
              </p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2.5 max-w-xl text-xs text-slate-300 leading-snug">
            <span className="font-semibold text-blue-400 uppercase tracking-wider block text-[10px] mb-0.5">Strategic Framing</span>
            &ldquo;Cushman is growing today, but AI threatens the information advantage supporting parts of its advisory business. We propose a reviewed Air Rights Decision Desk to preserve its value as basic research becomes cheaper.&rdquo;
          </div>
        </div>

        {/* Case Selector Tabs */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1">Select Case:</span>

            <button
              type="button"
              onClick={() => handleCaseChange("case-1")}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-2 border cursor-pointer ${
                selectedCaseId === "case-1"
                  ? "bg-emerald-950/70 border-emerald-500 text-emerald-300"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Case 1: Clean Unlock (Green)
            </button>

            <button
              type="button"
              onClick={() => handleCaseChange("case-2")}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-2 border cursor-pointer ${
                selectedCaseId === "case-2"
                  ? "bg-red-950/70 border-red-500 text-red-300"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-red-500" />
              Case 2: No Unlock (Red)
            </button>

            <button
              type="button"
              onClick={() => handleCaseChange("case-3")}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-2 border cursor-pointer ${
                selectedCaseId === "case-3"
                  ? "bg-amber-950/70 border-amber-500 text-amber-300"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              Case 3: Needs a Human (Amber)
            </button>
          </div>

          <div className="hidden xl:flex items-center gap-2 text-[11px] font-medium text-slate-400 uppercase tracking-wider">
            <span>Doc Extraction</span>
            <ArrowRight className="h-3 w-3 text-slate-600" strokeWidth={1.75} />
            <span>Structured Fields</span>
            <ArrowRight className="h-3 w-3 text-slate-600" strokeWidth={1.75} />
            <span>Relationship Checks</span>
            <ArrowRight className="h-3 w-3 text-slate-600" strokeWidth={1.75} />
            <span>Coded Calc</span>
            <ArrowRight className="h-3 w-3 text-slate-600" strokeWidth={1.75} />
            <span className="text-blue-400 font-semibold">Specialist Review</span>
          </div>
        </div>
      </div>

      {/* 4-PANEL LAYOUT (Aligned Equal Height Columns) */}
      <div className="p-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch print:hidden">
        
        {/* ================= PANEL 1: EVIDENCE ================= */}
        <Card className="h-full bg-slate-900 border-slate-800 flex flex-col">
          <CardHeader className="pb-3 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">Panel 1</span>
              <FileText className="h-4 w-4 text-blue-400" strokeWidth={1.75} />
            </div>
            <CardTitle className="text-base font-bold text-white uppercase tracking-tight">
              Evidence Extraction
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Tax Lot vs. Zoning Lot • Runtime parser &amp; verifiable citations
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-4 space-y-4 flex-1 flex flex-col text-xs">
            {/* LIVE EXTRACTION CONTROLS */}
            <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg space-y-3">
              <p className="text-xs text-slate-300 leading-relaxed">
                Live extraction, run in your browser. Deterministic parser, no LLM call, no live API. It reads the document text shown here and extracts fields from it at runtime.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  size="sm"
                  onClick={handleRunLiveExtraction}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs gap-1.5 h-8 cursor-pointer"
                >
                  <Play className="h-3 w-3 fill-current" strokeWidth={1.75} />
                  Run Live Extraction
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowDocText(!showDocText)}
                  className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 text-xs font-medium gap-1.5 h-8 cursor-pointer"
                >
                  {showDocText ? <EyeOff className="h-3.5 w-3.5" strokeWidth={1.75} /> : <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />}
                  {showDocText ? "Hide document text" : "Show document text"}
                </Button>
              </div>

              {showDocText && (
                <div className="p-3 bg-slate-900 border border-slate-800 rounded text-xs font-mono text-slate-200 leading-relaxed">
                  <div className="text-[10px] font-sans uppercase font-semibold text-slate-400 mb-1.5">
                    Source Document Text ({activeDocumentText.length} characters)
                  </div>
                  <HighlightedDocumentText text={activeDocumentText} spans={highlightSpans} />
                </div>
              )}

              {currentExtraction && (
                <div className="space-y-2.5 pt-1">
                  <div className="p-2.5 bg-slate-900 border border-slate-800 rounded font-mono text-[11px] space-y-1 text-emerald-300">
                    {currentExtraction.logs.slice(0, visibleLogCount).map((line, i) => (
                      <div key={i} className="leading-snug">&gt; {line}</div>
                    ))}
                    {!isExtractionComplete && (
                      <div className="text-blue-400 animate-pulse">&gt; Running parser...</div>
                    )}
                  </div>

                  {isExtractionComplete && (
                    <div className="overflow-x-auto border border-slate-800 rounded bg-slate-900">
                      <table className="w-full text-left border-collapse text-[11px]">
                        <thead>
                          <tr className="border-b border-slate-800 bg-slate-950 text-slate-400 uppercase">
                            <th className="p-2 font-semibold">Field</th>
                            <th className="p-2 font-semibold">Extracted Value</th>
                            <th className="p-2 font-semibold">Source Passage</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentExtraction.fields.map((f, idx) => (
                            <tr key={idx} className="border-b border-slate-800/60 last:border-0">
                              <td className="p-2 font-medium text-slate-300 align-top">{f.field}</td>
                              <td className={`p-2 align-top font-mono ${f.value ? "text-white" : "text-red-400 font-semibold"}`}>
                                {f.value ?? "Not stated in this document"}
                              </td>
                              <td className="p-2 align-top text-slate-300">
                                {f.passage ? (
                                  <mark className="bg-amber-400/20 text-amber-200 px-1 rounded">{f.passage}</mark>
                                ) : (
                                  <span className="text-red-400">Not stated in this document</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Two-Column Label/Value Table for BBL & Zoning Lot */}
            <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2.5">
              <table className="w-full text-left border-collapse text-xs">
                <tbody>
                  <tr className="border-b border-slate-800/80">
                    <th className="py-1.5 pr-3 font-semibold uppercase tracking-wider text-[11px] text-slate-400 w-28 align-top">
                      SUBJECT BBL
                    </th>
                    <td className="py-1.5 font-mono font-semibold text-white align-top">
                      {activeCase.bbl}
                    </td>
                  </tr>
                  <tr>
                    <th className="py-1.5 pr-3 font-semibold uppercase tracking-wider text-[11px] text-slate-400 w-28 align-top">
                      ZONING LOT
                    </th>
                    <td className="py-1.5 font-mono text-slate-200 align-top">
                      {isCase3Active && !isCase3Revealed
                        ? "Zoning Lot 12 (Tax Lots 11, 12, 13 - Pending)"
                        : activeCase.zoningLot}
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-slate-300 pt-2 border-t border-slate-800 leading-relaxed">
                A BBL identifies a tax lot, not a zoning lot and not a right. Stored separately.
              </p>
            </div>

            {/* FAR Calculator (Case 1) or Coded Starting Calculation */}
            <div
              className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-3"
              onKeyDown={(e) => {
                if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
                  e.stopPropagation()
                }
              }}
            >
              <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider block">
                {selectedCaseId === "case-1" ? "FAR Calculator (Starting Calculation)" : "Coded Starting Calculation"}
              </span>

              {selectedCaseId === "case-1" ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-4">
                      <label htmlFor="far-lot-area" className="text-xs text-slate-300 block mb-1 font-medium">
                        Lot Area
                      </label>
                      <input
                        id="far-lot-area"
                        type="text"
                        inputMode="numeric"
                        value={formatNumInput(calcLotArea)}
                        onChange={(e) => setCalcLotArea(Math.max(0, parseNumInput(e.target.value)))}
                        className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-900 font-mono text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="col-span-3">
                      <label htmlFor="far-input" className="text-xs text-slate-300 block mb-1 font-medium">
                        FAR
                      </label>
                      <input
                        id="far-input"
                        type="number"
                        min={0}
                        max={24}
                        step={0.5}
                        value={calcFar}
                        onChange={(e) => setCalcFar(Math.max(0, Math.min(24, Number(e.target.value) || 0)))}
                        className="w-full bg-white border border-slate-300 rounded px-2 py-1.5 text-slate-900 font-mono text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="col-span-3">
                      <label htmlFor="far-built" className="text-xs text-slate-300 block mb-1 font-medium">
                        Built Sq Ft
                      </label>
                      <input
                        id="far-built"
                        type="text"
                        inputMode="numeric"
                        value={formatNumInput(calcBuilt)}
                        onChange={(e) => setCalcBuilt(Math.max(0, parseNumInput(e.target.value)))}
                        className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-900 font-mono text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={handleResetFarCalc}
                        className="w-full h-[30px] px-1.5 border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 text-[11px] font-semibold cursor-pointer"
                        title="Reset FAR calculator"
                      >
                        Reset
                      </Button>
                    </div>
                  </div>

                  {/* Slider with thumb-aligned Current label */}
                  <div className="space-y-1.5 pt-1">
                    <div className="relative h-4">
                      <span
                        className="absolute top-0 -translate-x-1/2 text-[11px] font-mono font-semibold text-blue-400 whitespace-nowrap"
                        style={{ left: `${Math.min(88, Math.max(12, sliderPct))}%` }}
                      >
                        Current: {calcFar.toFixed(1)}
                      </span>
                    </div>
                    <input
                      aria-label="FAR Slider"
                      type="range"
                      min={0}
                      max={24}
                      step={0.5}
                      value={calcFar}
                      onChange={(e) => setCalcFar(Number(e.target.value))}
                      className="w-full accent-blue-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>FAR 0.0</span>
                      <span>FAR 24.0</span>
                    </div>
                  </div>

                  {/* Clean two-line result formula */}
                  <div className="font-mono text-slate-100 text-xs bg-slate-900 p-2.5 rounded border border-slate-800 space-y-1">
                    <div>
                      {calcLotArea.toLocaleString()} × {calcFar.toFixed(1)} = {allowedSqFt.toLocaleString()} allowed
                    </div>
                    <div className="font-semibold text-white">
                      {allowedSqFt.toLocaleString()} − {calcBuilt.toLocaleString()} built = {transferableSqFt.toLocaleString()} sq ft transferable
                    </div>
                  </div>

                  {calcFar === 0 && (
                    <div className="p-2.5 rounded bg-amber-950/50 border border-amber-500/40 text-xs text-amber-200 leading-snug">
                      At FAR 0.0, maximum allowed zoning floor area is 0 sq ft — no transferable development rights exist under zero FAR (existing built area exceeds 0 allowed).
                    </div>
                  )}
                </div>
              ) : (
                <div className="font-mono text-slate-100 text-xs bg-slate-900 p-2.5 rounded border border-slate-800">
                  {activeCase.lotArea} × {activeCase.baseFar} FAR = {activeCase.sqFt}
                </div>
              )}

              <p className="text-xs text-slate-300 leading-relaxed">
                *{activeCase.calcNote}
              </p>
            </div>

            {/* Source Citation & Passage (Case 3 before Reveal shows designed empty state) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Source Citation</span>
                <span className="text-[11px] font-mono text-slate-300">
                  {isCase3Active && !isCase3Revealed ? "Adopted Feb 2026" : (isCase3Active ? "Recorded Dec 1988" : activeCase.evidenceDate)}
                </span>
              </div>
              <p className="font-semibold text-slate-100 text-xs leading-snug">
                {isCase3Active && !isCase3Revealed
                  ? "Adopted Zoning Text Amendment (C6-4M Historic District Boundary)"
                  : (isCase3Active ? "1988 ZLDA, Liber 1988-P-0442 (Fictional agreement - demo only)" : activeCase.evidenceDoc)}
              </p>

              {isCase3Active && !isCase3Revealed ? (
                <div className="p-3.5 bg-amber-950/30 border border-amber-500/40 rounded-lg space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs">
                    <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" strokeWidth={1.75} />
                    No verified passage yet
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    No verified passage available for this case (prior agreement search not yet run).
                  </p>
                </div>
              ) : (
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 text-xs leading-relaxed">
                  <div className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider mb-1">
                    Source Passage
                  </div>
                  <p>&ldquo;{activeCase.evidencePassage}&rdquo;</p>
                </div>
              )}

              {isCase3Active && isCase3Revealed && (
                <div className="p-2.5 bg-amber-950/40 border border-amber-500/30 rounded text-xs text-amber-200">
                  <span className="font-semibold block uppercase text-[10px]">Fictional agreement - demo only</span>
                  Do not attach a fictional restriction to an identifiable real property as if it were factual.
                </div>
              )}
            </div>

            {/* Search Scope & Checklist */}
            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2 mt-auto">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Search Scope &amp; Records Checklist
              </span>
              <p className="text-xs text-slate-400">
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
                  <li key={i} className="flex items-start gap-1.5 text-xs text-slate-200">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-400 mt-0.5 shrink-0" strokeWidth={1.75} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-slate-400 pt-1.5 border-t border-slate-800">
                &ldquo;No agreement found does not mean none exists.&rdquo;
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ================= PANEL 2: RELATIONSHIPS ================= */}
        <Card className="h-full bg-slate-900 border-slate-800 flex flex-col">
          <CardHeader className="pb-3 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">Panel 2</span>
              <Layers className="h-4 w-4 text-blue-400" strokeWidth={1.75} />
            </div>
            <CardTitle className="text-base font-bold text-white uppercase tracking-tight">
              Relationships &amp; Lots
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Boundary graph, covenants, and counterparty continuity
            </CardDescription>
          </CardHeader>

          <CardContent className="p-4 space-y-4 flex-1 flex flex-col text-xs">
            {selectedCaseId === "case-2" ? (
              /* Case 2 Designed Empty State filling panel height */
              <>
                <div className="p-4 rounded-lg bg-red-950/30 border border-red-500/40 flex-1 flex flex-col justify-center space-y-2">
                  <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider">
                    <XCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    NO ASSEMBLAGE PATH / ALTERATION DOES NOT CREATE TDR
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {activeCase.relationshipsSummary}
                  </p>
                </div>

                <div className="p-3.5 bg-red-950/20 border border-red-500/30 rounded-lg space-y-1.5 flex-1 flex flex-col justify-center">
                  <span className="text-[11px] font-semibold text-red-400 uppercase tracking-wider block">
                    LEGAL &amp; REGULATORY FINDING
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {activeCase.relationshipsDetail}
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 space-y-1 mt-auto">
                  <span className="font-semibold text-blue-400 uppercase tracking-wider block text-[11px]">DESK ADVANTAGE</span>
                  <p className="leading-relaxed">
                    The raw zoning data is public. Cushman&apos;s defensible moat is verified counterparty history, precedent review files, and institutional advisory judgement.
                  </p>
                </div>
              </>
            ) : isCase3Active && !isCase3Revealed ? (
              /* Case 3 Before Reveal Designed Pending States */
              <>
                <div className="p-4 rounded-lg bg-amber-950/30 border border-amber-500/40 flex-1 flex flex-col justify-center space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
                    <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" strokeWidth={1.75} />
                    PENDING RELATIONSHIPS
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    Relationship evidence is incomplete. No assemblage path can be confirmed yet.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 flex-1 flex flex-col justify-center space-y-2">
                  <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block">
                    NO COVENANT / COUNTERPARTY FINDING YET
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Pre-1990 zoning lot consolidation and ACRIS prior agreement search not yet completed.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 space-y-1 mt-auto">
                  <span className="font-semibold text-blue-400 uppercase tracking-wider block text-[11px]">DESK ADVANTAGE (CASE 3)</span>
                  <p className="leading-relaxed">
                    Pre-1990 ACRIS microfilm and ZLDA precedent tracking prevents premature advisory outreach on encumbered lots.
                  </p>
                </div>
              </>
            ) : (
              /* Case 1 or Case 3 Revealed: 3 Equal-Height Lot Cards */
              <>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">Lot Boundary Analysis</span>
                  <p className="text-slate-200 text-xs leading-relaxed">
                    {isCase3Active && isCase3Revealed
                      ? "Prior transfer and restrictive covenant overlap (1988 ZLDA, Liber 1988-P-0442) prevents clean conveyance."
                      : activeCase.relationshipsSummary}
                  </p>
                </div>

                <div className="space-y-2.5 flex-1 flex flex-col">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Contiguous Assemblage Chain</span>
                  <div className="space-y-2.5 flex-1 flex flex-col">
                    {activeCase.adjacentLots.map((lot, idx) => (
                      <div key={idx} className="flex-1 p-3 rounded-lg bg-slate-950 border border-slate-800 flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono font-semibold text-white text-xs">{lot.lot}</span>
                          <Badge
                            variant="outline"
                            className="w-[178px] justify-center text-center text-[9.5px] font-semibold border-slate-700 bg-slate-900 text-slate-200 uppercase shrink-0"
                          >
                            {lot.status}
                          </Badge>
                        </div>
                        <div className="text-xs text-slate-300">
                          Covenant: <span className="text-slate-100 font-medium">{lot.covenant}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Legal &amp; Regulatory Finding</span>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {isCase3Active && isCase3Revealed
                      ? "Unresolved boundary encumbrance under 1988 ZLDA, Liber 1988-P-0442. Excess floor area cannot be severed without all parties to the original ZLDA executing a cancellation agreement."
                      : activeCase.relationshipsDetail}
                  </p>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 space-y-1 mt-auto">
                  <span className="font-semibold text-blue-400 uppercase tracking-wider block text-[11px]">DESK ADVANTAGE</span>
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

        {/* ================= PANEL 3: DECISION ================= */}
        <Card className="h-full bg-slate-900 border-slate-800 flex flex-col">
          <CardHeader className="pb-3 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">Panel 3</span>
              <ShieldCheck className="h-4 w-4 text-blue-400" strokeWidth={1.75} />
            </div>
            <CardTitle className="text-base font-bold text-white uppercase tracking-tight">
              Specialist Review
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Provisional gate ➔ Specialist review ➔ Versioned packet
            </CardDescription>
          </CardHeader>

          <CardContent className="p-4 space-y-4 flex-1 flex flex-col text-xs">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Decision State</span>
              
              {greenBlockedByMissingField ? (
                <div className="p-4 rounded-lg bg-amber-950/60 border border-amber-500/50 text-amber-200 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-sm uppercase">
                    <AlertTriangle className="h-5 w-5 text-amber-400" strokeWidth={1.75} />
                    Blocked: Missing Material Field
                  </div>
                  <p className="text-xs leading-relaxed">
                    Green is not allowed when a material extraction field is missing.
                  </p>
                </div>
              ) : (
                <>
                  {currentStatus === "green" && (
                    <div className="p-4 rounded-lg bg-emerald-950/50 border border-emerald-500/50 text-emerald-200 space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-sm uppercase text-emerald-300">
                        <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" strokeWidth={1.75} />
                        Green: Pursue Preliminary Discussions
                      </div>
                      <p className="text-xs leading-relaxed">
                        {activeCase.decisionNote}
                      </p>
                    </div>
                  )}

                  {currentStatus === "red" && (
                    <div className="p-5 rounded-lg bg-red-950/75 border-2 border-red-500 text-red-100 space-y-2 shadow-lg">
                      <div className="flex items-center gap-2.5 font-extrabold text-base uppercase tracking-tight text-red-300">
                        <XCircle className="h-6 w-6 text-red-400 shrink-0" strokeWidth={2} />
                        RED: STOP THIS ROUTE
                      </div>
                      <p className="text-xs leading-relaxed text-red-100">
                        {activeCase.decisionNote}
                      </p>
                    </div>
                  )}

                  {currentStatus === "amber" && (
                    <div className="p-4 rounded-lg bg-amber-950/60 border border-amber-500/60 text-amber-100 space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-sm uppercase text-amber-300">
                        <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0" strokeWidth={1.75} />
                        AMBER: ROUTE TO SPECIALIST
                      </div>
                      <p className="text-xs leading-relaxed">
                        Withheld - pending evidence. {activeCase.decisionNote}
                      </p>
                    </div>
                  )}

                  {currentStatus === "provisional-green" && (
                    <div className="p-4 rounded-lg bg-amber-950/40 border border-amber-500/40 text-amber-100 space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-sm uppercase text-amber-300">
                        <HelpCircle className="h-5 w-5 text-amber-400 shrink-0" strokeWidth={1.75} />
                        AMBER: ROUTE TO SPECIALIST
                      </div>
                      <p className="text-xs leading-relaxed text-slate-200">
                        Withheld - pending evidence. Automated extraction preliminary stage; no dollar unlock is released until specialist review is complete.
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>

            {isCase3Active && (
              <div className="p-3.5 bg-amber-950/30 border border-amber-500/40 rounded-lg space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300 block">
                  Prior Agreement Search
                </span>
                <p className="text-xs text-slate-200">
                  {isCase3Revealed
                    ? "1988 ZLDA, Liber 1988-P-0442 uncovered in ACRIS archive:"
                    : "Click to run prior agreement search in ACRIS archive:"}
                </p>
                <Button
                  onClick={() => setIsCase3Revealed(!isCase3Revealed)}
                  className={`w-full font-semibold text-xs uppercase tracking-wider py-2 cursor-pointer ${
                    isCase3Revealed
                      ? "bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40"
                      : "bg-blue-600 hover:bg-blue-500 text-white"
                  }`}
                >
                  {isCase3Revealed ? "Reset to Provisional State" : "Reveal Prior Agreement"}
                </Button>
              </div>
            )}

            {/* AI vs Specialist Audit Trail (Single Reviewed by line) */}
            <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-400 uppercase tracking-wider">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.75} /> AI vs. Specialist Audit Trail
              </div>
              <p className="text-xs text-slate-300 border-b border-slate-800 pb-2">
                AI suggests, specialist decides. No Green is released without specialist review.
              </p>
              <ol className="space-y-2 text-xs leading-relaxed">
                <li className="text-slate-200">
                  <span className="font-mono text-slate-400 mr-1.5">[10:14:02]</span>
                  AI suggested: {activeCase.aiSuggestion}
                </li>
                {isCase3Active && isCase3Revealed ? (
                  <>
                    <li className="text-amber-300 font-medium">
                      <span className="font-mono text-slate-400 mr-1.5">[10:14:48]</span>
                      Specialist found: prior agreement, 1988 ZLDA
                    </li>
                    <li className="text-amber-200 font-semibold">
                      <span className="font-mono text-slate-400 mr-1.5">[10:15:10]</span>
                      Specialist decided: Amber, get specific additional evidence
                    </li>
                    <li className="text-slate-300">
                      Internal provisional estimate: <span className="font-mono">$38.0M</span>, not released, not a valuation, pending evidence.
                    </li>
                  </>
                ) : (
                  <>
                    <li className="text-slate-200">
                      <span className="font-mono text-slate-400 mr-1.5">[10:14:48]</span>
                      Specialist checked: {activeCase.specialistCheck}
                    </li>
                    <li className="text-white font-semibold">
                      <span className="font-mono text-slate-400 mr-1.5">[10:15:10]</span>
                      Specialist decided: {isCase3Active ? "Provisional - awaiting prior agreement search" : activeCase.specialistDecision}
                    </li>
                  </>
                )}
                <li className="text-blue-300 font-semibold pt-2 border-t border-slate-800">
                  <span className="font-mono text-slate-400 mr-1.5">[10:15:12]</span>
                  {activeCase.reviewer}
                </li>
              </ol>
            </div>

            {/* Tight 2-Item Next Required Actions Checklist */}
            <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2 mt-auto">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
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
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-200">
                    <input
                      type="checkbox"
                      checked={action.done}
                      readOnly
                      className="mt-0.5 rounded border-slate-700 bg-slate-900 text-blue-500 pointer-events-none"
                    />
                    <span className={action.done ? "line-through text-slate-400" : "font-medium"}>
                      {action.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* ================= PANEL 4: VISUALIZATION ================= */}
        <Card className="h-full bg-slate-900 border-slate-800 flex flex-col">
          <CardHeader className="pb-3 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">Panel 4</span>
              <Building2 className="h-4 w-4 text-blue-400" strokeWidth={1.75} />
            </div>
            <CardTitle className="text-base font-bold text-white uppercase tracking-tight">
              3D Massing &amp; Comps
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Conditional illustration &amp; cross-case valuation chart
            </CardDescription>
          </CardHeader>

          <CardContent className="p-4 space-y-4 flex-1 flex flex-col text-xs">
            {/* Conditional 3D Isometric-Style Massing Diagram */}
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4 flex flex-col items-center justify-between gap-3">
              <span className="text-[11px] font-medium text-slate-400 self-start">
                Conditional illustration - not an approved design
              </span>

              {/* Isometric Stepped Massing SVG */}
              <div className="flex items-end justify-center gap-6 py-2">
                <div className="flex flex-col items-center gap-1.5">
                  <svg width="72" height="84" viewBox="0 0 72 84" aria-label="Existing Base Massing">
                    <polygon points="36,12 64,26 36,40 8,26" fill="#64748B" stroke="#94A3B8" strokeWidth="1" />
                    <polygon points="8,26 36,40 36,78 8,64" fill="#475569" stroke="#64748B" strokeWidth="1" />
                    <polygon points="36,40 64,26 64,64 36,78" fill="#334155" stroke="#64748B" strokeWidth="1" />
                  </svg>
                  <span className="text-[11px] font-medium text-slate-300">Existing Base</span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  {currentStatus === "green" ? (
                    <>
                      <svg width="72" height="112" viewBox="0 0 72 112" aria-label="FAR Bonus Massing">
                        <polygon points="36,8 64,22 36,36 8,22" fill="#FBBF24" stroke="#FDE68A" strokeWidth="1" />
                        <polygon points="8,22 36,36 36,70 8,56" fill="#D97706" stroke="#FBBF24" strokeWidth="1" />
                        <polygon points="36,36 64,22 64,56 36,70" fill="#B45309" stroke="#FBBF24" strokeWidth="1" />
                        <polygon points="8,56 36,70 36,104 8,90" fill="#475569" stroke="#64748B" strokeWidth="1" />
                        <polygon points="36,70 64,56 64,90 36,104" fill="#334155" stroke="#64748B" strokeWidth="1" />
                      </svg>
                      <span className="text-[11px] font-semibold text-amber-300 uppercase">+FAR BONUS</span>
                    </>
                  ) : currentStatus === "red" ? (
                    <>
                      <svg width="72" height="84" viewBox="0 0 72 84" aria-label="Blocked Massing">
                        <polygon points="36,12 64,26 36,40 8,26" fill="#334155" stroke="#EF4444" strokeWidth="1" strokeDasharray="3 2" />
                        <polygon points="8,26 36,40 36,78 8,64" fill="#1E293B" stroke="#475569" strokeWidth="1" />
                        <polygon points="36,40 64,26 64,64 36,78" fill="#0F172A" stroke="#475569" strokeWidth="1" />
                      </svg>
                      <span className="text-[11px] font-semibold text-red-400 uppercase">No TDR</span>
                    </>
                  ) : (
                    <>
                      <svg width="72" height="96" viewBox="0 0 72 96" aria-label="Withheld Massing">
                        <polygon points="36,10 64,24 36,38 8,24" fill="#475569" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 2" />
                        <polygon points="8,24 36,38 36,88 8,74" fill="#334155" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 2" />
                        <polygon points="36,38 64,24 64,74 36,88" fill="#1E293B" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 2" />
                      </svg>
                      <span className="text-[11px] font-semibold text-amber-300 uppercase">Pending Check</span>
                    </>
                  )}
                </div>
              </div>

              {/* Callout Box */}
              {currentStatus === "green" && (
                <div className="w-full p-2.5 rounded bg-emerald-950/50 border border-emerald-500/40 text-center">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300 block">
                    Estimated Value Unlock
                  </span>
                  <span className="text-xl font-bold font-mono text-emerald-400">{activeCase.potentialUnlock}</span>
                </div>
              )}

              {currentStatus === "red" && (
                <div className="w-full p-3 rounded bg-red-950/60 border border-red-500 text-center">
                  <span className="text-sm font-bold font-mono text-red-200 block">
                    $0 (Corrected from $22.5M)
                  </span>
                </div>
              )}

              {currentStatus === "amber" && (
                <div className="w-full p-3 rounded bg-amber-950/50 border border-amber-500/60 text-center space-y-0.5">
                  <span className="text-xs font-bold text-amber-300 uppercase block">
                    WITHHELD — PENDING EVIDENCE
                  </span>
                  <span className="text-[11px] text-slate-200 block">
                    No dollar unlock is released until evidence is captured
                  </span>
                </div>
              )}

              {currentStatus === "provisional-green" && (
                <div className="w-full p-3 rounded bg-amber-950/40 border border-amber-500/40 text-center">
                  <span className="text-xs font-bold text-amber-300 uppercase block">
                    PROVISIONAL - NO DOLLAR UNLOCK RELEASED
                  </span>
                </div>
              )}
            </div>

            {/* Valuation Comparison Chart with Legend ABOVE and Value Labels ON Bars */}
            <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2 flex-1 flex flex-col">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                  Valuation Comparison ($M)
                </span>
              </div>

              {/* Legend ABOVE chart */}
              <div className="text-[11px] text-slate-300 font-medium pb-1 border-b border-slate-800">
                Case 1: <span className="font-mono text-emerald-400">$45M</span>, Case 2: <span className="font-mono text-red-400">$0</span>, Case 3: <span className="font-mono text-amber-400">Withheld</span>
              </div>

              <div className="h-48 w-full flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={COMPARISON_CHART_DATA} margin={{ top: 20, right: 12, left: -12, bottom: 8 }}>
                    <defs>
                      <pattern id="withheldHatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                        <rect width="6" height="6" fill="#334155" />
                        <line x1="0" y1="0" x2="0" y2="6" stroke="#F59E0B" strokeWidth="2" />
                      </pattern>
                    </defs>
                    <XAxis dataKey="name" tick={{ fill: '#CBD5E1', fontSize: 11 }} />
                    <YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} unit="M" domain={[0, 55]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', color: '#F8FAFC', fontSize: '12px' }}
                      formatter={(_val: unknown, _name: unknown, item: { payload?: { label?: string } }) => [item?.payload?.label ?? "", "Valuation Unlock"]}
                    />
                    <Bar dataKey="visualValue" radius={[4, 4, 0, 0]}>
                      {COMPARISON_CHART_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                      <LabelList dataKey="label" position="top" fill="#E2E8F0" fontSize={11} fontWeight={600} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ================= BACKUP STILLS SECTION (OFFLINE CLASSROOM BACKUP) ================= */}
      <div className="px-5 pb-6 pt-1">
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                Backup Stills (Offline Classroom Fallback)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Self-contained 4-panel snapshots of all 3 cases if classroom Wi-Fi fails.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => window.print()}
              className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 text-xs font-semibold gap-1.5 shrink-0 print:hidden cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
              Download stills (Print to PDF)
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {/* Still 1 */}
            <div
              onClick={() => handleCaseChange("case-1")}
              className="h-full rounded-lg border border-emerald-500/35 bg-slate-900 p-4 flex flex-col justify-between gap-3 cursor-pointer hover:border-emerald-400 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-emerald-400 uppercase whitespace-nowrap">Case 1 - Green, $45M</span>
                <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px]">STILL 1</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs flex-1">
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">1. Evidence</span>
                  <span className="text-slate-100 font-mono text-[11px]">BBL 1-01280-0014 • C5-3</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">2. Relationships</span>
                  <span className="text-slate-100 text-[11px]">Contiguous Lots 14–16 clear</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">3. Decision</span>
                  <span className="text-emerald-400 font-semibold text-[11px]">Pursue discussions</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">4. Visualization</span>
                  <span className="text-emerald-400 font-mono font-semibold text-[11px]">48,000 sq ft • $45.0M</span>
                </div>
              </div>
            </div>

            {/* Still 2 */}
            <div
              onClick={() => handleCaseChange("case-2")}
              className="h-full rounded-lg border border-red-500/35 bg-slate-900 p-4 flex flex-col justify-between gap-3 cursor-pointer hover:border-red-400 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-red-400 uppercase whitespace-nowrap">Case 2 - Red, $0</span>
                <Badge className="bg-red-500/15 text-red-300 border-red-500/30 text-[10px]">STILL 2</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs flex-1">
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">1. Evidence</span>
                  <span className="text-slate-100 font-mono text-[11px]">BBL 1-00073-0001 • Alt-1</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">2. Relationships</span>
                  <span className="text-slate-100 text-[11px]">No TDR from alteration</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">3. Decision</span>
                  <span className="text-red-400 font-semibold text-[11px]">Stop this route</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">4. Visualization</span>
                  <span className="text-red-400 font-mono font-semibold text-[11px]">$0 (was $22.5M)</span>
                </div>
              </div>
            </div>

            {/* Still 3 */}
            <div
              onClick={() => {
                setSelectedCaseId("case-3")
                setIsCase3Revealed(true)
              }}
              className="h-full rounded-lg border border-amber-500/35 bg-slate-900 p-4 flex flex-col justify-between gap-3 cursor-pointer hover:border-amber-400 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-amber-400 uppercase whitespace-nowrap">Case 3 - Amber, Withheld</span>
                <Badge className="bg-amber-500/15 text-amber-300 border-amber-500/30 text-[10px]">STILL 3</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs flex-1">
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">1. Evidence</span>
                  <span className="text-slate-100 font-mono text-[11px]">
                    {isCase3Revealed ? "1988 ZLDA, Liber 1988-P-0442" : "Prior search: not yet run"}
                  </span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">2. Relationships</span>
                  <span className="text-slate-100 text-[11px]">
                    {isCase3Revealed ? "1988 ZLDA, Liber 1988-P-0442" : "Pending verification"}
                  </span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">3. Decision</span>
                  <span className="text-amber-400 font-semibold text-[11px]">Route to specialist</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">4. Visualization</span>
                  <span className="text-amber-400 font-semibold text-[11px]">Withheld - pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
