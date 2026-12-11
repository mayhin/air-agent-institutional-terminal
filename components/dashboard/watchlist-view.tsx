"use client"

import React, { useState, useEffect, useMemo } from "react"
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bookmark, Trash2, Plus, MapPin } from "lucide-react"

interface WatchlistPin {
  id: string
  label: string
  area: string
  bbl: string
  permits: number
  status: string
  marketComp: number
  note: string
}

const PINS_DATA: WatchlistPin[] = [
  { id: "r1", label: "West Chelsea Rezoning", area: "Chelsea", bbl: "1-00695-0001", permits: 4, status: "High Volatility", marketComp: 280, note: "Regulatory volatility detected; Alt-1 use-change pending." },
  { id: "r2", label: "FiDi East", area: "Financial District", bbl: "1-00041-0001", permits: 6, status: "High Volatility", marketComp: 310, note: "Commercial-to-residential pivot confirmed via Article 7-B credits." },
  { id: "r3", label: "Williamsburg North", area: "Brooklyn", bbl: "3-02324-0010", permits: 3, status: "Monitoring", marketComp: 245, note: "Mixed-use text amendment in progress for N 7th St corridor." },
  { id: "r4", label: "Harlem Corridor", area: "Upper Manhattan", bbl: "1-01962-0020", permits: 5, status: "Monitoring", marketComp: 195, note: "Density alignment shift detected for 125th St frontage." },
  { id: "r5", label: "Hudson Yards Phase 2", area: "Midtown West", bbl: "1-00705-0005", permits: 12, status: "High Volatility", marketComp: 540, note: "High-impact FAR shift for 11th Ave assemblage." },
  { id: "r6", label: "Gowanus Canal", area: "Brooklyn", bbl: "3-00462-0012", permits: 18, status: "High Volatility", marketComp: 220, note: "MIH implementation phase; significant ground-up NB volume." },
  { id: "r7", label: "SoHo/NoHo Plan", area: "Downtown", bbl: "1-00512-0008", permits: 7, status: "Monitoring", marketComp: 410, note: "Institutional density shift; Quality Housing Program validation." },
  { id: "r8", label: "East Midtown (Case 1 — 200 Park Ave)", area: "Midtown East", bbl: "1-01280-0014", permits: 9, status: "Green - Pursue", marketComp: 938, note: "200 Park Avenue • 48,000 sq ft transferable × $938/BSF = $45.0M." },
  { id: "y1", label: "LIC Air Rights", area: "Long Island City", bbl: "4-00100-0001", permits: 2, status: "Monitoring", marketComp: 185, note: "32,010 sq ft transfer inventory identified on Block 100 (Transfer value: +$12.0M)." },
  { id: "y2", label: "Grand Central Terminal", area: "Midtown East", bbl: "1-01280-0001", permits: 42, status: "High Volatility", marketComp: 587, note: "Landmark transfer; high TDR value-unlock in Manhattan." },
  { id: "y3", label: "Court Square TDR", area: "Long Island City", bbl: "4-00078-0022", permits: 4, status: "Monitoring", marketComp: 210, note: "High-density M1-5/R9 assemblage; excess FAR available." },
  { id: "y4", label: "UES Development Site", area: "Upper East Side", bbl: "1-01407-0015", permits: 1, status: "Monitoring", marketComp: 320, note: "E 72nd St unused FAR confirmed; 18.5k sq ft available." },
  { id: "y5", label: "DUMBO Waterfront", area: "Brooklyn", bbl: "3-00019-0001", permits: 3, status: "Monitoring", marketComp: 290, note: "Air rights easement detected for waterfront over-build." },
  { id: "y6", label: "Long Island City (Case 2)", area: "Long Island City", bbl: "4-00073-0001", permits: 5, status: "Red - Stop", marketComp: 0, note: "DOB Alt-1 Filing #12398402 does not create TDR." },
  { id: "y7", label: "Meatpacking TDR", area: "West Village", bbl: "1-00628-0001", permits: 4, status: "Monitoring", marketComp: 410, note: "Special West Chelsea District commercial air rights inventory." },
  { id: "y8", label: "Downtown BK Alpha", area: "Brooklyn", bbl: "3-00149-0001", permits: 8, status: "High Volatility", marketComp: 260, note: "Albee Square West excess tower capacity; C6-4 validation." },
  { id: "g1", label: "West Chelsea (Case 3)", area: "West Chelsea", bbl: "1-00376-0011/0013", permits: 4, status: "Amber - Withheld", marketComp: 0, note: "BBL 1-00376-0011/0013 • Amber: Prior agreement review pending. Withheld - pending evidence." },
  { id: "g2", label: "Civic Center Validation", area: "Financial District", bbl: "1-00121-0001", permits: 2, status: "Monitoring", marketComp: 275, note: "Realized financial upside from C6-4 commercial validation." },
  { id: "g3", label: "Lincoln Center North", area: "Upper West Side", bbl: "1-01140-0020", permits: 6, status: "High Volatility", marketComp: 440, note: "Broadway Transit Bonus confirmed; +25k sq ft validated." },
  { id: "g4", label: "Brooklyn Heights Upside", area: "Brooklyn", bbl: "3-00240-0005", permits: 3, status: "Monitoring", marketComp: 310, note: "Landmarks Variance height increase confirmed for residential use." },
  { id: "g5", label: "Gantry Plaza Alpha", area: "Long Island City", bbl: "4-00021-0010", permits: 5, status: "Monitoring", marketComp: 225, note: "Special LIC District waterfront density locked; Center Blvd site." },
  { id: "g6", label: "Battery Park West", area: "Financial District", bbl: "1-00016-0001", permits: 3, status: "Monitoring", marketComp: 295, note: "Public Plaza Bonus validated for resiliency capitalization play." },
  { id: "g7", label: "Chelsea High Line", area: "Chelsea", bbl: "1-00700-0018", permits: 14, status: "High Volatility", marketComp: 420, note: "Special West Chelsea District density bonus; elevated park synergy." },
  { id: "g8", label: "UWS Transit Unlock", area: "Upper West Side", bbl: "1-01200-0030", permits: 5, status: "Monitoring", marketComp: 385, note: "Subway Improvement Bonus validated for TOD development." },
]

