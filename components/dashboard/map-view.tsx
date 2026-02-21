"use client"

import React, { useState, useEffect } from "react"
import { 
  APIProvider, 
  Map, 
  AdvancedMarker, 
  Pin, 
  InfoWindow 
} from "@vis.gl/react-google-maps"
import { cn } from "@/lib/utils"
import { BookmarkPlus, Check, AlertCircle, Coins, CheckCircle2 } from "lucide-react"
import { Card } from "@/components/ui/card"

// Ensure this key is valid for your final presentation
// Replace the hardcoded string with this variable
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
interface MapPin {
  id: string
  position: { lat: number; lng: number }
  type: "rezoning" | "transfer" | "unlock"
  label: string
  detail: string
  rights: string
  impact: string
}

const pins: MapPin[] = [
  // REZONING SIGNALS (RED)
  { id: "r1", position: { lat: 40.7484, lng: -74.0019 }, type: "rezoning", label: "West Chelsea Rezoning", detail: "Block 695. Active regulatory volatility.", rights: "M1-5 to C6-3 Transition", impact: "+$12.0M" },
  { id: "r2", position: { lat: 40.7061, lng: -74.0092 }, type: "rezoning", label: "FiDi East", detail: "80 Pine St. Commercial-to-residential pivot.", rights: "Article 7-B Credits", impact: "+$15.5M" },
  { id: "r3", position: { lat: 40.7194, lng: -73.9512 }, type: "rezoning", label: "Williamsburg North", detail: "N 7th St. Mixed-use text amendment.", rights: "R6B to R7A Upzoning", impact: "+$8.2M" },
  { id: "r4", position: { lat: 40.8075, lng: -73.9465 }, type: "rezoning", label: "Harlem Corridor", detail: "125th St. Density alignment shift.", rights: "C4-4D Density Bonus", impact: "+$10.4M" },
  { id: "r5", position: { lat: 40.7549, lng: -73.9941 }, type: "rezoning", label: "Hudson Yards Phase 2", detail: "11th Ave. High-impact FAR shift.", rights: "Special Hudson Yards District", impact: "+$54.0M" },
  { id: "r6", position: { lat: 40.6765, lng: -73.9882 }, type: "rezoning", label: "Gowanus Canal", detail: "4th Ave Corridor. Implementation phase.", rights: "Mandatory Housing (MIH)", impact: "+$22.1M" },
  { id: "r7", position: { lat: 40.7247, lng: -73.9977 }, type: "rezoning", label: "SoHo/NoHo Plan", detail: "Broadway & Prince. Institutional density shift.", rights: "Quality Housing Program", impact: "+$19.8M" },
  { id: "r8", position: { lat: 40.7550, lng: -73.9710 }, type: "rezoning", label: "East Midtown", detail: "3rd Ave. Landmark height variance.", rights: "Special Midtown District", impact: "+$28.5M" },

  // TRANSFER INVENTORY (GOLD)
  { id: "y1", position: { lat: 40.7488, lng: -73.9446 }, type: "transfer", label: "LIC Air Rights", detail: "Block 100. 32,000 sq ft inventory.", rights: "TDR / Inclusionary Rights", impact: "+$9.6M" },
  { id: "y2", position: { lat: 40.7527, lng: -73.9772 }, type: "transfer", label: "Grand Central Terminal", detail: "Park Ave. High-value TDR available.", rights: "Landmark Transfer", impact: "+$42.1M" },
  { id: "y3", position: { lat: 40.7478, lng: -73.9438 }, type: "transfer", label: "Court Square TDR", detail: "44-16 23rd St. High-density assemblage.", rights: "M.1-5/R9 Excess FAR", impact: "+$13.5M" },
  { id: "y4", position: { lat: 40.7749, lng: -73.9654 }, type: "transfer", label: "UES Development Site", detail: "E 72nd St. Unused FAR: 18.5k sq ft.", rights: "Excess Floor Area", impact: "+$11.2M" },
  { id: "y5", position: { lat: 40.7013, lng: -73.9888 }, type: "transfer", label: "DUMBO Waterfront", detail: "Main St. Inventory for over-build.", rights: "Air Rights Easement", impact: "+$13.9M" },
  { id: "y6", position: { lat: 40.7060, lng: -74.0030 }, type: "transfer", label: "Seaport District", detail: "Pier 17. Waterfront synergy.", rights: "Historic Pier TDRs", impact: "+$22.5M" },
  { id: "y7", position: { lat: 40.7412, lng: -74.0045 }, type: "transfer", label: "Meatpacking TDR", detail: "9th Ave & 14th St. Commercial air rights.", rights: "Special West Chelsea Dist.", impact: "+$18.2M" },
  { id: "y8", position: { lat: 40.6917, lng: -73.9836 }, type: "transfer", label: "Downtown BK Alpha", detail: "Albee Square West. Excess tower capacity.", rights: "C6-4 General Residence", impact: "+$21.4M" },

  // APPROVED UNLOCKS (GREEN)
  { id: "g1", position: { lat: 40.7411, lng: -73.9897 }, type: "unlock", label: "Flatiron District Unlock", detail: "175 5th Ave. Historic variance validated.", rights: "C6-4M Preservation Bonus", impact: "+$15.8M" },
  { id: "g2", position: { lat: 40.7128, lng: -74.0060 }, type: "unlock", label: "Civic Center Validation", detail: "Realized financial upside.", rights: "Commercial (C6-4)", impact: "+$9.2M" },
  { id: "g3", position: { lat: 40.7725, lng: -73.9835 }, type: "unlock", label: "Lincoln Center North", detail: "Broadway Transit Bonus. +25k sq ft validated.", rights: "R10 Inclusionary Housing", impact: "+$10.2M" },
  { id: "g4", position: { lat: 40.6925, lng: -73.9903 }, type: "unlock", label: "Brooklyn Heights Upside", detail: "Height increase approval confirmed.", rights: "Landmarks Variance", impact: "+$7.8M" },
  { id: "g5", position: { lat: 40.7458, lng: -73.9592 }, type: "unlock", label: "Gantry Plaza Alpha", detail: "Center Blvd. Waterfront density locked.", rights: "Special LIC District", impact: "+$12.7M" },
  { id: "g6", position: { lat: 40.7030, lng: -74.0150 }, type: "unlock", label: "Battery Park West", detail: "Resiliency capitalization.", rights: "Public Plaza Bonus", impact: "+$8.7M" },
  { id: "g7", position: { lat: 40.7460, lng: -74.0050 }, type: "unlock", label: "Chelsea High Line", detail: "Elevated park density bonus.", rights: "Special West Chelsea Dist.", impact: "+$34.2M" },
  { id: "g8", position: { lat: 40.7830, lng: -73.9710 }, type: "unlock", label: "UWS Transit Unlock", detail: "Transit-oriented development.", rights: "Subway Improvement Bonus", impact: "+$16.9M" },
]

