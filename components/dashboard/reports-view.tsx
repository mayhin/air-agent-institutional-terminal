"use client"

import React, { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Eye, TrendingUp, Calendar, Search, BarChart3 } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts"

const SAVED_REPORTS = [
  { 
    id: "ALPHA-01", 
    title: "Alpha One-Pager: LIC Core Underwriting", 
    date: "Feb 2026 - Demo snapshot", 
    status: "Final", 
    impact: "Net profit: +$22.5M",
    numericImpact: 22.5,
    path: "/downloads/alpha-one-pager.pdf",
    downloadFilename: "alpha-one-pager.pdf",
    summary: "Executive underwriting one-pager for Long Island City Block 100 (Total site value: $109M; Transfer value: +$12.0M; Simulator delta: $114.00M). Models $315/BSF transfer basis, $850/BSF development cost, 4.75% exit cap, and 50/50 JV split yielding $67.5M gross value, $22.5M net profit, 68.4% ROI, and 34.1% IRR.",
    stats: { "Transfer Price": "$315/BSF", "Net Profit": "$22.5M", "Project IRR": "34.1%" }
  },
  { 
    id: "REP-001", 
    title: "Long Island City Core Analysis", 
    date: "Feb 2026 - Demo snapshot", 
    status: "Final", 
    impact: "Transfer value: +$12.0M",
    numericImpact: 12.0,
    path: "/downloads/REP-001.pdf",
    downloadFilename: "REP-001_Analysis.pdf",
    summary: "Proposed C6-4 to C6-5 rezoning in Court Square (Block 100, Total site value: $109M). Transfer calculation: 32,010 sq ft x $375 / BSF spread = +$12.0M transfer value ($285/BSF acquisition, $660/BSF exit forecast).",
    stats: { "FAR Delta": "+3.0", "Spread": "$375/BSF", "Transfer Value": "+$12.0M" }
  },
  { 
    id: "REP-002", 
    title: "West Chelsea Block 695 Transfer", 
    date: "Feb 2026 - Demo snapshot", 
    status: "Draft", 
    impact: "Capital gain: +$1.78M",
    numericImpact: 1.78,
    path: "/downloads/REP-002.pdf",
    downloadFilename: "REP-002_Analysis.pdf",
    summary: "Special West Chelsea District 18,500 sq ft TDR transfer. Resale value: $8,252,000 (~$446/BSF) minus $6,475,000 acquisition ($350/BSF) = Total Capital Gain (Unlock): $1,777,000.",
    stats: { "Resale Value": "$8.25M", "Acquisition": "$6.48M", "Capital Gain": "$1.78M" }
  },
  { 
    id: "REP-003", 
    title: "Midtown East Zoning Pivot", 
    date: "Feb 2026 - Demo snapshot", 
    status: "Final", 
    impact: "Transfer unlock: +$15.5M",
    numericImpact: 15.5,
    path: "/downloads/REP-003.pdf",
    downloadFilename: "REP-003_Analysis.pdf",
    summary: "Institutional-scale play centered on a scheduled CB6 hearing for C5-3 to C5-5 upgrade at 650 3rd Ave (Single-site base value: $186.0M). Unlocks a landmark height variance for 140,000 sq ft of scarce TDR volume.",
    stats: { "TDR Cap": "140k BSF", "Site Base Value": "$186.0M", "Target FAR": "18.0+" }
  },
]

const REPORT_CHART_DATA = [
  { name: "LIC Core (Transfer)", value: 12.0, label: "Transfer value: +$12.0M", fill: "#3b82f6" },
  { name: "West Chelsea (Gain)", value: 1.78, label: "Capital gain: +$1.78M", fill: "#10b981" },
  { name: "Midtown East (Unlock)", value: 15.5, label: "Transfer unlock: +$15.5M", fill: "#8b5cf6" },
]

