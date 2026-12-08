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
  Sparkles,
  Building2,
  Scale,
  UserCheck,
  Play,
  Eye,
  EyeOff,
  Clock,
  Printer,
  ClipboardList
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
  initialState: "Provisional - record review incomplete" | "Reviewed"
  finalDecision: "Pursue preliminary discussions" | "Stop this route" | "Get specific additional evidence - route to specialist"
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
      { lot: "Tax Lot 14 (Subject)", status: "Receiving Site Candidate", covenant: "Clear of encumbrance" },
      { lot: "Tax Lot 15 (Adjacent)", status: "Contiguous Commercial", covenant: "No adverse ZLDA" },
      { lot: "Tax Lot 16 (Corner)", status: "Transit Easement Parcel", covenant: "MTA Covenant compatible" }
    ],
    initialState: "Provisional - record review incomplete",
    finalDecision: "Pursue preliminary discussions",
    statusColor: "green",
    decisionNote: "Green means pursue preliminary discussions, not approved transfer.",
    reviewer: "Reviewed by: Specialist - Group 38",
    aiSuggestion: "Provisional Green (Confidence: not stated)",
    specialistCheck: "Verified CPC Resolution N 170186(A) ZRM passage, BBL 1-01280-0014 tax/zoning lot separation, and prior agreement search",
    specialistDecision: "Green - Pursue preliminary discussions",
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
    sourceDocumentText: `DOB Alt-1 Filing #12398402 | Filed Feb 2026 | Subject Parcel BBL: 1-00073-0001 | Zoning District: C4-6 | Lot Area: 22,500 sq ft | FAR: 3.4.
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
      { lot: "Pier 17 (Subject)", status: "Alteration Permit Only", covenant: "No transferable FAR created" },
      { lot: "Fulton St Waterfront", status: "Public Access Easement", covenant: "Strict height moratorium" },
      { lot: "South St Slip", status: "Maritime / Open Space", covenant: "Non-transferable parcel" }
    ],
    initialState: "Provisional - record review incomplete",
    finalDecision: "Stop this route",
    statusColor: "red",
    decisionNote: "Red means stop this route, not this property can never develop.",
    reviewer: "Reviewed by: Specialist - Group 38",
    aiSuggestion: "Provisional Flag - Alteration Filing Detected (Confidence: not stated)",
    specialistCheck: "Checked DOB Alt-1 Filing #12398402 text, BBL 1-00073-0001, and confirmed no CPC Special Permit or TDR instrument",
    specialistDecision: "Red - Stop this route",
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
    sourceDocumentText: `Adopted Zoning Text Amendment | Adopted Feb 2026 | Subject Parcel BBL: 1-00850-0012 | Zoning District: C6-4M | Lot Area: 12,200 sq ft | Base FAR: 10.0.
Adopted text amendment in C6-4M Historic District Boundary permits qualifying floor area transfers for eligible receiving sites subject to clean title and unencumbered zoning lot status.`,
    revealedDocumentText: `Zoning Lot Development Agreement (ZLDA) Liber 1988-P-0442 | Recorded Dec 1988 (Fictional agreement - demo only) | Subject Parcel BBL: 1-00850-0012 | Zoning District: C6-4M.
