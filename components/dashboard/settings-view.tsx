"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Shield, Bell, User, Globe, Zap } from "lucide-react"

export function SettingsView() {
  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto font-sans bg-[#0F172A] min-h-full text-slate-200">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">Platform Settings</h2>
        <p className="text-sm text-slate-400 mt-1">Manage your Air-Agent account, intelligence triggers, and data preferences.</p>
      </div>

      <div className="grid gap-6">
        {/* User Profile Section */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-blue-500" />
              <CardTitle className="text-white">Professional Profile</CardTitle>
            </div>
            <CardDescription className="text-slate-500">Update your institutional identity and contact details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-slate-400">Full Name</Label>
                <Input id="name" defaultValue="J. Stern" className="bg-slate-950 border-slate-800 text-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="org" className="text-slate-400">Organization</Label>
                <Input id="org" defaultValue="Acme Dev Co." className="bg-slate-950 border-slate-800 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Intelligence Notifications */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-amber-500" />
              <CardTitle className="text-white">Intelligence Triggers</CardTitle>
            </div>
            <CardDescription className="text-slate-500">Configure real-time alerts for air rights volatility.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div className="space-y-0.5">
                <Label className="text-white">New ULURP Filings</Label>
                <p className="text-xs text-slate-500">Instant notification when new land use applications are certified.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator className="bg-slate-800" />
            <div className="flex items-center justify-between py-2">
              <div className="space-y-0.5">
                <Label className="text-white">High-Impact TDR Signals</Label>
                <p className="text-xs text-slate-500">Alert for air rights transfers exceeding 10,000 BSF.</p>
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
              <CardTitle className="text-white">Engine Preferences</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-white">Deep Intelligence Mode</Label>
                <p className="text-xs text-slate-500">Enable advanced AI predictive modeling for exit valuations.</p>
              </div>
              <Switch />
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">Cancel</Button>
              <Button className="bg-blue-600 hover:bg-blue-500">Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}