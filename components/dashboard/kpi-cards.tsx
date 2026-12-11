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
    <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-3 items-stretch">
      {kpis.map((kpi) => (
        <button
          type="button"
          key={kpi.label}
          onClick={() => onCardClick?.(kpi.targetView)}
          className="text-left h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-md"
        >
          <Card className="h-full bg-[#F8FFFC] border-[#A7F3D0] border-l-4 border-l-[#059669] hover:bg-[#ECFDF5] hover:border-[#059669] transition-colors shadow-none">
            <CardContent className="p-4 flex items-center justify-between gap-3 h-full">
              <div className="flex flex-col justify-between gap-1.5 min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#065F46] whitespace-nowrap">
                  {kpi.label}
                </span>
                <span className="text-2xl font-bold font-mono tracking-tight text-[#065F46] leading-none whitespace-nowrap">
                  {kpi.value}
                </span>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#D1FAE5] border border-[#A7F3D0]">
                <kpi.icon className="h-4 w-4 text-[#065F46]" strokeWidth={1.75} />
              </div>
            </CardContent>
          </Card>
        </button>
      ))}
    </div>
  )
}