Grantor covenants for itself and successors that all unutilized development rights and floor area allowances appurtenant to Lot 12 are irrevocably dedicated to the southern contiguous parcel in perpetuity, precluding subsequent severances without joint consent.`,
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
    aiSuggestion: "Provisional Green, 82% confidence",
    specialistCheck: "Source passage, BBL 1-00850-0012 match, ACRIS pre-1990 microfilm prior agreement search",
    specialistDecision: "Amber, get specific additional evidence",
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

  // 1. BBL pattern: 1-01280-0014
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

  // 2. Zoning district: C5-3, C6-4.5, C4-6, C6-4M, etc.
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

  // 3. Lot area & FAR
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

  // 4. Document type
  const docTypeMatch = /(CPC Resolution[^\n|]*|DOB Alt-1 Filing[^\n|]*|Zoning Lot Development Agreement \(ZLDA\)[^\n|]*|Adopted Zoning Text Amendment)/i.exec(docText)
  fields.push({
    field: "Document Type",
    value: docTypeMatch ? docTypeMatch[0].trim() : null,
    passage: docTypeMatch ? docTypeMatch[0].trim() : null,
    startIndex: docTypeMatch ? docTypeMatch.index : -1,
    endIndex: docTypeMatch ? docTypeMatch.index + docTypeMatch[0].length : -1,
  })

  // 5. Document date
  const dateMatch = /(?:Adopted|Filed|Recorded)\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}/i.exec(docText)
  fields.push({
    field: "Document Date",
    value: dateMatch ? dateMatch[0] : null,
    passage: dateMatch ? dateMatch[0] : null,
    startIndex: dateMatch ? dateMatch.index : -1,
    endIndex: dateMatch ? dateMatch.index + dateMatch[0].length : -1,
  })

  // 6. Development-rights increase check (must NOT extract one if text explicitly says no enlargement/addition)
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

  // 7. Prior agreement keywords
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

  const handleResetFarCalc = () => {
    setCalcLotArea(15000)
    setCalcFar(12.0)
    setCalcBuilt(132000)
  }

  // Restore Decision Desk state from localStorage on mount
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

  // Persist Decision Desk state to localStorage whenever it changes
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

  // Current document text for this case (Case 3 switches to second document after Reveal)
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

  // Case 3 dynamic state: before reveal it looks provisional-green, after reveal it turns amber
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

  // Block Green if a material field is missing in an extraction run
  const greenBlockedByMissingField =
    currentStatus === "green" && currentExtraction?.hasMissingMaterialField

  return (
    <div className={`flex flex-col h-full w-full bg-[#0B1120] text-slate-200 overflow-y-auto font-sans ${classroomMode ? "text-[15px]" : ""}`}>
      {/* Classroom Mode Checklist */}
      {classroomMode && (
        <div className="px-6 py-2.5 bg-blue-950/60 border-b border-blue-500/40 text-blue-100 flex flex-wrap items-center gap-3 text-xs shrink-0">
          <span className="inline-flex items-center gap-1.5 font-black uppercase tracking-wider text-blue-300">
            <ClipboardList className="h-4 w-4" /> Classroom Checklist:
          </span>
          <span className="font-medium">
            1. Open site 5 minutes early. 2. Wait for map tiles. 3. Start on Decision Desk, Case 1. 4. Case 3 Reveal is the key moment. 5. If Wi-Fi fails, use the still images below.
          </span>
        </div>
      )}

      {/* Top Header & Context Framing */}
      <div className="px-6 pt-6 pb-5 border-b border-slate-800 bg-slate-950 print:hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <h1 className={`${classroomMode ? "text-2xl" : "text-xl"} font-black text-white tracking-tight uppercase flex items-center gap-2 flex-wrap`}>
                  Air Rights Decision Desk
                  <Badge variant="outline" className="border-blue-500/30 text-blue-400 text-[10px] uppercase font-bold py-0.5">
                    NYC Development-Site Practice
                  </Badge>
                </h1>
                <p className={`${classroomMode ? "text-sm" : "text-[12px]"} text-slate-400 mt-0.5`}>
                  Reviewed Advisory Desk • Preserving Cushman&apos;s information advantage through human judgement &amp; permissioned history.
                </p>
              </div>
            </div>
          </div>

          {/* Framing Quote Banner */}
          <div className={`bg-slate-900/90 border border-slate-800 rounded-lg p-3 max-w-xl ${classroomMode ? "text-xs" : "text-[11px]"} text-slate-300 leading-snug`}>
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
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 print:hidden">
        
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
              Tax Lot vs. Zoning Lot • Runtime parser &amp; verifiable citations
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pt-4 space-y-4 flex-1 text-xs">
            {/* LIVE EXTRACTION CONTROLS */}
            <div className="p-3 bg-blue-950/25 border border-blue-500/30 rounded-lg space-y-2.5">
              <p className="text-[10.5px] text-slate-300 leading-snug">
                Live extraction, run in your browser. Deterministic parser, no LLM call, no live API. It reads the document text shown here and extracts fields from it at runtime.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  onClick={handleRunLiveExtraction}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] gap-1.5 h-8"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Run Live Extraction
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowDocText(!showDocText)}
                  className="border-slate-700 text-slate-300 hover:bg-slate-800 text-[11px] font-semibold gap-1.5 h-8"
                >
                  {showDocText ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  {showDocText ? "Hide document text" : "Show document text"}
                </Button>
              </div>

              {/* Raw / Highlighted Document Text */}
              {showDocText && (
                <div className="p-2.5 bg-slate-950 border border-slate-800 rounded text-[10.5px] font-mono text-slate-300 leading-relaxed">
                  <div className="text-[9px] uppercase font-bold text-slate-500 mb-1">
                    Source Document Text ({activeDocumentText.length} chars)
                  </div>
                  <HighlightedDocumentText text={activeDocumentText} spans={highlightSpans} />
                </div>
              )}

              {/* Step-by-step timed log */}
              {currentExtraction && (
                <div className="space-y-2 pt-1">
                  <div className="p-2.5 bg-slate-950 border border-slate-800 rounded font-mono text-[10px] space-y-1 text-emerald-300">
                    {currentExtraction.logs.slice(0, visibleLogCount).map((line, i) => (
                      <div key={i} className="leading-snug">&gt; {line}</div>
                    ))}
                    {!isExtractionComplete && (
                      <div className="text-blue-400 animate-pulse">&gt; Running parser...</div>
                    )}
                  </div>

                  {/* 3-Column Extracted Fields Table */}
                  {isExtractionComplete && (
                    <div className="overflow-x-auto border border-slate-800 rounded bg-slate-950">
                      <table className="w-full text-left border-collapse text-[10px]">
                        <thead>
                          <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-400 uppercase">
                            <th className="p-1.5 font-bold">Field</th>
                            <th className="p-1.5 font-bold">Extracted Value</th>
                            <th className="p-1.5 font-bold">Source Passage</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentExtraction.fields.map((f, idx) => (
                            <tr key={idx} className="border-b border-slate-800/60 last:border-0">
                              <td className="p-1.5 font-semibold text-slate-300 align-top">{f.field}</td>
                              <td className={`p-1.5 align-top font-mono ${f.value ? "text-white" : "text-red-400 font-bold"}`}>
                                {f.value ?? "Not stated in this document"}
                              </td>
                              <td className="p-1.5 align-top text-slate-400 italic">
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
                  {isCase3Active && !isCase3Revealed
                    ? "Zoning Lot 12 (Tax Lots 11, 12, 13 - Pending)"
                    : activeCase.zoningLot}
                </span>
              </div>
              <p className="text-[10px] text-amber-400/90 font-medium italic pt-1 border-t border-slate-800/80">
                Notice: A BBL identifies a tax lot, not a zoning lot and not a right. Stored separately.
              </p>
            </div>

            {/* Arithmetic Formula with Mandatory Warning Note */}
            <div
              className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2.5"
              onKeyDown={(e) => {
                if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
                  e.stopPropagation()
                }
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {selectedCaseId === "case-1" ? "FAR Calculator (Starting Calculation)" : "Coded Starting Calculation"}
                </span>
                {selectedCaseId === "case-1" && (
                  <button
                    type="button"
                    onClick={handleResetFarCalc}
                    className="text-[10px] font-bold text-blue-400 hover:text-blue-300 underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              {selectedCaseId === "case-1" ? (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-3 gap-2 text-[10px]">
                    <div>
                      <label htmlFor="far-lot-area" className="text-slate-400 block mb-0.5 font-semibold">Lot Area</label>
                      <input
                        id="far-lot-area"
                        type="number"
                        min={0}
                        step={500}
                        value={calcLotArea}
                        onChange={(e) => setCalcLotArea(Math.max(0, Number(e.target.value) || 0))}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-mono text-[11px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="far-input" className="text-slate-400 block mb-0.5 font-semibold">FAR</label>
                      <input
                        id="far-input"
                        type="number"
                        min={0}
                        max={24}
                        step={0.5}
                        value={calcFar}
                        onChange={(e) => setCalcFar(Math.max(0, Math.min(24, Number(e.target.value) || 0)))}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-mono text-[11px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="far-built" className="text-slate-400 block mb-0.5 font-semibold">Built Sq Ft</label>
                      <input
                        id="far-built"
                        type="number"
                        min={0}
                        step={1000}
                        value={calcBuilt}
                        onChange={(e) => setCalcBuilt(Math.max(0, Number(e.target.value) || 0))}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-mono text-[11px]"
                      />
                    </div>
                  </div>

                  <div>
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
                    <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                      <span>FAR 0.0</span>
                      <span>Current: {calcFar.toFixed(1)}</span>
                      <span>FAR 24.0</span>
                    </div>
                  </div>

                  <div className="font-mono text-slate-200 text-[11px] bg-slate-900 p-2 rounded border border-slate-800 leading-relaxed">
                    {calcLotArea.toLocaleString()} × {calcFar.toFixed(1)} ={" "}
                    <span className="font-bold text-blue-400">{allowedSqFt.toLocaleString()} allowed</span>, minus{" "}
                    {calcBuilt.toLocaleString()} built ={" "}
                    <span className="font-bold text-emerald-400">{transferableSqFt.toLocaleString()} sq ft transferable</span>
                  </div>

                  {calcFar === 0 && (
                    <div className="p-2 rounded bg-amber-950/40 border border-amber-500/30 text-[10px] text-amber-300 leading-snug">
                      At FAR 0.0, maximum allowed zoning floor area is 0 sq ft — no transferable development rights exist under zero FAR (existing built area exceeds 0 allowed).
                    </div>
                  )}
                </div>
              ) : (
                <div className="font-mono text-slate-200 text-[11px] bg-slate-900 p-2 rounded border border-slate-800">
                  {activeCase.lotArea} × {activeCase.baseFar} FAR = <span className="font-bold text-blue-400">{activeCase.sqFt}</span>
                </div>
              )}

              <p className="text-[10px] text-slate-400 italic font-medium leading-relaxed">
                *{activeCase.calcNote}
              </p>
            </div>

            {/* Source Document Citation & Highlighted Passage */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Source Citation</span>
                <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                  {isCase3Active && !isCase3Revealed ? "Adopted Feb 2026" : (isCase3Active ? "Recorded Dec 1988" : activeCase.evidenceDate)}
                </span>
              </div>
              <p className="font-semibold text-slate-200 text-[11px] leading-tight">
                {isCase3Active && !isCase3Revealed
                  ? "Adopted Zoning Text Amendment (C6-4M Historic District Boundary)"
                  : (isCase3Active ? "1988 ZLDA, Liber 1988-P-0442 (Fictional agreement - demo only)" : activeCase.evidenceDoc)}
              </p>
              <div className="text-[9px] text-slate-500 font-mono">
                Version: {isCase3Active && !isCase3Revealed ? "NYC DCP Certified Text Amendment" : activeCase.evidenceVersion}
              </div>

              <div className="p-3 bg-blue-950/30 border border-blue-500/20 rounded-lg text-slate-300 text-[11px] leading-relaxed relative">
                <div className="absolute top-1 right-2 text-[9px] font-bold text-blue-400 uppercase tracking-tighter">
                  Source Passage
                </div>
                <p className="italic pt-2">
                  &ldquo;{isCase3Active && !isCase3Revealed
                    ? "Adopted text amendment in C6-4M Historic District Boundary permits qualifying floor area transfers for eligible receiving sites subject to clean title and unencumbered zoning lot status."
                    : activeCase.evidencePassage}&rdquo;
                </p>
              </div>

              {isCase3Active && isCase3Revealed && (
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
                      "Chain of title shows 1988 conveyance was never extinguished or subordinated",
                    ]
                  : activeCase.missingRecordsChecklist
                ).map((item, i) => (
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

          <CardContent className="pt-4 space-y-4 flex-1 text-xs">
            <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Lot Boundary Analysis</span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {isCase3Active && !isCase3Revealed
                  ? "Prior agreement search: not yet run. Contiguous lot boundaries pending ACRIS verification."
                  : isCase3Active && isCase3Revealed
                  ? "Prior transfer and restrictive covenant overlap (1988 ZLDA, Liber 1988-P-0442) prevents clean conveyance."
                  : activeCase.relationshipsSummary}
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Contiguous Assemblage Chain</span>
              <div className="space-y-2">
                {(isCase3Active && !isCase3Revealed
                  ? [
                      { lot: "Tax Lot 12 (Subject)", status: "Pending", covenant: "Prior agreement search: not yet run" },
                      { lot: "Tax Lot 11 (South)", status: "Contiguous Parcel", covenant: "Pending" },
                      { lot: "Tax Lot 13 (North)", status: "Landmark Frontage", covenant: "Pending" },
                    ]
                  : isCase3Active && isCase3Revealed
                  ? [
                      { lot: "Tax Lot 12 (Subject)", status: "Encumbered by 1988 ZLDA", covenant: "1988 ZLDA, Liber 1988-P-0442" },
                      { lot: "Tax Lot 11 (South)", status: "Beneficiary Parcel", covenant: "Holds exclusive floor area rights" },
                      { lot: "Tax Lot 13 (North)", status: "Landmark Frontage", covenant: "Restricted light/air easement" },
                    ]
                  : activeCase.adjacentLots
                ).map((lot, idx) => (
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

            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Legal &amp; Regulatory Finding</span>
              <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                {isCase3Active && !isCase3Revealed
                  ? "Pending: Pre-1990 zoning lot consolidation and prior agreement search not yet completed."
                  : isCase3Active && isCase3Revealed
                  ? "Unresolved boundary encumbrance under 1988 ZLDA, Liber 1988-P-0442. Excess floor area cannot be severed without all parties to the original ZLDA executing a cancellation agreement."
                  : activeCase.relationshipsDetail}
              </p>
            </div>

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

          <CardContent className="pt-4 space-y-4 flex-1 text-xs">
            {/* Decision Status Badge / Box */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Decision State</span>
              
              {greenBlockedByMissingField ? (
                <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-500/50 text-amber-300 space-y-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-400" />
                    <span className="text-sm font-black uppercase tracking-tight">Blocked: Missing Material Field</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-amber-200/90 font-medium">
                    Green is not allowed when a material extraction field is missing.
                  </p>
                </div>
              ) : (
                <>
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
                        Automated data extraction preliminary stage. No dollar unlock is released until specialist review is complete.
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Case 3 Trigger Button */}
            {isCase3Active && (
              <div className="p-3 bg-amber-950/30 border border-amber-500/40 rounded-xl space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 block">
                  Interactive Class Trigger
                </span>
                <p className="text-[11px] text-slate-300">
                  {isCase3Revealed
                    ? "1988 ZLDA, Liber 1988-P-0442 uncovered in ACRIS archive:"
                    : "Click to run prior agreement search in ACRIS archive:"}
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

            {/* AI vs Specialist Audit Trail */}
            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="h-3 w-3" /> AI vs. Specialist Audit Trail
                </span>
              </div>
              <p className="text-[10px] text-slate-400 italic border-b border-slate-800 pb-1.5">
                AI suggests, specialist decides. No Green is released without specialist review.
              </p>
              <ol className="space-y-1.5 text-[10.5px] font-mono">
                <li className="text-slate-300">
                  <span className="text-slate-500">[10:14:02]</span> AI suggested: {activeCase.aiSuggestion}
                </li>
                {isCase3Active && isCase3Revealed ? (
                  <>
                    <li className="text-amber-300 font-semibold">
                      <span className="text-slate-500">[10:14:48]</span> Specialist found: prior agreement, 1988 ZLDA
                    </li>
                    <li className="text-amber-400 font-bold">
                      <span className="text-slate-500">[10:15:10]</span> Specialist decided: Amber, get specific additional evidence
                    </li>
                    <li className="text-slate-400 italic">
                      Internal provisional estimate: $38.0M, not released, not a valuation, pending evidence.
                    </li>
                  </>
                ) : (
                  <>
                    <li className="text-slate-300">
                      <span className="text-slate-500">[10:14:48]</span> Specialist checked: {activeCase.specialistCheck}
                    </li>
                    <li className="text-white font-semibold">
                      <span className="text-slate-500">[10:15:10]</span> Specialist decided: {isCase3Active ? "Provisional - awaiting prior agreement search" : activeCase.specialistDecision}
                    </li>
                  </>
                )}
                <li className="text-blue-300 font-semibold pt-1 border-t border-slate-800/80">
                  <span className="text-slate-500">[10:15:12]</span> {activeCase.reviewer}
                </li>
              </ol>
            </div>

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
                {(isCase3Active && !isCase3Revealed
                  ? [
                      { text: "Run prior agreement search in ACRIS pre-1990 archive", done: false },
                      { text: "Confirm receiving-site structural and light/air boundary constraints", done: false },
                      { text: "Order commercial title search and comprehensive survey inspection", done: false },
                    ]
                  : activeCase.nextActions
                ).map((action, i) => (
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

          <CardContent className="pt-4 space-y-4 flex-1 text-xs">
            {/* Conditional 3D Massing Illustration */}
            <div className="relative rounded-xl border border-slate-800 bg-slate-950 p-4 overflow-hidden flex flex-col items-center justify-center min-h-[160px]">
              <div className="absolute top-2 left-3 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                Conditional illustration - not an approved design
              </div>

              <div className="mt-4 flex items-end justify-center gap-3">
                <div className="w-14 h-24 bg-slate-700 rounded-t border-t border-x border-slate-500 flex flex-col justify-end p-1">
                  <span className="text-[8px] font-mono text-center text-slate-300">Existing Base</span>
                </div>

                <div 
                  className={`w-14 rounded-t border-t border-x flex flex-col justify-center items-center transition-all duration-500 ${
                    currentStatus === "green" 
                      ? "h-36 bg-emerald-500/30 border-emerald-400 text-emerald-300"
                      : currentStatus === "red"
                      ? "h-36 bg-slate-800/20 border-slate-700 text-slate-600 opacity-40 line-through"
                      : currentStatus === "amber"
                      ? "h-36 bg-amber-500/30 border-amber-400 text-amber-300 animate-pulse"
                      : "h-36 bg-slate-700/40 border-slate-500 text-slate-300"
                  }`}
                >
                  <span className="text-[9px] font-black text-center uppercase tracking-tighter px-1">
                    {currentStatus === "green" && "+FAR Bonus"}
                    {currentStatus === "red" && "Blocked"}
                    {currentStatus === "amber" && "Pending Check"}
                    {currentStatus === "provisional-green" && "Provisional"}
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
                  <div className="text-center space-y-0.5">
                    <span className="text-sm font-black text-amber-400 uppercase tracking-tight block">
                      WITHHELD - PENDING EVIDENCE
                    </span>
                    <span className="text-[10px] text-slate-400 italic block">
                      No dollar unlock is released until evidence is captured
                    </span>
                  </div>
                )}
                {currentStatus === "provisional-green" && (
                  <div className="text-center space-y-1">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-tight block">
                      PROVISIONAL - NO DOLLAR UNLOCK RELEASED
                    </span>
                  </div>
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

      {/* ================= BACKUP STILLS SECTION (OFFLINE CLASSROOM BACKUP) ================= */}
      <div className="px-6 pb-8 pt-2">
        <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider text-white">
                Backup stills (In-App Classroom Fallback)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Self-contained 4-panel snapshots of all 3 cases if classroom Wi-Fi fails.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => window.print()}
              className="border-slate-700 text-slate-200 hover:bg-slate-800 text-xs font-bold gap-1.5 shrink-0 print:hidden"
            >
              <Printer className="h-3.5 w-3.5" />
              Download stills (Print to PDF)
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Still 1 */}
            <div
              onClick={() => handleCaseChange("case-1")}
              className="rounded-lg border border-emerald-500/30 bg-slate-900/90 p-4 space-y-2.5 cursor-pointer hover:border-emerald-400 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-emerald-400 uppercase">Case 1 - Green, $45M</span>
                <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[9px]">STILL 1</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">1. Evidence</span>
                  <span className="text-slate-200">BBL 1-01280-0014 • C5-3 • CPC Res.</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">2. Relationships</span>
                  <span className="text-slate-200">Contiguous Lots 14-16 • Clear</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">3. Decision</span>
                  <span className="text-emerald-400 font-bold">Pursue preliminary discussions</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">4. Visualization</span>
                  <span className="text-emerald-400 font-bold">+180k sq ft • $45.0M</span>
                </div>
              </div>
            </div>

            {/* Still 2 */}
            <div
              onClick={() => handleCaseChange("case-2")}
              className="rounded-lg border border-red-500/30 bg-slate-900/90 p-4 space-y-2.5 cursor-pointer hover:border-red-400 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-red-400 uppercase">Case 2 - Red, $0</span>
                <Badge className="bg-red-500/15 text-red-300 border-red-500/30 text-[9px]">STILL 2</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">1. Evidence</span>
                  <span className="text-slate-200">BBL 1-00073-0001 • DOB Alt-1</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">2. Relationships</span>
                  <span className="text-slate-200">Alteration does not create TDR</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">3. Decision</span>
                  <span className="text-red-400 font-bold">Stop this route</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">4. Visualization</span>
                  <span className="text-red-400 font-bold">$0 (Corrected from $22.5M)</span>
                </div>
              </div>
            </div>

            {/* Still 3 */}
            <div
              onClick={() => {
                setSelectedCaseId("case-3")
                setIsCase3Revealed(true)
              }}
              className="rounded-lg border border-amber-500/30 bg-slate-900/90 p-4 space-y-2.5 cursor-pointer hover:border-amber-400 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-amber-400 uppercase">Case 3 - Amber, Withheld</span>
                <Badge className="bg-amber-500/15 text-amber-300 border-amber-500/30 text-[9px]">STILL 3</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">1. Evidence</span>
                  <span className="text-slate-200">
                    {isCase3Revealed
                      ? "BBL 1-00850-0012 • 1988 ZLDA, Liber 1988-P-0442"
                      : "BBL 1-00850-0012 • Prior agreement search: not yet run"}
                  </span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">2. Relationships</span>
                  <span className="text-slate-200">
                    {isCase3Revealed
                      ? "1988 ZLDA, Liber 1988-P-0442 (Unresolved)"
                      : "Pending"}
                  </span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">3. Decision</span>
                  <span className="text-amber-400 font-bold">Route to specialist</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 font-bold block uppercase">4. Visualization</span>
                  <span className="text-amber-400 font-bold">Withheld - pending evidence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
