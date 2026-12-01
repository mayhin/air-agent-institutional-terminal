"use client"

import React, { useState, useEffect, useMemo, useRef } from "react"
import { 
  APIProvider, 
  Map, 
  AdvancedMarker, 
  Pin, 
  InfoWindow,
  useMap
} from "@vis.gl/react-google-maps"
import { cn } from "@/lib/utils"
import { 
  BookmarkPlus, 
  Check, 
  AlertCircle, 
  Coins, 
  CheckCircle2, 
  Search, 
  Filter, 
  Loader2, 
  AlertTriangle,
  Building,
  MapPin as MapPinIcon,
  X
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""

export interface MapPin {
  id: string
  position: { lat: number; lng: number }
  type: "rezoning" | "transfer" | "unlock"
  label: string
  address: string
  bbl: string
  neighborhood: string
  detail: string
  rights: string
  impact: string
}

export const pins: MapPin[] = [
  // REZONING SIGNALS (RED)
  { id: "r1", position: { lat: 40.7484, lng: -74.0019 }, type: "rezoning", label: "West Chelsea Rezoning", address: "540 W 26th St", bbl: "1-00695-0001", neighborhood: "Chelsea", detail: "Block 695. Active regulatory volatility.", rights: "M1-5 to C6-3 Transition", impact: "+$12.0M" },
  { id: "r2", position: { lat: 40.7061, lng: -74.0092 }, type: "rezoning", label: "FiDi East", address: "80 Pine St", bbl: "1-00041-0001", neighborhood: "Financial District", detail: "80 Pine St. Commercial-to-residential pivot.", rights: "Article 7-B Credits", impact: "+$15.5M" },
  { id: "r3", position: { lat: 40.7194, lng: -73.9512 }, type: "rezoning", label: "Williamsburg North", address: "145 N 7th St", bbl: "3-02324-0010", neighborhood: "Williamsburg", detail: "N 7th St. Mixed-use text amendment.", rights: "R6B to R7A Upzoning", impact: "+$8.2M" },
  { id: "r4", position: { lat: 40.8075, lng: -73.9465 }, type: "rezoning", label: "Harlem Corridor", address: "215 W 125th St", bbl: "1-01962-0020", neighborhood: "Harlem", detail: "125th St. Density alignment shift.", rights: "C4-4D Density Bonus", impact: "+$10.4M" },
  { id: "r5", position: { lat: 40.7549, lng: -73.9941 }, type: "rezoning", label: "Hudson Yards Phase 2", address: "500 11th Ave", bbl: "1-00705-0005", neighborhood: "Hudson Yards", detail: "11th Ave. High-impact FAR shift.", rights: "Special Hudson Yards District", impact: "+$54.0M" },
  { id: "r6", position: { lat: 40.6765, lng: -73.9882 }, type: "rezoning", label: "Gowanus Canal", address: "365 4th Ave", bbl: "3-00462-0012", neighborhood: "Gowanus", detail: "4th Ave Corridor. Implementation phase.", rights: "Mandatory Housing (MIH)", impact: "+$22.1M" },
  { id: "r7", position: { lat: 40.7247, lng: -73.9977 }, type: "rezoning", label: "SoHo/NoHo Plan", address: "560 Broadway", bbl: "1-00512-0008", neighborhood: "SoHo", detail: "Broadway & Prince. Institutional density shift.", rights: "Quality Housing Program", impact: "+$19.8M" },
  { id: "r8", position: { lat: 40.7550, lng: -73.9710 }, type: "rezoning", label: "East Midtown", address: "650 3rd Ave", bbl: "1-01280-0014", neighborhood: "Midtown East", detail: "3rd Ave. Landmark height variance.", rights: "Special Midtown District", impact: "+$28.5M" },

  // TRANSFER INVENTORY (GOLD)
  { id: "y1", position: { lat: 40.7488, lng: -73.9446 }, type: "transfer", label: "LIC Air Rights", address: "24-02 44th Rd", bbl: "4-00100-0001", neighborhood: "Long Island City", detail: "Block 100. 32,000 sq ft inventory.", rights: "TDR / Inclusionary Rights", impact: "+$9.6M" },
  { id: "y2", position: { lat: 40.7527, lng: -73.9772 }, type: "transfer", label: "Grand Central Terminal", address: "89 E 42nd St", bbl: "1-01280-0001", neighborhood: "Midtown East", detail: "Park Ave. High-value TDR available.", rights: "Landmark Transfer", impact: "+$42.1M" },
  { id: "y3", position: { lat: 40.7478, lng: -73.9438 }, type: "transfer", label: "Court Square TDR", address: "44-16 23rd St", bbl: "4-00078-0022", neighborhood: "Long Island City", detail: "44-16 23rd St. High-density assemblage.", rights: "M.1-5/R9 Excess FAR", impact: "+$13.5M" },
  { id: "y4", position: { lat: 40.7749, lng: -73.9654 }, type: "transfer", label: "UES Development Site", address: "135 E 72nd St", bbl: "1-01407-0015", neighborhood: "Upper East Side", detail: "E 72nd St. Unused FAR: 18.5k sq ft.", rights: "Excess Floor Area", impact: "+$11.2M" },
  { id: "y5", position: { lat: 40.7013, lng: -73.9888 }, type: "transfer", label: "DUMBO Waterfront", address: "55 Main St", bbl: "3-00019-0001", neighborhood: "DUMBO", detail: "Main St. Inventory for over-build.", rights: "Air Rights Easement", impact: "+$13.9M" },
  { id: "y6", position: { lat: 40.7060, lng: -74.0030 }, type: "transfer", label: "Seaport District", address: "89 South St (Pier 17)", bbl: "1-00073-0001", neighborhood: "Seaport / FiDi", detail: "Pier 17. Waterfront synergy.", rights: "Historic Pier TDRs", impact: "+$22.5M" },
  { id: "y7", position: { lat: 40.7412, lng: -74.0045 }, type: "transfer", label: "Meatpacking TDR", address: "415 W 13th St", bbl: "1-00628-0001", neighborhood: "Meatpacking", detail: "9th Ave & 14th St. Commercial air rights.", rights: "Special West Chelsea Dist.", impact: "+$18.2M" },
  { id: "y8", position: { lat: 40.6917, lng: -73.9836 }, type: "transfer", label: "Downtown BK Alpha", address: "1 Dekalb Ave", bbl: "3-00149-0001", neighborhood: "Downtown Brooklyn", detail: "Albee Square West. Excess tower capacity.", rights: "C6-4 General Residence", impact: "+$21.4M" },

  // APPROVED UNLOCKS (GREEN)
  { id: "g1", position: { lat: 40.7411, lng: -73.9897 }, type: "unlock", label: "Flatiron District Unlock", address: "175 5th Ave", bbl: "1-00850-0012", neighborhood: "Flatiron", detail: "175 5th Ave. Historic variance validated.", rights: "C6-4M Preservation Bonus", impact: "+$15.8M" },
  { id: "g2", position: { lat: 40.7128, lng: -74.0060 }, type: "unlock", label: "Civic Center Validation", address: "250 Broadway", bbl: "1-00121-0001", neighborhood: "Civic Center", detail: "Realized financial upside.", rights: "Commercial (C6-4)", impact: "+$9.2M" },
  { id: "g3", position: { lat: 40.7725, lng: -73.9835 }, type: "unlock", label: "Lincoln Center North", address: "1880 Broadway", bbl: "1-01140-0020", neighborhood: "Upper West Side", detail: "Broadway Transit Bonus. +25k sq ft validated.", rights: "R10 Inclusionary Housing", impact: "+$10.2M" },
  { id: "g4", position: { lat: 40.6925, lng: -73.9903 }, type: "unlock", label: "Brooklyn Heights Upside", address: "100 Pierrepont St", bbl: "3-00240-0005", neighborhood: "Brooklyn Heights", detail: "Height increase approval confirmed.", rights: "Landmarks Variance", impact: "+$7.8M" },
  { id: "g5", position: { lat: 40.7458, lng: -73.9592 }, type: "unlock", label: "Gantry Plaza Alpha", address: "47-20 Center Blvd", bbl: "4-00021-0010", neighborhood: "Long Island City", detail: "Center Blvd. Waterfront density locked.", rights: "Special LIC District", impact: "+$12.7M" },
  { id: "g6", position: { lat: 40.7030, lng: -74.0150 }, type: "unlock", label: "Battery Park West", address: "220 West St", bbl: "1-00016-0001", neighborhood: "Battery Park", detail: "Resiliency capitalization.", rights: "Public Plaza Bonus", impact: "+$8.7M" },
  { id: "g7", position: { lat: 40.7460, lng: -74.0050 }, type: "unlock", label: "Chelsea High Line", address: "520 W 23rd St", bbl: "1-00700-0018", neighborhood: "Chelsea", detail: "Elevated park density bonus.", rights: "Special West Chelsea Dist.", impact: "+$34.2M" },
  { id: "g8", position: { lat: 40.7830, lng: -73.9710 }, type: "unlock", label: "UWS Transit Unlock", address: "230 W 79th St", bbl: "1-01200-0030", neighborhood: "Upper West Side", detail: "Transit-oriented development.", rights: "Subway Improvement Bonus", impact: "+$16.9M" },
]

type FilterType = "all" | "transfer" | "unlock" | "rezoning"

function MapController({ 
  targetPin, 
  onTargetHandled 
}: { 
  targetPin: MapPin | null; 
  onTargetHandled: () => void 
}) {
  const map = useMap()
  
  useEffect(() => {
    if (map && targetPin) {
      map.panTo(targetPin.position)
      map.setZoom(15)
      onTargetHandled()
    }
  }, [map, targetPin, onTargetHandled])

  return null
}

export function MapView({ 
  isFullScreen = false, 
  initialFocusId 
}: { 
  isFullScreen?: boolean; 
  initialFocusId?: string 
}) {
  const [selectedPin, setSelectedPin] = useState<MapPin | null>(null)
  const [targetPin, setTargetPin] = useState<MapPin | null>(null)
  const [watchlist, setWatchlist] = useState<string[]>([])
  
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const headerBarRef = useRef<HTMLDivElement>(null)

  // Map Loading & Timeout Safety
  const [isTilesLoaded, setIsTilesLoaded] = useState(false)
  const [loadTimedOut, setLoadTimedOut] = useState(false)

  // Close search/filter popovers & InfoWindow on Escape or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false)
        setSelectedPin(null)
      }
    }
    const handleClickOutside = (e: MouseEvent) => {
      if (headerBarRef.current && !headerBarRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem("air-agent-watchlist")
    if (saved) setWatchlist(JSON.parse(saved))
  }, [])

  useEffect(() => {
    if (initialFocusId) {
      const match = pins.find(p => p.id === initialFocusId)
      if (match) {
        setSelectedPin(match)
        setTargetPin(match)
      }
    }
  }, [initialFocusId])

  // 10-second fallback timer (only when API_KEY is present)
  useEffect(() => {
    if (!API_KEY) return
    const timer = setTimeout(() => {
      if (!isTilesLoaded) {
        setLoadTimedOut(true)
      }
    }, 10000)
    return () => clearTimeout(timer)
  }, [isTilesLoaded])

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

  // Filtered Pins
  const filteredPins = useMemo(() => {
    return pins.filter(pin => {
      if (activeFilter === "all") return true
      return pin.type === activeFilter
    })
  }, [activeFilter])

  // Search Results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    const q = searchQuery.toLowerCase()
    return pins.filter(p => 
      p.label.toLowerCase().includes(q) ||
      p.address.toLowerCase().includes(q) ||
      p.bbl.toLowerCase().includes(q) ||
      p.neighborhood.toLowerCase().includes(q) ||
      p.rights.toLowerCase().includes(q)
    ).slice(0, 5)
  }, [searchQuery])

  const handleSelectSearchResult = (pin: MapPin) => {
    setSelectedPin(pin)
    setTargetPin(pin)
    setSearchQuery(pin.label)
    setIsSearchOpen(false)
  }

  return (
    <div className={cn(
      "relative h-full w-full overflow-hidden bg-slate-950 font-sans select-none",
      !isFullScreen && "rounded-lg border border-slate-800 shadow-sm"
    )}>
      {/* ================= SEARCH & FILTER HEADER BAR ================= */}
      <div ref={headerBarRef} className="absolute top-4 left-4 right-4 z-20 flex flex-col md:flex-row md:items-center justify-between gap-3 pointer-events-none">
        
        {/* Search Input Box */}
        <div className="relative w-full max-w-md pointer-events-auto">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
            <Input
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setIsSearchOpen(true)
              }}
              onFocus={() => setIsSearchOpen(true)}
              placeholder="Search by address, BBL (e.g. 1-01280), or neighborhood..."
              className="h-10 pl-10 pr-9 bg-slate-900/95 border-slate-700/80 text-white placeholder:text-slate-400 shadow-xl rounded-lg text-xs font-medium backdrop-blur-md focus:border-blue-500"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery("")
                  setIsSearchOpen(false)
                }}
                className="absolute right-3 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Autocomplete Search Dropdown */}
          {isSearchOpen && searchResults.length > 0 && (
            <div className="absolute left-0 right-0 mt-1 bg-slate-900 border border-slate-800 rounded-lg shadow-2xl overflow-hidden z-30">
              <div className="p-1.5 text-[9px] uppercase font-bold text-slate-500 border-b border-slate-800 px-3">
                Matching Parcels &amp; Signals
              </div>
              {searchResults.map((pin) => (
                <button
                  key={pin.id}
                  onClick={() => handleSelectSearchResult(pin)}
                  className="w-full text-left px-3 py-2.5 hover:bg-slate-800/80 flex items-center justify-between text-xs border-b border-slate-800/50 last:border-0 transition-colors"
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <div 
                        className="h-2 w-2 rounded-full shrink-0" 
                        style={{ backgroundColor: getPinColor(pin.type) }}
                      />
                      {pin.label}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-0.5">
                      {pin.address} • BBL: {pin.bbl} • {pin.neighborhood}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-[9px] font-mono border-slate-700 text-emerald-400">
                    {pin.impact}
                  </Badge>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 flex-wrap pointer-events-auto bg-slate-900/90 border border-slate-800 p-1 rounded-lg backdrop-blur-md shadow-xl">
          <button
            onClick={() => {
              setActiveFilter("all")
              setIsSearchOpen(false)
              setSelectedPin(null)
            }}
            className={cn(
              "px-3 py-1.5 rounded text-[11px] font-bold transition-all flex items-center gap-1.5",
              activeFilter === "all"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            )}
          >
            All ({pins.length})
          </button>

          <button
            onClick={() => {
              setActiveFilter(prev => prev === "transfer" ? "all" : "transfer")
              setIsSearchOpen(false)
            }}
            className={cn(
              "px-3 py-1.5 rounded text-[11px] font-bold transition-all flex items-center gap-1.5",
              activeFilter === "transfer"
                ? "bg-amber-500 text-slate-950 font-black shadow-sm"
                : "text-amber-400 hover:text-white hover:bg-slate-800"
            )}
          >
            <div className="h-2 w-2 rounded-full bg-amber-400" />
            Transfer Inventory
          </button>

          <button
            onClick={() => {
              setActiveFilter(prev => prev === "unlock" ? "all" : "unlock")
              setIsSearchOpen(false)
            }}
            className={cn(
              "px-3 py-1.5 rounded text-[11px] font-bold transition-all flex items-center gap-1.5",
              activeFilter === "unlock"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-emerald-400 hover:text-white hover:bg-slate-800"
            )}
          >
            <div className="h-2 w-2 rounded-full bg-emerald-400" />
            Approved Unlocks
          </button>

          <button
            onClick={() => {
              setActiveFilter(prev => prev === "rezoning" ? "all" : "rezoning")
              setIsSearchOpen(false)
            }}
            className={cn(
              "px-3 py-1.5 rounded text-[11px] font-bold transition-all flex items-center gap-1.5",
              activeFilter === "rezoning"
                ? "bg-red-600 text-white shadow-sm"
                : "text-red-400 hover:text-white hover:bg-slate-800"
            )}
          >
            <div className="h-2 w-2 rounded-full bg-red-400" />
            Rezoning Risk
          </button>
        </div>
      </div>

      {/* ================= LOADING SKELETON / MESSAGE OVERLAY ================= */}
      {API_KEY && !isTilesLoaded && !loadTimedOut && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm text-center p-6 transition-opacity">
          <div className="relative mb-4">
            <div className="h-14 w-14 rounded-full border-2 border-blue-500/20 border-t-blue-500 animate-spin" />
            <Building className="h-6 w-6 text-blue-400 absolute inset-0 m-auto" />
          </div>
          <p className="text-sm font-bold text-white uppercase tracking-tight">
            Loading map tiles &amp; NYC parcel layers...
          </p>
          <p className="text-xs text-slate-400 mt-1 max-w-sm">
            Connecting to Cushman GIS service &amp; preloading parcel geometry.
          </p>
        </div>
      )}

      {/* ================= 10-SECOND FALLBACK MESSAGE + PARCEL GRID ================= */}
      {API_KEY && !isTilesLoaded && loadTimedOut && (
        <div className="absolute inset-0 z-10 flex flex-col bg-slate-950/95 p-6 pt-20 overflow-y-auto">
          <div className="max-w-5xl mx-auto w-full space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-amber-500/30 bg-amber-950/30 p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-white uppercase">
                    Map tiles did not load. Using parcel grid fallback.
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    All {filteredPins.length} NYC parcels remain interactive below.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setLoadTimedOut(false)
                  setIsTilesLoaded(true)
                }}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-bold shrink-0"
              >
                Retry Map View
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredPins.map((pin) => (
                <div
                  key={pin.id}
                  onClick={() => setSelectedPin(pin)}
                  className="rounded-lg border border-slate-800 bg-slate-900/90 p-3.5 cursor-pointer hover:border-blue-500/60"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-white">{pin.label}</span>
                    <span className="text-xs font-black text-emerald-400 font-mono">{pin.impact}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">{pin.address} • BBL {pin.bbl}</p>
                  <p className="text-[11px] text-slate-300 mt-1">{pin.rights}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= GOOGLE MAP CONTAINER OR NO-KEY PARCEL GRID ================= */}
      {API_KEY ? (
        <APIProvider apiKey={API_KEY}>
          <Map
            defaultCenter={{ lat: 40.745, lng: -73.980 }}
            defaultZoom={isFullScreen ? 13 : 12}
            mapId="light-map-explorer" 
            disableDefaultUI={true}
            gestureHandling={isFullScreen ? 'greedy' : 'auto'}
            onTilesLoaded={() => setIsTilesLoaded(true)}
          >
            <MapController targetPin={targetPin} onTargetHandled={() => setTargetPin(null)} />

            {/* Only render pins when map is ready */}
            {(isTilesLoaded || loadTimedOut) && filteredPins.map((pin) => (
              <AdvancedMarker
                key={pin.id}
                position={pin.position}
                onClick={() => setSelectedPin(pin)}
              >
                <Pin 
                  background={getPinColor(pin.type)} 
                  borderColor={"#ffffff"} 
                  glyphColor={"#ffffff"} 
                  scale={selectedPin?.id === pin.id ? 1.3 : 1.05}
                />
              </AdvancedMarker>
            ))}

            {selectedPin && (
              <InfoWindow
                position={selectedPin.position}
                onCloseClick={() => setSelectedPin(null)}
              >
                <div className="p-0.5 min-w-[260px] text-slate-900 font-sans">
                  <div className="w-full mb-2.5 rounded-sm bg-slate-900 border border-slate-700 px-3 py-3 text-slate-100">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-blue-400">
                        Parcel Diagram
                      </span>
                      <span className="text-[9px] font-mono text-slate-300 bg-slate-800 px-1.5 py-0.5 rounded">
                        BBL: {selectedPin.bbl}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-white leading-snug">
                      {selectedPin.id === "y1"
                        ? "Parcel diagram - Block 100 Corridor, Long Island City"
                        : `Parcel diagram - ${selectedPin.label}, ${selectedPin.neighborhood}`}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-mono">
                      {selectedPin.address} • {selectedPin.rights}
                    </p>
                  </div>
                  
                  <div className="px-2 pb-2">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h3 className="font-bold text-[14px] leading-tight text-slate-950">{selectedPin.label}</h3>
                        <p className="text-[10px] text-slate-500 font-medium">{selectedPin.address} • {selectedPin.neighborhood}</p>
                      </div>
                      <button 
                        onClick={() => toggleWatchlist(selectedPin)}
                        className={cn(
                          "flex items-center gap-1 px-2 py-1 rounded border text-[10px] font-bold transition-all shrink-0",
                          watchlist.includes(selectedPin.id)
                            ? "bg-emerald-50 border-emerald-200 text-emerald-600 shadow-sm"
                            : "bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100"
                        )}
                      >
                        {watchlist.includes(selectedPin.id) ? (
                          <><Check className="h-3 w-3" /> Added</>
                        ) : (
                          <><BookmarkPlus className="h-3 w-3" /> + Watchlist</>
                        )}
                      </button>
                    </div>
                    
                    <p className="text-[12px] mt-1 font-medium text-slate-600 leading-snug">{selectedPin.detail}</p>
                    
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Zoning Context</p>
                        <p className="text-[11px] font-semibold text-slate-800">{selectedPin.rights}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Est. Unlock</p>
                        <p className="text-[13px] font-black text-emerald-600">
                          {selectedPin.impact}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </InfoWindow>
            )}
          </Map>
        </APIProvider>
      ) : (
        <div className="h-full w-full overflow-y-auto pt-24 pb-24 px-6 bg-slate-950">
          <div className="max-w-6xl mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-900/80 border border-slate-800 rounded-lg px-4 py-3">
              <div className="flex items-center gap-2.5">
                <MapPinIcon className="h-4 w-4 text-blue-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-200">
                  NYC Parcel Spatial Index ({filteredPins.length} parcels) — Set <code className="text-blue-400 font-mono">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> in <code className="text-blue-400 font-mono">.env.local</code> for street tiles
                </span>
              </div>
              <Badge variant="outline" className="border-slate-700 text-slate-400 text-[10px] font-mono w-fit">
                Demo Snapshot • Feb 2026
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredPins.map((pin) => (
                <div
                  key={pin.id}
                  onClick={() => setSelectedPin(pin)}
                  className={cn(
                    "rounded-lg border p-3.5 cursor-pointer transition-all bg-slate-900/90 hover:border-blue-500/60",
                    selectedPin?.id === pin.id ? "border-blue-500 ring-1 ring-blue-500/40" : "border-slate-800"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: getPinColor(pin.type) }}
                      />
                      <h4 className="text-xs font-bold text-white truncate">{pin.label}</h4>
                    </div>
                    <span className="text-xs font-black text-emerald-400 font-mono shrink-0">{pin.impact}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {pin.address} • {pin.neighborhood} • <span className="font-mono">BBL {pin.bbl}</span>
                  </p>
                  <p className="text-[11px] text-slate-300 mt-1.5 line-clamp-2">{pin.detail}</p>
                  <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-[10px] text-slate-400 font-medium truncate">{pin.rights}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleWatchlist(pin)
                      }}
                      className={cn(
                        "flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-bold transition-all shrink-0",
                        watchlist.includes(pin.id)
                          ? "bg-emerald-950/60 border-emerald-500/40 text-emerald-400"
                          : "bg-slate-800 border-slate-700 text-slate-300 hover:text-white"
                      )}
                    >
                      {watchlist.includes(pin.id) ? (
                        <><Check className="h-3 w-3" /> Added</>
                      ) : (
                        <><BookmarkPlus className="h-3 w-3" /> + Watchlist</>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= INSTITUTIONAL LEGEND OVERLAY ================= */}
      <div className="absolute bottom-6 left-6 z-10 w-64 pointer-events-none">
        <Card className="bg-slate-900/95 border-slate-800 p-3 shadow-2xl backdrop-blur-md pointer-events-auto">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 border-b border-slate-800 pb-1">
            Intelligence Key
          </p>
          <div className="space-y-1">
            {/* 1. REZONING RISKS */}
            <div className="flex items-center gap-3 py-1">
              <div className="h-5 w-5 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center shrink-0">
                <AlertCircle className="h-3 w-3 text-red-500" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white leading-none">1. Rezoning Risks</p>
                <p className="text-[9px] text-slate-400 font-medium tracking-tight mt-0.5">Active volatility (Red Pins)</p>
              </div>
            </div>

            {/* 2. TRANSFER INVENTORY */}
            <div className="flex items-center gap-3 py-1">
              <div className="h-5 w-5 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center shrink-0">
                <Coins className="h-3 w-3 text-amber-500" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white leading-none">2. Transfer Inventory</p>
                <p className="text-[9px] text-slate-400 font-medium tracking-tight mt-0.5">Air Rights Opportunity (Gold)</p>
              </div>
            </div>

            {/* 3. APPROVED UNLOCKS */}
            <div className="flex items-center gap-3 py-1">
              <div className="h-5 w-5 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-3 w-3 text-emerald-500" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white leading-none">3. Approved Unlocks</p>
                <p className="text-[9px] text-slate-400 font-medium tracking-tight mt-0.5">Verified Profit (Green)</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}