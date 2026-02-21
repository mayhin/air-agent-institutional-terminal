"use client"

import React, { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { 
  Radio, 
  TrendingUp, 
  ChevronRight,
  Zap,
  FileText,
  LineChart,
  ShieldAlert,
  Info,
  Sparkles
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

interface IntelligenceFeedProps {
  isFullPage?: boolean
  onSeeMore?: () => void
  maxItems?: number
}

const signals = [
  { time: "10:42 AM", type: "ULURP Filing", location: "Long Island City", description: "Department of City Planning proposes text amendment for LIC core.", confidence: "92%", impact: "+$12M", trend: "up" },
  { time: "10:18 AM", type: "Air Rights Transfer", location: "West Chelsea", description: "New transfer application filed for Block 695. Development site actively marketed.", confidence: "87%", impact: "+$8.2M", trend: "up" },
  { time: "9:54 AM", type: "Zoning Amendment", location: "Midtown East", description: "CB6 hearing scheduled for proposed C5-3 to C5-5 upgrade along 3rd Ave corridor.", confidence: "78%", impact: "+$5.1M", trend: "up" },
  { time: "9:31 AM", type: "Council Review", location: "Hudson Yards", description: "City Council subcommittee deferred vote on Western Rail Yard text amendment.", confidence: "65%", impact: "-$2.4M", trend: "down" },
  { time: "9:05 AM", type: "BSA Variance", location: "Upper West Side", description: "Application for height waiver at 200 Amsterdam denied. Immediate valuation impact.", confidence: "94%", impact: "-$14.2M", trend: "down" },
]

export function IntelligenceFeed({ isFullPage = false, onSeeMore, maxItems }: IntelligenceFeedProps) {
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false)
  const [showThesis, setShowThesis] = useState(false)
  
  const [farBonus, setFarBonus] = useState([3.0])
  const [exitPrice, setExitPrice] = useState([450])
  
  const displaySignals = maxItems ? signals.slice(0, maxItems) : signals

  const baseSqFt = 380000
  const baseValue = baseSqFt * 285
  const simulatedSqFt = baseSqFt * (1 + (farBonus[0] / 10))
  const simulatedValue = simulatedSqFt * exitPrice[0]
  const profitDelta = simulatedValue - baseValue

  return (
    <div className="flex flex-col h-full w-full min-h-0 bg-background">
      <div className="p-4 border-b border-border flex items-center justify-between shrink-0 bg-background/95 backdrop-blur-md z-30">
        <div className="flex items-center gap-2">
          <Radio className="h-4 w-4 text-primary animate-pulse" />
          <h2 className="text-sm font-bold tracking-tight uppercase text-foreground">Real-Time Signals</h2>
        </div>
        <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-[10px] font-bold">LIVE</Badge>
      </div>

      <ScrollArea className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-4">
          {displaySignals.map((signal, i) => (
            <div key={i} className="rounded-lg border border-border bg-card p-4 shadow-sm hover:border-primary/50 transition-all">
              <div className="flex items-start justify-between mb-2">
                <span className="text-[10px] font-bold text-muted-foreground">{signal.time}</span>
                <Badge variant="outline" className="text-[9px] font-bold uppercase py-0 bg-muted/50 border-border text-muted-foreground">
                  {signal.type}
                </Badge>
              </div>
              <h3 className="text-[13px] font-bold text-foreground mb-1">{signal.location}</h3>
              <p className="text-[11px] text-muted-foreground leading-relaxed mb-4 font-medium italic">
                "{signal.description}"
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-border/50">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3 w-3 text-success" />
                  <span className="text-[11px] font-bold text-foreground/80">{signal.confidence}</span>
                </div>
                <div className={`text-[12px] font-black flex items-center gap-1 ${signal.trend === 'up' ? 'text-success' : 'text-destructive'}`}>
                  {signal.impact}
                </div>
              </div>
            </div>
          ))}

          {!isFullPage && onSeeMore && (
            <Button 
              variant="ghost" 
              className="w-full text-[11px] font-bold text-primary hover:bg-primary/5 group border border-dashed border-primary/20 h-10 mb-4"
              onClick={onSeeMore}
            >
              See More on Signal Feed
              <ChevronRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
            </Button>
          )}
        </div>
      </ScrollArea>

      {isFullPage && (
        <div className="p-4 border-t border-border bg-card/50 backdrop-blur-md shrink-0">
          <div className="rounded-xl border border-primary/20 bg-card p-5 shadow-lg max-w-5xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-4 w-4 text-primary fill-primary" />
              <h3 className="text-[13px] font-black text-foreground uppercase tracking-tight">
                Signal Analysis: LIC Core Rezoning
              </h3>
            </div>
            
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {[
                { label: "Current FAR", val: "5.0" },
                { label: "Proposed FAR", val: "8.0" },
                { label: "FAR Delta", val: "+3.0", highlight: true },
                { label: "Tax Lots", val: "45" },
                { label: "Sq Ft", val: "~380k" },
                { label: "Avg $/BSF", val: "$285" }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col border-r border-border last:border-0 pr-2">
                  <span className="text-[8px] uppercase font-bold text-muted-foreground tracking-tighter">{stat.label}</span>
                  <span className={`text-[15px] font-black ${stat.highlight ? 'text-primary' : 'text-foreground'}`}>{stat.val}</span>
                </div>
              ))}
            </div>
            
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-[10px] font-bold text-muted-foreground tracking-tight">
                  Source: <span className="underline cursor-pointer">City Record Filing 2024-LIC-01</span>
                </span>
              </div>
              
              <Button 
                onClick={() => setIsSimulatorOpen(true)}
                size="sm" 
                className="h-8 text-[10px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white gap-2 shadow-lg shadow-emerald-900/20"
              >
                <LineChart className="h-3 w-3" />
                RUN ALPHA SIMULATOR
              </Button>
            </div>
          </div>
        </div>
      )}

      <Dialog open={isSimulatorOpen} onOpenChange={(val) => { setIsSimulatorOpen(val); if(!val) setShowThesis(false); }}>
        <DialogContent className="sm:max-w-[700px] bg-[#0F172A] border-slate-700 text-slate-200 shadow-2xl">
          <DialogHeader className="border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                <Zap className="h-6 w-6 text-emerald-500" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-white uppercase tracking-tighter">Alpha Sensitivity Simulator</DialogTitle>
                <DialogDescription className="text-slate-400 text-xs font-medium">
                  Dynamic valuation modeling for Block 100, Long Island City.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="mt-4 p-4 bg-blue-600/5 border border-blue-500/20 rounded-lg flex items-start gap-3">
             <Info className="h-4 w-4 text-blue-400 mt-0.5" />
             <p className="text-[11px] text-slate-400 leading-relaxed">
               <span className="text-blue-400 font-bold uppercase tracking-tight">Engine Briefing:</span> Adjust the 
               <span className="text-white"> Zoning Bonus</span> to simulate different municipal rezoning outcomes. 
               The engine uses <span className="text-white">Computational Law</span> to translate text amendments 
               into buildable square footage (BSF) and financial IRR.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Zoning Bonus (FAR)</label>
                  <span className="text-sm font-mono font-bold text-emerald-400">+{farBonus[0].toFixed(1)}</span>
                </div>
                <Slider 
                  value={farBonus} 
                  onValueChange={setFarBonus} 
                  max={6.0} 
                  step={0.1} 
                  className="py-2"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Market Exit ($/BSF)</label>
                  <span className="text-sm font-mono font-bold text-blue-400">${exitPrice[0]}</span>
                </div>
                <Slider 
                  value={exitPrice} 
                  onValueChange={setExitPrice} 
                  min={250} 
                  max={650} 
                  step={10} 
                  className="py-2"
                />
              </div>

              <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-amber-500">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span className="text-[10px] font-bold uppercase tracking-tight">Political Risk Check</span>
                </div>
                <p className="text-[11px] text-slate-500 italic">
                  "AI Sentiment analysis of Community Board minutes suggests resistance to towers over 400ft. Model adjusted for 12% approval friction."
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between bg-slate-950/50 p-6 rounded-xl border border-slate-800 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-2 opacity-5">
                  <TrendingUp className="h-32 w-32" />
               </div>
               
               {showThesis ? (
                 <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <Sparkles className="h-3 w-3" />
                      <span className="text-[10px] font-black uppercase tracking-widest">AI Investment Thesis</span>
                    </div>
                    <p className="text-[12px] leading-relaxed text-slate-300 font-medium">
                      At a <span className="text-white font-bold">{farBonus[0].toFixed(1)} FAR</span> bonus, the site yields a 
                      <span className="text-emerald-400 font-bold"> ${(profitDelta / 1000000).toFixed(2)}M</span> alpha unlock. 
                      Thesis: Leverage LIC's density corridor to maximize exit at <span className="text-blue-400 font-bold">${exitPrice[0]}/BSF</span>.
                    </p>
                    <div className="pt-4 border-t border-slate-800">
                      <Button 
                        onClick={() => setShowThesis(false)}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] uppercase"
                      >
                        Back to Simulator
                      </Button>
                    </div>
                 </div>
               ) : (
                 <>
                   <div className="space-y-1">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Projected Profit Unlock</span>
                      <p className="text-4xl font-black text-white tracking-tighter">
                        ${(profitDelta / 1000000).toFixed(2)}M
                      </p>
                   </div>

                   <div className="space-y-4 mt-8">
                      <div className="flex justify-between items-end border-b border-slate-800 pb-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Yield on Cost</span>
                        <span className="text-sm font-mono font-bold text-white">8.4%</span>
                      </div>
                      <div className="flex justify-between items-end border-b border-slate-800 pb-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Equity Multiple</span>
                        <span className="text-sm font-mono font-bold text-white">2.1x</span>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">IRR Delta</span>
                        <span className="text-sm font-mono font-bold text-emerald-400">+{Math.floor(farBonus[0] * 140)} bps</span>
                      </div>
                   </div>

                   <Button 
                    onClick={() => setShowThesis(true)}
                    className="w-full mt-8 bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-widest text-[10px] gap-2"
                   >
                      <Sparkles className="h-3 w-3" />
                      Generate Alpha One-Pager
                   </Button>
                 </>
               )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}