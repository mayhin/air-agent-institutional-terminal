"use client"

import React, { useMemo } from "react"
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2 } from "lucide-react"

interface CompRow {
  site: string
  address: string
  pricePerBsf: string
}

const COMP_DATA: CompRow[] = [
  { site: "Alpha comp", address: "5 East 55th St", pricePerBsf: "$315" },
  { site: "Midtown East average comp", address: "Midtown East", pricePerBsf: "$300" },
  { site: "Beta comp (high-end outlier, not used in Case 1 $45.0M)", address: "9 East 53rd St (no date/source)", pricePerBsf: "$850" },
]

const columnHelper = createColumnHelper<CompRow>()

export function TopCompsTable() {
  const columns = useMemo(
    () => [
      columnHelper.accessor("site", {
        header: "SITE",
        cell: (info) => (
          <span className="font-semibold text-gray-900">{info.getValue()}</span>
        ),
      }),
      columnHelper.accessor("address", {
        header: "ADDRESS",
        cell: (info) => (
          <span className="text-gray-600">{info.getValue()}</span>
        ),
      }),
      columnHelper.accessor("pricePerBsf", {
        header: () => <div className="text-right">$/BSF</div>,
        cell: (info) => (
          <div className="text-right font-mono font-semibold text-gray-900">
            {info.getValue()}
          </div>
        ),
      }),
    ],
    []
  )

  const table = useReactTable({
    data: COMP_DATA,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <Card className="h-full bg-white border-[#A7F3D0] flex flex-col shadow-none overflow-hidden">
      <CardHeader className="pb-2 pt-3.5 px-4 bg-[#ECFDF5] border-b border-[#A7F3D0] flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#065F46] flex items-center gap-2">
          <Building2 className="h-3.5 w-3.5 text-[#059669]" strokeWidth={1.75} />
          Top Comps
        </CardTitle>
        <span className="text-[11px] font-mono text-[#065F46]">$/BSF Basis</span>
      </CardHeader>
      <CardContent className="p-0 flex-1">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-[#A7F3D0] bg-[#ECFDF5]/80 hover:bg-[#ECFDF5]/80">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="h-8 px-3 text-[11px] font-semibold uppercase tracking-wider text-[#065F46] whitespace-nowrap"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} className="border-[#A7F3D0]/60 even:bg-[#F0FDF4] hover:bg-[#ECFDF5]">
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="py-1.5 px-3 text-xs whitespace-normal">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
