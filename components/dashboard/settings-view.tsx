"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Bell, User, Zap, CheckCircle2 } from "lucide-react"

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
    <div className="p-8 space-y-8 max-w-4xl mx-auto font-sans bg-[#0F172A] min-h-full text-slate-200">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-white uppercase">Platform Settings</h2>
          <p className="text-xs text-slate-400 mt-1">Manage your Cushman Decision Desk account, intelligence triggers, and data preferences.</p>
        </div>
        {savedNotice && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            Preferences saved
          </div>
        )}
      </div>

      <div className="grid gap-6">
        {/* User Profile Section */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-blue-500" />
              <CardTitle className="text-white text-base">Professional Profile</CardTitle>
            </div>
            <CardDescription className="text-slate-400 text-xs">Update your institutional identity and contact details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-slate-400 text-xs">Full Name</Label>
                <Input
                  id="name"
                  value={settings.name}
                  onChange={(e) => setSettings((s) => ({ ...s, name: e.target.value }))}
                  className="bg-slate-950 border-slate-800 text-white text-xs"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="org" className="text-slate-400 text-xs">Organization</Label>
                <Input
                  id="org"
                  value={settings.org}
                  onChange={(e) => setSettings((s) => ({ ...s, org: e.target.value }))}
                  className="bg-slate-950 border-slate-800 text-white text-xs"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Intelligence Notifications */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-amber-500" />
              <CardTitle className="text-white text-base">Intelligence Triggers (Demo)</CardTitle>
            </div>
            <CardDescription className="text-slate-400 text-xs">Configure alerts for air rights volatility and regulatory filings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div className="space-y-0.5">
                <Label className="text-white text-xs">New ULURP Filings</Label>
                <p className="text-[11px] text-slate-500">Notification when new land use applications are certified in NYC DCP portal.</p>
              </div>
              <Switch
                checked={settings.ulurpFilings}
                onCheckedChange={(checked) => setSettings((s) => ({ ...s, ulurpFilings: checked }))}
              />
            </div>
            <Separator className="bg-slate-800" />
            <div className="flex items-center justify-between py-2">
              <div className="space-y-0.5">
                <Label className="text-white text-xs">High-Impact TDR Signals</Label>
                <p className="text-[11px] text-slate-500">Alert for air rights transfers exceeding 10,000 BSF.</p>
              </div>
              <Switch
                checked={settings.highImpactTdr}
                onCheckedChange={(checked) => setSettings((s) => ({ ...s, highImpactTdr: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* System & Data */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-emerald-500" />
              <CardTitle className="text-white text-base">Desk Engine Preferences</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-white text-xs">Specialist Verification Gate</Label>
                <p className="text-[11px] text-slate-500">Require human specialist review before upgrading provisional signals to green.</p>
              </div>
              <Switch
                checked={settings.specialistGate}
                onCheckedChange={(checked) => setSettings((s) => ({ ...s, specialistGate: checked }))}
              />
            </div>
            <div className="flex items-center justify-end gap-3">
              {savedNotice && (
                <span className="text-xs font-bold text-emerald-400 mr-auto">Preferences saved</span>
              )}
              <Button variant="outline" onClick={handleCancel} className="border-slate-700 text-slate-300 hover:bg-slate-800 text-xs">
                Cancel
              </Button>
              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-500 text-xs font-bold">
                Save Preferences
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
