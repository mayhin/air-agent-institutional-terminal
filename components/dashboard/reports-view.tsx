"use client"

import React, { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Eye, TrendingUp, Calendar, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

const SAVED_REPORTS = [
  { 
    id: "REP-001", 
    title: "Long Island City Core Analysis", 
    date: "Feb 16, 2026", 
    status: "Final", 
    impact: "+$12.0M",
    path: "/downloads/REP-001.pdf",
    summary: "Algorithmic detection of a proposed C6-4 to C6-5 rezoning in the Court Square sub-district. Positioned for a 32,010 sq ft density expansion (+3.0 FAR delta). [cite: 2, 6, 17, 18]",
    stats: { "FAR Delta": "+3.0", "Acquisition": "$285/BSF", "Exit Forecast": "$450/BSF" }
  },
  { 
    id: "REP-002", 
    title: "West Chelsea Block 695 Transfer", 
    date: "Feb 14, 2026", 
    status: "Draft", 
    impact: "+$8.2M",
    path: "/downloads/REP-002.pdf",
    summary: "Active regulatory arbitrage leveraging Special West Chelsea District provisions. Facilitates an 18,500 sq ft TDR injection to pivot from light industrial to luxury residential. [cite: 58, 62, 74, 75]",
    stats: { "Transfer Vol": "18.5k BSF", "Avg Comp": "$392/BSF", "Type": "TDR" }
  },
  { 
    id: "REP-003", 
    title: "Midtown East Zoning Pivot", 
    date: "Feb 12, 2026", 
    status: "Final", 
    impact: "+$15.5M",
    path: "/downloads/REP-003.pdf",
    summary: "Institutional-scale play centered on a scheduled CB6 hearing for C5-3 to C5-5 upgrade. Unlocks a landmark height variance for 140,000 sq ft of scarce TDR volume.",
    stats: { "TDR Cap": "140k BSF", "Base Value": "$345M", "Target FAR": "18.0+" }
  },
]

export function ReportsView() {
  const [selectedReport, setSelectedReport] = useState<typeof SAVED_REPORTS[0] | null>(null)

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto font-sans bg-[#0F172A] min-h-full text-slate-200">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Document Library</h2>
          <p className="text-sm text-slate-400 mt-1 font-medium">Manage and export AI-generated investment memorandums.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input 
              placeholder="Search reports..." 
              className="pl-9 w-64 bg-slate-900 border-slate-700 text-white"
            />
          </div>
          
          <a href="/downloads/REP-004.pdf" download="REP-004_Export_Package.pdf">
            <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
              <Download className="h-4 w-4" /> Export All
            </Button>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {SAVED_REPORTS.map((report) => (
          <Card key={report.id} className="bg-slate-900 border-slate-800 hover:border-blue-500/50 transition-colors group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                    <FileText className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white">{report.title}</h3>
                      <Badge variant="outline" className="text-[10px] border-slate-700 text-slate-400 uppercase">
                        {report.id}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {report.date}</span>
                      <span className="flex items-center gap-1"><TrendingUp className="h-3.5 w-3.5" /> {report.impact} Potential</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right mr-4">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</p>
                    <Badge className={report.status === 'Final' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}>
                      {report.status}
                    </Badge>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-slate-700 text-slate-300 hover:bg-slate-800 gap-2"
                    onClick={() => setSelectedReport(report)}
                  >
                    <Eye className="h-4 w-4" /> View
                  </Button>
                  
                  <a href={report.path} download={`${report.id}_Analysis.pdf`}>
                    <Button variant="outline" size="sm" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                      <Download className="h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
        <DialogContent className="sm:max-w-[500px] bg-[#0F172A] border-slate-700 text-slate-200 shadow-2xl">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                <FileText className="h-6 w-6 text-blue-500" />
              </div>
              <DialogTitle className="text-xl font-bold text-white">{selectedReport?.title}</DialogTitle>
            </div>
            <DialogDescription className="text-slate-400 text-xs italic">
              Institutional Intelligence Framework • Ref: {selectedReport?.id}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-2">Intelligence Summary</h4>
              <p className="text-sm leading-relaxed text-slate-300">
                {selectedReport?.summary}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 border-y border-slate-800 py-4">
              {selectedReport && Object.entries(selectedReport.stats).map(([key, value]) => (
                <div key={key}>
                  <p className="text-[9px] font-bold uppercase text-slate-500 tracking-tighter mb-1">{key}</p>
                  <p className="text-sm font-mono font-bold text-white">{value}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
               <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Projected Unlock</span>
                  <span className="text-lg font-black text-emerald-400">{selectedReport?.impact}</span>
               </div>
               <a href={selectedReport?.path} target="_blank" rel="noopener noreferrer">
                  <Button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-6">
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