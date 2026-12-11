"use client"

import React, { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Eye, Calendar, Search, BarChart3, ExternalLink } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
  CartesianGrid,
} from "recharts"

const SAVED_REPORTS = [
  {
    id: "ALPHA-01",
    pill: "CASE 1 / ALPHA",
    title: "Alpha One-Pager: 200 Park Avenue (Case 1)",
    date: "Feb 2026 • Group 38",
    status: "Ready",
    impact: "Subject value $45.0M ($938/BSF)",
    shortImpact: "Subject value $45.0M",
    path: "/downloads/alpha-one-pager.pdf",
    downloadFilename: "alpha-one-pager.pdf",
    summary:
      "Case 1 reconciled underwriting for 200 Park Avenue (BBL 1-01280-0014, C5-3, Max FAR 12.0): 15,000 sq ft lot × 12.0 = 180,000 allowed − 132,000 built = 48,000 sq ft transferable × $938/BSF = $45.0M.",
  },
  {
    id: "REP-001",
    pill: "REP-001",
    title: "Long Island City Site 2 Analysis",
    date: "Feb 2026 • Group 38",
    status: "Ready",
    impact: "Spread gain +$12.0M (REP-001)",
    shortImpact: "Spread gain +$12.0M",
    path: "/downloads/REP-001.pdf",
    downloadFilename: "REP-001_Analysis.pdf",
    summary:
      "REP-001, Long Island City site (separate from Case 1 $45.0M and Case 2 $0): 32,010 sq ft × $375 per BSF spread = +$12.0M gain.",
  },
  {
    id: "REP-002",
    pill: "REP-002",
    title: "West Chelsea Block 695 Transfer",
    date: "Feb 2026 • Group 38",
    status: "Ready",
    impact: "Capital gain $1,777,000",
    shortImpact: "Capital gain $1,777,000",
    path: "/downloads/REP-002.pdf",
    downloadFilename: "REP-002_Analysis.pdf",
    summary:
      "Special West Chelsea 18,500 sq ft TDR transfer (separate from Case 3). Resale value $8,252,000 minus $6,475,000 acquisition = $1,777,000 capital gain.",
  },
  {
    id: "REP-003",
    pill: "REP-003",
    title: "200 Park Avenue — Case 1 Packet",
    date: "Feb 2026 • Group 38",
    status: "Ready",
    impact: "Subject value $45.0M ($938/BSF)",
    shortImpact: "Subject value $45.0M",
    path: "/downloads/REP-003.pdf",
    downloadFilename: "REP-003_Analysis.pdf",
    summary:
      "Case 1, 200 Park Avenue (BBL 1-01280-0014, C5-3, Zoning Max FAR 12.0). Transfers 48,000 sq ft @ $938/BSF implied = $45.0M decision value.",
  },
]

const REPORT_CHART_DATA = [
  { name: "Alpha (Case 1)", value: 45.0, label: "$45.0M", fill: "#059669" },
  { name: "REP-001 (LIC)", value: 12.0, label: "$12.0M", fill: "#10B981" },
  { name: "REP-002 (Chelsea)", value: 1.78, label: "$1.78M", fill: "#D97706" },
  { name: "REP-003 (200 Park)", value: 45.0, label: "$45.0M", fill: "#0284C7" },
]

