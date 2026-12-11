"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { User, Users, Sliders, CheckCircle2 } from "lucide-react"

interface DeskSettings {
  name: string
  org: string
  ulurpFilings: boolean
  highImpactTdr: boolean
  specialistGate: boolean
}

const DEFAULT_SETTINGS: DeskSettings = {
  name: "Specialist - Group 38",
  org: "Cushman & Wakefield",
  ulurpFilings: true,
  highImpactTdr: true,
  specialistGate: true,
}

const GROUP_38_MEMBERS = [
  { name: "Mayank Hinduja", role: "NYU Stern TECH-UB 01 • Group 38" },
  { name: "Aryan Jain", role: "NYU Stern TECH-UB 01 • Group 38" },
  { name: "Julian Luger", role: "NYU Stern TECH-UB 01 • Group 38" },
  { name: "Yejun Park", role: "NYU Stern TECH-UB 01 • Group 38" },
]

export function SettingsView() {
  const [settings, setSettings] = useState<DeskSettings>(DEFAULT_SETTINGS)
  const [savedNotice, setSavedNotice] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem("cw-desk-settings")
      if (raw) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) })
      }
    } catch {
      // Ignore invalid JSON
    }
  }, [])

  const handleSave = () => {
    localStorage.setItem("cw-desk-settings", JSON.stringify(settings))
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 3000)
  }

  const handleCancel = () => {
    try {
      const raw = localStorage.getItem("cw-desk-settings")
      setSettings(raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS)
    } catch {
      setSettings(DEFAULT_SETTINGS)
    }
    setSavedNotice(false)
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto font-sans text-slate-900">
      <div className="flex items-center justify-between gap-4 flex-wrap border-b border-[#A7F3D0] pb-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Platform Settings</h1>
          <p className="text-xs text-[#065F46] mt-0.5">
            Manage your Cushman Decision Desk profile, Group 38 roster, and demo-data toggles.
          </p>
        </div>
        {savedNotice && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#D1FAE5] border border-[#A7F3D0] text-[#065F46] text-xs font-semibold">
            <CheckCircle2 className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
            Preferences saved
          </div>
        )}
      </div>

      {/* Professional Profile (Label/Value Table) */}
      <Card className="bg-[#F8FFFC] border-[#A7F3D0] shadow-xs overflow-hidden">
        <CardHeader className="pb-3 border-b border-[#A7F3D0] bg-[#ECFDF5]">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
            <CardTitle className="text-[#065F46] text-sm uppercase tracking-wider">Professional Profile</CardTitle>
          </div>
          <CardDescription className="text-[#065F46]/80 text-xs">
            Institutional desk identity and practice assignment.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableBody>
              <TableRow className="border-[#A7F3D0]/60 hover:bg-transparent">
                <TableCell className="w-48 font-semibold text-[#065F46] text-xs px-6 py-3">
                  <Label htmlFor="name">Reviewer Name</Label>
                </TableCell>
                <TableCell className="px-6 py-3">
                  <Input
                    id="name"
                    value={settings.name}
                    onChange={(e) => setSettings((s) => ({ ...s, name: e.target.value }))}
                    className="bg-[#F0FDF4] border-[#A7F3D0] text-slate-900 text-xs max-w-sm focus-visible:ring-emerald-500"
                  />
                </TableCell>
              </TableRow>
              <TableRow className="border-[#A7F3D0]/60 hover:bg-transparent">
                <TableCell className="w-48 font-semibold text-[#065F46] text-xs px-6 py-3">
                  <Label htmlFor="org">Organization</Label>
                </TableCell>
                <TableCell className="px-6 py-3">
                  <Input
                    id="org"
                    value={settings.org}
                    onChange={(e) => setSettings((s) => ({ ...s, org: e.target.value }))}
                    className="bg-[#F0FDF4] border-[#A7F3D0] text-slate-900 text-xs max-w-sm focus-visible:ring-emerald-500"
                  />
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Group 38 Member List Card */}
      <Card className="bg-[#F8FFFC] border-[#A7F3D0] shadow-xs overflow-hidden">
        <CardHeader className="pb-3 border-b border-[#A7F3D0] bg-[#ECFDF5]">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
            <CardTitle className="text-[#065F46] text-sm uppercase tracking-wider">Group 38</CardTitle>
          </div>
          <CardDescription className="text-[#065F46]/80 text-xs">
            Project team — Cushman &amp; Wakefield NYC Development-Site Practice Demo.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableBody>
              {GROUP_38_MEMBERS.map((member) => (
                <TableRow key={member.name} className="border-[#A7F3D0]/60 even:bg-[#F0FDF4] hover:bg-[#ECFDF5]">
                  <TableCell className="px-6 py-2.5 text-xs font-semibold text-slate-900">{member.name}</TableCell>
                  <TableCell className="px-6 py-2.5 text-xs text-[#065F46] text-right">{member.role}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Demo-Data Toggles Card */}
      <Card className="bg-[#F8FFFC] border-[#A7F3D0] shadow-xs overflow-hidden">
        <CardHeader className="pb-3 border-b border-[#A7F3D0] bg-[#ECFDF5]">
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
            <CardTitle className="text-[#065F46] text-sm uppercase tracking-wider">Demo-Data Toggles</CardTitle>
          </div>
          <CardDescription className="text-[#065F46]/80 text-xs">
            Configure signal triggers and specialist review gates.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableBody>
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableCell className="px-6 py-3">
                  <div className="text-xs font-semibold text-slate-900">New ULURP Filings</div>
                  <div className="text-xs text-slate-500">
                    Notify when new land use applications are certified in NYC DCP portal.
                  </div>
                </TableCell>
                <TableCell className="px-6 py-3 text-right">
                  <Switch
                    checked={settings.ulurpFilings}
                    onCheckedChange={(checked) => setSettings((s) => ({ ...s, ulurpFilings: checked }))}
                  />
                </TableCell>
              </TableRow>
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableCell className="px-6 py-3">
                  <div className="text-xs font-semibold text-slate-900">High-Impact TDR Signals</div>
                  <div className="text-xs text-slate-500">Alert for air rights transfers exceeding 10,000 BSF.</div>
                </TableCell>
                <TableCell className="px-6 py-3 text-right">
                  <Switch
                    checked={settings.highImpactTdr}
                    onCheckedChange={(checked) => setSettings((s) => ({ ...s, highImpactTdr: checked }))}
                  />
                </TableCell>
              </TableRow>
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableCell className="px-6 py-3">
                  <div className="text-xs font-semibold text-slate-900">Specialist Verification Gate</div>
                  <div className="text-xs text-slate-500">
                    Require human specialist review before upgrading provisional signals to green.
                  </div>
                </TableCell>
                <TableCell className="px-6 py-3 text-right">
                  <Switch
                    checked={settings.specialistGate}
                    onCheckedChange={(checked) => setSettings((s) => ({ ...s, specialistGate: checked }))}
                  />
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <div className="p-4 border-t border-[#A7F3D0] bg-[#ECFDF5] flex items-center justify-end gap-3">
            {savedNotice && <span className="text-xs font-semibold text-[#065F46] mr-auto">Preferences saved</span>}
            <Button
              variant="outline"
              onClick={handleCancel}
              className="border-[#A7F3D0] bg-white text-[#065F46] hover:bg-[#D1FAE5] text-xs cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
            >
              Save Preferences
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
