import {
  Radio,
  Maximize2,
  DollarSign,
  AlertTriangle,
  TrendingUp,
} from "lucide-react"

const kpis = [
  {
    label: "Active Signals Today",
    value: "14",
    change: "+3 from yesterday",
    changeType: "positive" as const,
    icon: Radio,
  },
  {
    label: "Identified Air Rights Sq Ft",
    value: "1.2M",
    unit: "sq ft",
    change: "+85K this week",
    changeType: "positive" as const,
    icon: Maximize2,
  },
  {
    label: "Est. Market Value",
    value: "$345M",
    change: "+$12M MTD",
    changeType: "positive" as const,
    icon: DollarSign,
  },
  {
    label: "Watchlist Alerts",
    value: "3",
    unit: "Critical",
    change: "Requires attention",
    changeType: "warning" as const,
    icon: AlertTriangle,
  },
]

export function KpiCards() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className="group relative overflow-hidden rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/30"
        >
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {kpi.label}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold tracking-tight text-foreground">
                  {kpi.value}
                </span>
                {kpi.unit && (
                  <span className="text-xs font-medium text-muted-foreground">
                    {kpi.unit}
                  </span>
                )}
              </div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/8">
              <kpi.icon className="h-4.5 w-4.5 text-primary" />
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5">
            {kpi.changeType === "positive" ? (
              <TrendingUp className="h-3 w-3 text-success" />
            ) : (
              <AlertTriangle className="h-3 w-3 text-warning" />
            )}
            <span
              className={`text-[11px] font-medium ${
                kpi.changeType === "positive"
                  ? "text-success"
                  : "text-warning"
              }`}
            >
              {kpi.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