const columnHelper = createColumnHelper<WatchlistPin>()

export function WatchlistView({ onAddSite }: { onAddSite?: () => void }) {
  const [watchlistItems, setWatchlistItems] = useState<WatchlistPin[]>([])

  const loadWatchlist = () => {
    try {
      localStorage.removeItem("air-agent-watchlist")
      const savedIds: string[] = JSON.parse(localStorage.getItem("cw-watchlist-v2") || "[]")
      const enrichedData = savedIds.map(
        (id) =>
          PINS_DATA.find((p) => p.id === id) || {
            id,
            label: "Saved Parcel",
            area: "Manhattan",
            bbl: "N/A",
            permits: 0,
            status: "Monitoring",
            marketComp: 0,
            note: "Tracked site",
          }
      )
      setWatchlistItems(enrichedData)
    } catch {
      setWatchlistItems([])
    }
  }

  useEffect(() => {
    loadWatchlist()
    window.addEventListener("storage", loadWatchlist)
    return () => window.removeEventListener("storage", loadWatchlist)
  }, [])

  const removeItem = (id: string) => {
    const currentIds: string[] = JSON.parse(localStorage.getItem("cw-watchlist-v2") || "[]")
    const updatedIds = currentIds.filter((itemId) => itemId !== id)
    localStorage.setItem("cw-watchlist-v2", JSON.stringify(updatedIds))
    loadWatchlist()
    window.dispatchEvent(new Event("storage"))
  }

  const columns = useMemo(
    () => [
      columnHelper.accessor("label", {
        header: "Site",
        cell: (info) => (
          <div>
            <div className="font-semibold text-slate-900">{info.getValue()}</div>
            <div className="text-[11px] text-slate-500 font-mono">
              {info.row.original.bbl} • {info.row.original.area}
            </div>
          </div>
        ),
      }),
      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => (
          <Badge variant="outline" className="text-[10px] border-slate-200 bg-slate-50 text-slate-700">
            {info.getValue()}
          </Badge>
        ),
      }),
      columnHelper.accessor("marketComp", {
        header: () => <div className="text-right">Comp ($/BSF)</div>,
        cell: (info) => (
          <div className="text-right font-mono font-semibold text-slate-900">
            {info.getValue() > 0 ? `$${info.getValue()}` : "Withheld"}
          </div>
        ),
      }),
      columnHelper.accessor("note", {
        header: "Desk Note",
        cell: (info) => <span className="text-xs text-slate-600">{info.getValue()}</span>,
      }),
      columnHelper.display({
        id: "actions",
        header: () => <div className="text-right">Remove</div>,
        cell: (info) => (
          <div className="text-right">
            <Button
              size="sm"
              variant="outline"
              onClick={() => removeItem(info.row.original.id)}
              className="h-7 px-2 border-slate-200 bg-white text-slate-500 hover:text-red-600 hover:border-red-200 cursor-pointer"
              aria-label={`Remove ${info.row.original.label}`}
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Button>
          </div>
        ),
      }),
    ],
    []
  )

  const table = useReactTable({
    data: watchlistItems,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  if (watchlistItems.length === 0) {
    return (
      <div className="h-full w-full flex items-center justify-center p-8 font-sans">
        <Card className="max-w-md w-full bg-[#F8FFFC] border-[#A7F3D0] shadow-xs overflow-hidden">
          <div className="px-6 py-3 bg-[#ECFDF5] border-b border-[#A7F3D0] text-center">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#065F46]">
              Portfolio Watchlist
            </span>
          </div>
          <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-[#D1FAE5] border border-[#A7F3D0] flex items-center justify-center">
              <Bookmark className="h-6 w-6 text-[#065F46]" strokeWidth={1.75} />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900">No saved sites yet</h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                To add a site, go to Zoning Map, click a pin, then click Added to Watchlist.
              </p>
            </div>
            <Button
              onClick={onAddSite}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" strokeWidth={1.75} />
              Add a site
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto font-sans text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A7F3D0] pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Portfolio Watchlist</h1>
          <p className="text-xs text-[#065F46] mt-0.5">
            To add a site, go to Zoning Map, click a pin, then click Added to Watchlist.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Badge variant="outline" className="border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] px-3 py-1 font-semibold text-xs">
            {watchlistItems.length} {watchlistItems.length === 1 ? "Saved Site" : "Saved Sites"}
          </Badge>
          {onAddSite && (
            <Button
              size="sm"
              onClick={onAddSite}
              className="bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold gap-1.5 cursor-pointer"
            >
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
              Add a site
            </Button>
          )}
        </div>
      </div>

      <Card className="bg-white border-[#A7F3D0] overflow-hidden shadow-xs">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id} className="border-[#A7F3D0] bg-[#ECFDF5] hover:bg-[#ECFDF5]">
                {hg.headers.map((header) => (
                  <TableHead key={header.id} className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#065F46]">
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} className="border-[#A7F3D0]/60 even:bg-[#F0FDF4] hover:bg-[#ECFDF5]">
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="px-4 py-3 text-xs">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