export function MapView({ isFullScreen = false }: { isFullScreen?: boolean }) {
  const [selectedPin, setSelectedPin] = useState<MapPin | null>(null)
  const [watchlist, setWatchlist] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("air-agent-watchlist")
    if (saved) setWatchlist(JSON.parse(saved))
  }, [])

  const toggleWatchlist = (pin: MapPin) => {
    const currentWatchlist = JSON.parse(localStorage.getItem("air-agent-watchlist") || "[]")
    let updated;
    if (currentWatchlist.includes(pin.id)) {
      updated = currentWatchlist.filter((id: string) => id !== pin.id)
    } else {
      updated = [...currentWatchlist, pin.id]
    }
    setWatchlist(updated)
    localStorage.setItem("air-agent-watchlist", JSON.stringify(updated))
    window.dispatchEvent(new Event('storage'))
  }

  const getPinColor = (type: string) => {
    switch (type) {
      case "rezoning": return "#ef4444" // Red
      case "transfer": return "#f59e0b" // Gold
      case "unlock": return "#22c55e"   // Green
      default: return "#3b82f6"
    }
  }

  return (
    <div className={cn(
      "relative h-full w-full overflow-hidden bg-white font-sans",
      !isFullScreen && "rounded-lg border border-slate-200 shadow-sm"
    )}>
      <APIProvider apiKey={API_KEY}>
        <Map
          defaultCenter={{ lat: 40.745, lng: -73.980 }}
          defaultZoom={isFullScreen ? 13 : 12}
          mapId="light-map-explorer" 
          disableDefaultUI={true}
          gestureHandling={isFullScreen ? 'greedy' : 'auto'}
        >
          {pins.map((pin) => (
            <AdvancedMarker
              key={pin.id}
              position={pin.position}
              onClick={() => setSelectedPin(pin)}
            >
              <Pin 
                background={getPinColor(pin.type)} 
                borderColor={"#ffffff"} 
                glyphColor={"#ffffff"} 
                scale={1.1}
              />
            </AdvancedMarker>
          ))}

          {selectedPin && (
            <InfoWindow
              position={selectedPin.position}
              onCloseClick={() => setSelectedPin(null)}
            >
              <div className="p-0.5 min-w-[240px] text-slate-900">
                <div className="w-full h-32 mb-2.5 overflow-hidden rounded-sm bg-slate-100 border-b border-slate-100">
                  <img 
                    src={`https://maps.googleapis.com/maps/api/streetview?size=400x300&location=${selectedPin.position.lat},${selectedPin.position.lng}&key=${API_KEY}`} 
                    className="w-full h-full object-cover"
                    alt={selectedPin.label}
                  />
                </div>
                
                <div className="px-2 pb-2">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-[14px] leading-tight">{selectedPin.label}</h3>
                    <button 
                      onClick={() => toggleWatchlist(selectedPin)}
                      className={cn(
                        "flex items-center gap-1 px-2 py-1 rounded border text-[10px] font-bold transition-all",
                        watchlist.includes(selectedPin.id)
                          ? "bg-emerald-50 border-emerald-200 text-emerald-600 shadow-sm"
                          : "bg-primary/5 border-primary/20 text-primary hover:bg-primary/10"
                      )}
                    >
                      {watchlist.includes(selectedPin.id) ? (
                        <><Check className="h-3 w-3" /> Added</>
                      ) : (
                        <><BookmarkPlus className="h-3 w-3" /> + Watchlist</>
                      )}
                    </button>
                  </div>
                  <p className="text-[12px] mt-1 font-medium text-slate-500 leading-snug">{selectedPin.detail}</p>
                  
                  <div className="mt-2.5 pt-2 border-t border-slate-100">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Zoning Context</p>
                    <p className="text-[11px] font-medium text-slate-700">{selectedPin.rights}</p>
                    <p className="text-[14px] mt-1.5 font-bold text-emerald-600">
                      Est. Value Unlock: {selectedPin.impact}
                    </p>
                  </div>
                </div>
              </div>
            </InfoWindow>
          )}
        </Map>
      </APIProvider>

      {/* INSTITUTIONAL LEGEND OVERLAY */}
      <div className="absolute bottom-6 left-6 z-10 w-64 pointer-events-none">
        <Card className="bg-slate-900/95 border-slate-800 p-3 shadow-2xl backdrop-blur-md pointer-events-auto">
          {/* TIGHTENED HEADER */}
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1 border-b border-slate-800 pb-1">
            Intelligence Key
          </p>
          {/* TIGHTENED SPACING: space-y-1 instead of space-y-3 */}
          <div className="space-y-1">
            {/* 1. REZONING RISKS */}
            <div className="flex items-center gap-3 py-1">
              <div className="h-5 w-5 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center shrink-0">
                <AlertCircle className="h-3 w-3 text-red-500" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white leading-none">1. Rezoning Risks</p>
                <p className="text-[9px] text-slate-500 font-medium tracking-tight mt-0.5">Active volatility (Red Pins)</p>
              </div>
            </div>

            {/* 2. TRANSFER INVENTORY */}
            <div className="flex items-center gap-3 py-1">
              <div className="h-5 w-5 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center shrink-0">
                <Coins className="h-3 w-3 text-amber-500" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white leading-none">2. Transfer Inventory</p>
                <p className="text-[9px] text-slate-500 font-medium tracking-tight mt-0.5">Air Rights Opportunity (Gold)</p>
              </div>
            </div>

            {/* 3. APPROVED UNLOCKS */}
            <div className="flex items-center gap-3 py-1">
              <div className="h-5 w-5 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-3 w-3 text-emerald-500" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white leading-none">3. Approved Unlocks</p>
                <p className="text-[9px] text-slate-500 font-medium tracking-tight mt-0.5">Verified Profit (Green)</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}