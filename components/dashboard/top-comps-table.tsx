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
  { site: "Alpha", address: "5 East 55th St", pricePerBsf: "$315" },
  { site: "Midtown East comps (average)", address: "Midtown East", pricePerBsf: "$300" },
  { site: "Beta", address: "9 East 53rd St", pricePerBsf: "$850" },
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
    <Card className="h-full bg-white border-gray-200 flex flex-col shadow-none">
      <CardHeader className="pb-2 pt-3.5 px-4 border-b border-gray-200 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-gray-800 flex items-center gap-2">
          <Building2 className="h-3.5 w-3.5 text-emerald-600" strokeWidth={1.75} />
          Top Comps
        </CardTitle>
        <span className="text-[11px] font-mono text-gray-500">$/BSF Basis</span>
      </CardHeader>
      <CardContent className="p-0 flex-1">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-gray-200 bg-slate-50 hover:bg-slate-50">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="h-8 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500 whitespace-nowrap"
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
              <TableRow key={row.id} className="border-gray-200 hover:bg-slate-50">
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="py-2 px-3 text-xs whitespace-normal">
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