export function ReportsView() {
  const [selectedReport, setSelectedReport] = useState<typeof SAVED_REPORTS[0] | null>(null)
  const [searchFilter, setSearchFilter] = useState("")

  const filteredReports = SAVED_REPORTS.filter(r => 
    r.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
    r.id.toLowerCase().includes(searchFilter.toLowerCase())
  )

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto font-sans bg-[#0F172A] min-h-full text-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-black tracking-tight text-white uppercase">Cushman Document Library</h2>
            <Badge variant="outline" className="border-blue-500/30 text-blue-400 text-[10px] uppercase font-bold">
              NYC Development-Site Practice
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            Reviewed institutional memoranda and air rights underwriting packets • Feb 2026 demo snapshot.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input 
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search reports..." 
              className="pl-9 w-60 bg-slate-900 border-slate-700 text-white text-xs"
            />
          </div>
          
          <a href="/downloads/REP-004.pdf" download="REP-004_Export_Package.pdf">
            <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2 text-xs font-bold shadow-lg shadow-blue-900/30">
              <Download className="h-4 w-4" /> Export All
            </Button>
          </a>
        </div>
      </div>

      {/* RECHARTS COMPARISON CHART FOR REPORTS */}
      <Card className="bg-slate-900/90 border-slate-800 shadow-xl overflow-hidden">
        <CardContent className="p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-blue-400" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Projected Value Unlock by Submarket ($M)
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              Cumulative Report Unlock: <span className="font-bold text-emerald-400 font-mono">+$29.28M</span>
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REPORT_CHART_DATA} margin={{ top: 16, right: 24, left: 10, bottom: 12 }}>
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 'bold' }} 
                  tickMargin={8}
                />
                <YAxis 
                  width={48}
                  tick={{ fill: '#94a3b8', fontSize: 10 }} 
                  tickMargin={6}
                  unit="M" 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', fontSize: '11px' }}
                  formatter={(val: any, _name: any, item: any) => [item.payload.label, "Projected Unlock"]}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {REPORT_CHART_DATA.map((entry, index) => (
                    <Cell key={`report-cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* REPORTS LIST */}
      <div className="grid grid-cols-1 gap-4">
        {filteredReports.map((report) => (
          <Card key={report.id} className="bg-slate-900 border-slate-800 hover:border-blue-500/50 transition-colors group">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20 shrink-0">
                    <FileText className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                        {report.title}
                      </h3>
                      <Badge variant="outline" className="text-[10px] border-slate-700 text-slate-400 uppercase font-mono">
                        {report.id}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-xs text-slate-400">
                      <span className="flex items-center gap-1 font-medium text-amber-400/90">
                        <Calendar className="h-3.5 w-3.5" /> {report.date}
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-emerald-400">
                        <TrendingUp className="h-3.5 w-3.5" /> {report.impact} Potential
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <div className="text-right mr-2 hidden sm:block">
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Status</p>
                    <Badge className={report.status === 'Final' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}>
                      {report.status}
                    </Badge>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-slate-700 text-slate-300 hover:bg-slate-800 gap-1.5 text-xs font-bold"
                    onClick={() => setSelectedReport(report)}
                  >
                    <Eye className="h-3.5 w-3.5" /> View
                  </Button>
                  
                  <a href={report.path} download={report.downloadFilename}>
                    <Button variant="outline" size="sm" className="border-slate-700 text-slate-200 hover:bg-slate-800 gap-1.5 text-xs font-bold">
                      <Download className="h-3.5 w-3.5" /> Download PDF
                    </Button>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* REPORT VIEW DIALOG */}
      <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
        <DialogContent className="sm:max-w-[540px] bg-[#0F172A] border-slate-700 text-slate-200 shadow-2xl">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded bg-blue-500/20 flex items-center justify-center border border-blue-500/30 shrink-0">
                <FileText className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <DialogTitle className="text-lg font-bold text-white">{selectedReport?.title}</DialogTitle>
                <DialogDescription className="text-slate-400 text-xs italic">
                  Cushman Decision Desk Underwriting • Ref: {selectedReport?.id} • {selectedReport?.date}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-6 py-3 text-xs">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-2">
                Executive Memorandum Summary
              </h4>
              <p className="text-sm leading-relaxed text-slate-300">
                {selectedReport?.summary}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 border-y border-slate-800 py-3">
              {selectedReport && Object.entries(selectedReport.stats).map(([key, value]) => (
                <div key={key}>
                  <p className="text-[9px] font-bold uppercase text-slate-500 tracking-tighter mb-1">{key}</p>
                  <p className="text-sm font-mono font-bold text-white">{value}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
               <div className="flex flex-col">
                  <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">Projected Unlock</span>
                  <span className="text-lg font-black text-emerald-400 font-mono">{selectedReport?.impact}</span>
               </div>
               <a href={selectedReport?.path} target="_blank" rel="noopener noreferrer">
                  <Button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-6 shadow-lg shadow-blue-900/30">
                    OPEN FULL PDF
                  </Button>
               </a>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}