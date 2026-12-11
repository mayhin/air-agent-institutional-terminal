"use client"

import {
  DollarSign,
  Maximize2,
  Layers,
  Building2,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const kpis = [
  {
    label: "Potential Value Unlock",
    value: "$45.0M",
    icon: DollarSign,
    targetView: "decision-desk",
  },
  {
    label: "Transferable Floor Area",
    value: "48,000 sq ft",
    icon: Maximize2,
    targetView: "decision-desk",
  },
  {
    label: "Max FAR (C5-3)",
    value: "12.0",
    icon: Layers,
    targetView: "zoning-map",
  },
  {
    label: "Active Sites",
    value: "3",
    icon: Building2,
    targetView: "portfolio",
  },
]

export function KpiCards({ onCardClick }: { onCardClick?: (viewId: string) => void }) {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 items-stretch">
      {kpis.map((kpi) => (
        <button
          type="button"
          key={kpi.label}
          onClick={() => onCardClick?.(kpi.targetView)}
          className="text-left h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
        >
          <Card className="h-full bg-slate-900 border-slate-800 hover:border-blue-500/50 transition-colors">
            <CardContent className="p-3.5 flex items-center justify-between gap-2.5 h-full">
              <div className="flex flex-col justify-between gap-1.5 min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 whitespace-nowrap">
                  {kpi.label}
                </span>
                <span className="text-xl font-bold font-mono tracking-tight text-slate-100 leading-none whitespace-nowrap">
                  {kpi.value}
                </span>
              </div>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-600/15 border border-blue-500/25">
                <kpi.icon className="h-4 w-4 text-blue-400" strokeWidth={1.75} />
              </div>
            </CardContent>
          </Card>
        </button>
      ))}
    </div>
  )
}