export function ReportsView() {
  const [selectedReport, setSelectedReport] = useState<(typeof SAVED_REPORTS)[0] | null>(null)
  const [searchFilter, setSearchFilter] = useState("")

  const filteredReports = SAVED_REPORTS.filter(
    (r) =>
      r.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      r.id.toLowerCase().includes(searchFilter.toLowerCase()) ||
      r.pill.toLowerCase().includes(searchFilter.toLowerCase())
  )

  return (
    <div className="p-6 space-y-5 max-w-6xl mx-auto font-sans text-slate-900">
      {/* Header: Title on one line, Search + Export Materials aligned on right */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#A7F3D0] pb-4">
        <h1 className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap">
          Reports / Exportable desk materials
        </h1>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#065F46]" strokeWidth={1.75} />
            <Input
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search reports..."
              className="pl-9 h-9 w-56 bg-[#F0FDF4] border-[#A7F3D0] text-slate-900 placeholder:text-[#065F46]/60 text-xs focus-visible:ring-emerald-500"
            />
          </div>
          <a href="/downloads/REP-001.pdf" download="Cushman_Desk_Materials_REP001.pdf">
            <Button className="h-9 bg-emerald-600 hover:bg-emerald-700 text-white gap-2 text-xs font-semibold cursor-pointer whitespace-nowrap">
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} /> Export Materials
            </Button>
          </a>
        </div>
      </div>

      {/* Chart: COMBINED VALUE ACROSS CASES ($M) with value labels on bars */}
      <Card className="bg-[#F8FFFC] border-[#A7F3D0] shadow-xs overflow-hidden">
        <div className="px-5 py-3 bg-[#ECFDF5] border-b border-[#A7F3D0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
            <h2 className="text-xs font-semibold text-[#065F46] uppercase tracking-wider">
              VALUE BY CASE ($M)
            </h2>
          </div>
          <span className="text-xs text-[#065F46]/80">
            Feb 2026 Demo Snapshot • Distinct site &amp; transfer metrics shown separately
          </span>
        </div>
        <CardContent className="p-5 space-y-3">

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REPORT_CHART_DATA} margin={{ top: 24, right: 16, left: 6, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fill: "#334155", fontSize: 11 }} tickMargin={6} axisLine={{ stroke: "#CBD5E1" }} tickLine={false} />
                <YAxis width={46} tick={{ fill: "#64748B", fontSize: 10 }} unit="M" domain={[0, 50]} ticks={[0, 10, 20, 30, 40, 50]} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    borderColor: "#E2E8F0",
                    color: "#0F172A",
                    fontSize: "12px",
                    borderRadius: "6px",
                  }}
                  formatter={(_val: unknown, _name: unknown, item: { payload?: { label?: string } }) => [
                    item?.payload?.label ?? "",
                    "Value",
                  ]}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} minPointSize={10}>
                  {REPORT_CHART_DATA.map((entry, index) => (
                    <Cell key={`report-cell-${index}`} fill={entry.fill} />
                  ))}
                  <LabelList dataKey="label" position="top" fill="#0F172A" fontSize={11} fontWeight={600} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Equal-height PDF Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {filteredReports.map((report) => (
          <Card
            key={report.id}
            className="h-full bg-[#F8FFFC] border-[#A7F3D0] hover:border-[#059669] transition-colors flex flex-col shadow-xs overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-[#ECFDF5] border-b border-[#A7F3D0] flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div className="h-10 w-10 rounded-md bg-[#D1FAE5] border border-[#A7F3D0] flex items-center justify-center shrink-0 mt-0.5">
                  <FileText className="h-5 w-5 text-[#065F46]" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                    {report.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <Badge variant="outline" className="text-[10px] border-[#A7F3D0] bg-white text-[#065F46] font-mono">
                      {report.pill}
                    </Badge>
                    <span className="text-xs text-[#065F46]/80 flex items-center gap-1 whitespace-nowrap">
                      <Calendar className="h-3 w-3" strokeWidth={1.75} /> {report.date}
                    </span>
                  </div>
                </div>
              </div>

              <Badge className="bg-[#D1FAE5] text-[#065F46] border border-[#A7F3D0] text-[10px] shrink-0">
                {report.status}
              </Badge>
            </div>

            <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
              <p className="text-xs text-slate-700 leading-relaxed">{report.summary}</p>

              <div className="pt-3 border-t border-[#A7F3D0]/60 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#065F46] whitespace-nowrap">
                  {report.impact}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedReport(report)}
                    className="h-8 border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5] gap-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" strokeWidth={1.75} /> View
                  </Button>
                  <a href={report.path} download={report.downloadFilename}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5] gap-1.5 text-xs font-semibold cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" strokeWidth={1.75} /> Download
                    </Button>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Native PDF Viewer Modal (fits 100% page width, no Drive chrome, no clipping) */}
      <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
        <DialogContent className="sm:max-w-[880px] max-h-[90vh] bg-white border-[#A7F3D0] text-slate-900">
          <DialogHeader className="border-b border-[#A7F3D0] pb-3">
            <div className="flex flex-wrap items-center justify-between gap-3 pr-6">
              <div>
                <DialogTitle className="text-base font-bold text-slate-900">{selectedReport?.title}</DialogTitle>
                <DialogDescription className="text-xs text-[#065F46] mt-0.5 font-sans">
                  {selectedReport?.pill} • {selectedReport?.date} • {selectedReport?.shortImpact}
                </DialogDescription>
              </div>
              {selectedReport && (
                <div className="flex items-center gap-2">
                  <a href={selectedReport.path} download={selectedReport.downloadFilename}>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5] text-xs font-semibold gap-1.5 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Download
                    </Button>
                  </a>
                  <a href={selectedReport.path} target="_blank" rel="noopener noreferrer">
                    <Button
                      size="sm"
                      className="bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold gap-1.5 cursor-pointer"
                    >
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                      OPEN FULL PDF
                    </Button>
                  </a>
                </div>
              )}
            </div>
          </DialogHeader>

          {selectedReport && (
            <div className="pt-2">
              <object
                data={`${selectedReport.path}#view=FitH&navpanes=0`}
                type="application/pdf"
                aria-label={selectedReport.title}
                className="w-full h-[65vh] max-h-[600px] rounded border border-[#A7F3D0] bg-white"
              >
                <p className="p-4 text-xs text-slate-700">
                  PDF preview unavailable in this browser.{" "}
                  <a href={selectedReport.path} download={selectedReport.downloadFilename} className="text-[#059669] underline font-semibold">
                    Download {selectedReport.downloadFilename}
                  </a>
                </p>
              </object>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
