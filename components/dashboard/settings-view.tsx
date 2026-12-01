"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Bell, User, Zap } from "lucide-react"

export function SettingsView() {
  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto font-sans bg-[#0F172A] min-h-full text-slate-200">
      <div>
        <h2 className="text-3xl font-black tracking-tight text-white uppercase">Platform Settings</h2>
        <p className="text-xs text-slate-400 mt-1">Manage your Cushman Decision Desk account, intelligence triggers, and data preferences.</p>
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
                <Input id="name" defaultValue="Specialist - Group 38" className="bg-slate-950 border-slate-800 text-white text-xs" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="org" className="text-slate-400 text-xs">Organization</Label>
                <Input id="org" defaultValue="Cushman & Wakefield" className="bg-slate-950 border-slate-800 text-white text-xs" />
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
              <Switch defaultChecked />
            </div>
            <Separator className="bg-slate-800" />
            <div className="flex items-center justify-between py-2">
              <div className="space-y-0.5">
                <Label className="text-white text-xs">High-Impact TDR Signals</Label>
                <p className="text-[11px] text-slate-500">Alert for air rights transfers exceeding 10,000 BSF.</p>
              </div>
              <Switch defaultChecked />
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
              <Switch defaultChecked />
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 text-xs">Cancel</Button>
              <Button className="bg-blue-600 hover:bg-blue-500 text-xs font-bold">Save Preferences</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}