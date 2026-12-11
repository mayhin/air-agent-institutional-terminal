"use client"

import React, { useState, useEffect, useMemo, useRef } from "react"
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
} from "@vis.gl/react-google-maps"
import { cn } from "@/lib/utils"
import {
  BookmarkPlus,
  Check,
  Search,
  AlertTriangle,
  Building,
  MapPin as MapPinIcon,
  X,
} from "lucide-react"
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
  statusLabel: string
  zoning: string
  lotArea: string
  far: string
  transferableSqFt: string
  valueLabel: string
}

export const pins: MapPin[] = [
  // REZONING SIGNALS (RED)
  { id: "r1", position: { lat: 40.7484, lng: -74.0019 }, type: "rezoning", label: "West Chelsea site 2 (Block 695)", address: "540 W 26th St", bbl: "1-00695-0001", neighborhood: "Chelsea", detail: "Different site from Case 3. Active regulatory volatility.", rights: "M1-5 to C6-3 Transition", impact: "$8.2M at risk", statusLabel: "Rezoning Risk", zoning: "M1-5 / C6-3", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "$8.2M at risk" },
  { id: "r2", position: { lat: 40.7061, lng: -74.0092 }, type: "rezoning", label: "FiDi East", address: "80 Pine St", bbl: "1-00041-0001", neighborhood: "Financial District", detail: "80 Pine St. Commercial-to-residential pivot.", rights: "Article 7-B Credits", impact: "Est. unlock: +$15.5M", statusLabel: "Rezoning Risk", zoning: "C5-5", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Est. unlock: +$15.5M" },
  { id: "r3", position: { lat: 40.7194, lng: -73.9512 }, type: "rezoning", label: "Williamsburg North", address: "145 N 7th St", bbl: "3-02324-0010", neighborhood: "Williamsburg", detail: "N 7th St. Mixed-use text amendment.", rights: "R6B to R7A Upzoning", impact: "Est. unlock: +$8.2M", statusLabel: "Rezoning Risk", zoning: "R6B / R7A", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Est. unlock: +$8.2M" },
  { id: "r4", position: { lat: 40.8075, lng: -73.9465 }, type: "rezoning", label: "Harlem Corridor", address: "215 W 125th St", bbl: "1-01962-0020", neighborhood: "Harlem", detail: "125th St. Density alignment shift.", rights: "C4-4D Density Bonus", impact: "Est. unlock: +$10.4M", statusLabel: "Rezoning Risk", zoning: "C4-4D", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Est. unlock: +$10.4M" },
  { id: "r5", position: { lat: 40.7549, lng: -73.9941 }, type: "rezoning", label: "Hudson Yards Phase 2", address: "500 11th Ave", bbl: "1-00705-0005", neighborhood: "Hudson Yards", detail: "11th Ave. High-impact FAR shift.", rights: "Special Hudson Yards District", impact: "Est. unlock: +$54.0M", statusLabel: "Rezoning Risk", zoning: "C6-4", lotArea: "Not stated", far: "15.0", transferableSqFt: "Not stated", valueLabel: "Est. unlock: +$54.0M" },
  { id: "r6", position: { lat: 40.6765, lng: -73.9882 }, type: "rezoning", label: "Gowanus Canal", address: "365 4th Ave", bbl: "3-00462-0012", neighborhood: "Gowanus", detail: "4th Ave Corridor. Implementation phase.", rights: "Mandatory Housing (MIH)", impact: "Est. unlock: +$22.1M", statusLabel: "Rezoning Risk", zoning: "M2-1 / R7-2", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Est. unlock: +$22.1M" },
  { id: "r7", position: { lat: 40.7247, lng: -73.9977 }, type: "rezoning", label: "SoHo/NoHo Plan", address: "560 Broadway", bbl: "1-00512-0008", neighborhood: "SoHo", detail: "Broadway & Prince. Institutional density shift.", rights: "Quality Housing Program", impact: "Est. unlock: +$19.8M", statusLabel: "Rezoning Risk", zoning: "M1-5/R9X", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Est. unlock: +$19.8M" },
  { id: "r8", position: { lat: 40.7550, lng: -73.9710 }, type: "rezoning", label: "East Midtown (Case 1)", address: "200 Park Avenue, New York, NY 10166", bbl: "1-01280-0014", neighborhood: "Midtown East", detail: "Case 1 subject site. 48,000 sq ft transferable @ $938/BSF.", rights: "C5-3 • Max FAR 12.0", impact: "Subject value: $45.0M", statusLabel: "Rezoning Risk", zoning: "C5-3", lotArea: "15,000 sq ft", far: "12.0", transferableSqFt: "48,000 sq ft", valueLabel: "$45.0M" },

  // TRANSFER INVENTORY (AMBER / GOLD)
  { id: "y1", position: { lat: 40.7488, lng: -73.9446 }, type: "transfer", label: "LIC site 2 (REP-001)", address: "24-02 44th Rd", bbl: "4-00100-0001", neighborhood: "Long Island City", detail: "Different site from Case 2. 32,010 sq ft × $375/BSF spread.", rights: "TDR / Inclusionary Rights", impact: "Spread gain: +$12.0M", statusLabel: "Transfer Inventory", zoning: "C6-4 / C6-5", lotArea: "Not stated", far: "5.0 to 8.0", transferableSqFt: "32,010 sq ft", valueLabel: "+$12.0M (Spread gain)" },
  { id: "y2", position: { lat: 40.7527, lng: -73.9772 }, type: "transfer", label: "Grand Central Terminal", address: "89 E 42nd St", bbl: "1-01280-0001", neighborhood: "Midtown East", detail: "Park Ave landmark lot (separate from 1-01280-0014).", rights: "C5-3 • FAR 12.0", impact: "Transfer value: +$42.1M", statusLabel: "Transfer Inventory", zoning: "C5-3", lotArea: "Not stated", far: "12.0", transferableSqFt: "Not stated", valueLabel: "Transfer value: +$42.1M" },
  { id: "y3", position: { lat: 40.7478, lng: -73.9438 }, type: "transfer", label: "Court Square TDR", address: "44-16 23rd St", bbl: "4-00078-0022", neighborhood: "Long Island City", detail: "44-16 23rd St. High-density assemblage.", rights: "M1-5/R9 Excess FAR", impact: "Transfer value: +$13.5M", statusLabel: "Transfer Inventory", zoning: "M1-5/R9", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Transfer value: +$13.5M" },
  { id: "y4", position: { lat: 40.7749, lng: -73.9654 }, type: "transfer", label: "UES Development Site", address: "135 E 72nd St", bbl: "1-01407-0015", neighborhood: "Upper East Side", detail: "E 72nd St. Unused FAR: 18.5k sq ft.", rights: "Excess Floor Area", impact: "Transfer value: +$11.2M", statusLabel: "Transfer Inventory", zoning: "R10", lotArea: "Not stated", far: "Not stated", transferableSqFt: "18,500 sq ft", valueLabel: "Transfer value: +$11.2M" },
  { id: "y5", position: { lat: 40.7013, lng: -73.9888 }, type: "transfer", label: "DUMBO Waterfront", address: "55 Main St", bbl: "3-00019-0001", neighborhood: "DUMBO", detail: "Main St. Inventory for over-build.", rights: "Air Rights Easement", impact: "Transfer value: +$13.9M", statusLabel: "Transfer Inventory", zoning: "M1-4/R8A", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Transfer value: +$13.9M" },
  { id: "y6", position: { lat: 40.7447, lng: -73.9485 }, type: "transfer", label: "Long Island City (Case 2)", address: "41-15 Crescent St, Long Island City, Queens", bbl: "4-00073-0001", neighborhood: "Long Island City", detail: "Feb 2026 demo data • DOB Alt-1 Filing #12398402 does not create TDR.", rights: "C4-6 / Special District", impact: "Verified unlock: $0", statusLabel: "Transfer Inventory", zoning: "C4-6", lotArea: "Not stated", far: "Not stated", transferableSqFt: "0 sq ft", valueLabel: "$0 (Stop, no TDR)" },
  { id: "y7", position: { lat: 40.7412, lng: -74.0045 }, type: "transfer", label: "Meatpacking TDR", address: "415 W 13th St", bbl: "1-00628-0001", neighborhood: "Meatpacking", detail: "9th Ave & 14th St. Commercial air rights.", rights: "Special West Chelsea Dist.", impact: "Transfer value: +$18.2M", statusLabel: "Transfer Inventory", zoning: "M1-5", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Transfer value: +$18.2M" },
  { id: "y8", position: { lat: 40.6917, lng: -73.9836 }, type: "transfer", label: "Downtown BK Alpha", address: "1 Dekalb Ave", bbl: "3-00149-0001", neighborhood: "Downtown Brooklyn", detail: "Albee Square West. Excess tower capacity.", rights: "C6-4 General Residence", impact: "Transfer value: +$21.4M", statusLabel: "Transfer Inventory", zoning: "C6-4", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Transfer value: +$21.4M" },

  // APPROVED UNLOCKS (BLUE)
  { id: "g1", position: { lat: 40.7411, lng: -73.9897 }, type: "transfer", label: "West Chelsea (Case 3)", address: "West Chelsea Assemblage", bbl: "1-00376-0011/0013", neighborhood: "West Chelsea", detail: "Case 3 subject site. Prior agreement review pending.", rights: "C6-4M / Historic District", impact: "Withheld - pending evidence", statusLabel: "Amber - Withheld", zoning: "C6-4M", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Withheld", valueLabel: "Withheld, no figure released" },
  { id: "g2", position: { lat: 40.7128, lng: -74.0060 }, type: "unlock", label: "Civic Center Validation", address: "250 Broadway", bbl: "1-00121-0001", neighborhood: "Civic Center", detail: "Realized financial upside.", rights: "Commercial (C6-4)", impact: "Approved unlock: +$9.2M", statusLabel: "Approved Unlock", zoning: "C6-4", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Approved unlock: +$9.2M" },
  { id: "g3", position: { lat: 40.7725, lng: -73.9835 }, type: "unlock", label: "Lincoln Center North", address: "1880 Broadway", bbl: "1-01140-0020", neighborhood: "Upper West Side", detail: "Broadway Transit Bonus. +25k sq ft validated.", rights: "R10 Inclusionary Housing", impact: "Approved unlock: +$10.2M", statusLabel: "Approved Unlock", zoning: "R10 / C4-7", lotArea: "Not stated", far: "Not stated", transferableSqFt: "25,000 sq ft", valueLabel: "Approved unlock: +$10.2M" },
  { id: "g4", position: { lat: 40.6925, lng: -73.9903 }, type: "unlock", label: "Brooklyn Heights Upside", address: "100 Pierrepont St", bbl: "3-00240-0005", neighborhood: "Brooklyn Heights", detail: "Height increase approval confirmed.", rights: "Landmarks Variance", impact: "Approved unlock: +$7.8M", statusLabel: "Approved Unlock", zoning: "R6 / LH-1", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Approved unlock: +$7.8M" },
  { id: "g5", position: { lat: 40.7458, lng: -73.9592 }, type: "unlock", label: "Gantry Plaza Alpha", address: "47-20 Center Blvd", bbl: "4-00021-0010", neighborhood: "Long Island City", detail: "Center Blvd. Waterfront density locked.", rights: "Special LIC District", impact: "Approved unlock: +$12.7M", statusLabel: "Approved Unlock", zoning: "C6-3 / LIC", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Approved unlock: +$12.7M" },
  { id: "g6", position: { lat: 40.7030, lng: -74.0150 }, type: "unlock", label: "Battery Park West", address: "220 West St", bbl: "1-00016-0001", neighborhood: "Battery Park", detail: "Resiliency capitalization.", rights: "Public Plaza Bonus", impact: "Approved unlock: +$8.7M", statusLabel: "Approved Unlock", zoning: "C6-4", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Approved unlock: +$8.7M" },
  { id: "g7", position: { lat: 40.7460, lng: -74.0050 }, type: "unlock", label: "Chelsea High Line", address: "520 W 23rd St", bbl: "1-00700-0018", neighborhood: "Chelsea", detail: "Elevated park density bonus.", rights: "Special West Chelsea Dist.", impact: "Approved unlock: +$34.2M", statusLabel: "Approved Unlock", zoning: "C6-3 / WCH", lotArea: "Not stated", far: "Not stated", transferableSqFt: "Not stated", valueLabel: "Approved unlock: +$34.2M" },
  { id: "g8", position: { lat: 40.7830, lng: -73.9710 }, type: "unlock", label: "UWS Transit Unlock", address: "230 W 79th St", bbl: "1-01200-0030", neighborhood: "Upper West Side", detail: "Transit-oriented development.", rights: "Subway Improvement Bonus", impact: "Approved unlock: +$16.9M", statusLabel: "Approved Unlock", zoning: "C4-6A", lotArea: "Not stated", far: "10.0", transferableSqFt: "Not stated", valueLabel: "Approved unlock: +$16.9M" },
]

type FilterType = "all" | "transfer" | "unlock" | "rezoning"

function MapController({
  targetPin,
  onTargetHandled,
  filteredPins,
  activeFilter,
}: {
  targetPin: MapPin | null
  onTargetHandled: () => void
  filteredPins: MapPin[]
  activeFilter: FilterType
}) {
  const map = useMap()
  useEffect(() => {
    if (map && targetPin) {
      map.panTo(targetPin.position)
      map.setZoom(15)
      onTargetHandled()
    }
  }, [map, targetPin, onTargetHandled])

  useEffect(() => {
    if (!map || targetPin || filteredPins.length === 0) return
    if (activeFilter !== "all" && typeof google !== "undefined" && google.maps) {
      const bounds = new google.maps.LatLngBounds()
      filteredPins.forEach((p) => bounds.extend(p.position))
      map.fitBounds(bounds, 48)
    }
  }, [map, activeFilter, filteredPins, targetPin])
  return null
}

function SiteSatelliteThumbnail({ pin }: { pin: MapPin }) {
  const pinColor = pin.type === "rezoning" ? "#EF4444" : pin.type === "transfer" ? "#F59E0B" : "#3B82F6"

  return (
    <div className="w-full rounded-md overflow-hidden border border-[#A7F3D0] bg-[#ECFDF5]">
      {!API_KEY ? (
        <div className="h-[112px] w-full flex flex-col items-center justify-center p-3 text-center bg-[#ECFDF5] text-[#065F46]">
          <MapPinIcon className="h-5 w-5 text-[#059669] mb-1" strokeWidth={1.75} />
          <div className="text-xs font-semibold text-slate-900 leading-snug">{pin.address}</div>
          <div className="text-[10px] font-mono text-[#065F46] mt-0.5">
            Image unavailable, Feb 2026 demo data
          </div>
        </div>
      ) : (
        <div className="h-[132px] w-full relative">
          <Map
            key={pin.id}
            defaultCenter={pin.position}
            center={pin.position}
            defaultZoom={17}
            zoom={17}
            mapId="popup-satellite-map"
            mapTypeId="satellite"
            disableDefaultUI={true}
            gestureHandling="none"
          >
            <AdvancedMarker position={pin.position}>
              <Pin background={pinColor} borderColor="#FFFFFF" glyphColor="#FFFFFF" scale={1.1} />
            </AdvancedMarker>
          </Map>
        </div>
      )}
      <div className="px-2.5 py-1 bg-[#ECFDF5] border-t border-[#A7F3D0] flex items-center justify-between gap-2 text-[10px] text-[#065F46] font-medium">
        <span>{API_KEY ? "Map view, Feb 2026 demo data" : "Feb 2026 demo data"}</span>
        <span className="font-mono whitespace-nowrap">{pin.position.lat.toFixed(4)}, {pin.position.lng.toFixed(4)}</span>
      </div>
    </div>
  )
}

function ParcelDetailsTable({ pin }: { pin: MapPin }) {
  return (
    <div className="w-full rounded-md bg-emerald-50/70 border border-emerald-200 p-2.5 text-slate-900">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
          PARCEL RECORD
        </span>
        <span className="text-[10px] font-mono text-slate-700">BBL: {pin.bbl}</span>
      </div>
      <div className="text-[11px] leading-snug space-y-0.5">
        <div className="font-semibold text-slate-900">{pin.address}</div>
        <div className="text-slate-600">{pin.neighborhood} • {pin.statusLabel}</div>
        <div className="text-slate-700">{pin.detail}</div>
      </div>
    </div>
  )
}

export function MapView({
  isFullScreen = false,
  initialFocusId,
}: {
  isFullScreen?: boolean
  initialFocusId?: string
}) {
  const [selectedPin, setSelectedPin] = useState<MapPin | null>(null)
  const [targetPin, setTargetPin] = useState<MapPin | null>(null)
  const [watchlist, setWatchlist] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const headerBarRef = useRef<HTMLDivElement>(null)
  const [isTilesLoaded, setIsTilesLoaded] = useState(false)
  const [loadTimedOut, setLoadTimedOut] = useState(false)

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
    localStorage.removeItem("air-agent-watchlist")
    const saved = localStorage.getItem("cw-watchlist-v2")
    if (saved) setWatchlist(JSON.parse(saved))
  }, [])

  useEffect(() => {
    if (initialFocusId) {
      const match = pins.find((p) => p.id === initialFocusId)
      if (match) {
        setSelectedPin(match)
        setTargetPin(match)
      }
    }
  }, [initialFocusId])

  useEffect(() => {
    if (!API_KEY) return
    const timer = setTimeout(() => {
      if (!isTilesLoaded) setLoadTimedOut(true)
    }, 10000)
    return () => clearTimeout(timer)
  }, [isTilesLoaded])

  const toggleWatchlist = (pin: MapPin) => {
    const currentWatchlist = JSON.parse(localStorage.getItem("cw-watchlist-v2") || "[]")
    const updated = currentWatchlist.includes(pin.id)
      ? currentWatchlist.filter((id: string) => id !== pin.id)
      : [...currentWatchlist, pin.id]
    setWatchlist(updated)
    localStorage.setItem("cw-watchlist-v2", JSON.stringify(updated))
    window.dispatchEvent(new Event("storage"))
  }

  const getPinColor = (type: string) => {
    switch (type) {
      case "rezoning":
        return "#EF4444"
      case "transfer":
        return "#F59E0B"
      case "unlock":
        return "#3B82F6"
      default:
        return "#3B82F6"
    }
  }

  const filteredPins = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return pins.filter((pin) => {
      const matchesType = activeFilter === "all" || pin.type === activeFilter
      if (!matchesType) return false
      if (!q) return true
      return (
        pin.label.toLowerCase().includes(q) ||
        pin.address.toLowerCase().includes(q) ||
        pin.bbl.toLowerCase().includes(q) ||
        pin.neighborhood.toLowerCase().includes(q) ||
        pin.rights.toLowerCase().includes(q)
      )
    })
  }, [activeFilter, searchQuery])

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    const q = searchQuery.toLowerCase()
    return pins
      .filter(
        (p) =>
          p.label.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          p.bbl.toLowerCase().includes(q) ||
          p.neighborhood.toLowerCase().includes(q)
      )
      .slice(0, 6)
  }, [searchQuery])

  const handleSelectPin = (pin: MapPin) => {
    setSelectedPin(pin)
    setTargetPin(pin)
    setIsSearchOpen(false)
  }

  // Toolbar ABOVE the map (never floating over pins)
  const Toolbar = (
    <div
      ref={headerBarRef}
      className="px-4 py-2.5 border-b border-[#A7F3D0] bg-[#ECFDF5] flex flex-wrap items-center justify-between gap-3 shrink-0 z-20"
    >
      <div className="relative flex-1 min-w-[180px]">
        <div className="relative flex items-center">
          <Search className="absolute left-3 h-4 w-4 text-[#065F46] pointer-events-none" strokeWidth={1.75} />
          <Input
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setIsSearchOpen(true)
            }}
            onFocus={() => setIsSearchOpen(true)}
            placeholder="Search address or BBL"
            className="h-9 w-full pl-9 pr-8 bg-[#F0FDF4] border-[#A7F3D0] text-slate-900 placeholder:text-[#065F46]/60 rounded-md text-xs focus-visible:ring-emerald-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("")
                setIsSearchOpen(false)
              }}
              className="absolute right-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
        </div>

        {isSearchOpen && searchResults.length > 0 && (
          <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-md shadow-lg overflow-hidden z-30">
            {searchResults.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => {
                  setSearchQuery(pin.label)
                  handleSelectPin(pin)
                }}
                className="w-full text-left px-3 py-2 hover:bg-emerald-50 flex items-center justify-between text-xs border-b border-slate-100 last:border-0 cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: getPinColor(pin.type) }}
                  />
                  <span className="font-semibold text-slate-900 truncate">{pin.label}</span>
                  <span className="text-slate-500 font-mono text-[11px] shrink-0">{pin.bbl}</span>
                </div>
                <span className="text-emerald-700 font-mono text-[11px] shrink-0">{pin.impact}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filter Dropdown */}
      <select
        aria-label="Filter parcels"
        value={activeFilter}
        onChange={(e) => {
          setActiveFilter(e.target.value as FilterType)
          setIsSearchOpen(false)
        }}
        className="h-9 px-3 rounded-md bg-[#F0FDF4] border border-[#A7F3D0] text-xs font-semibold text-[#065F46] focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
      >
        <option value="all">All ({pins.length})</option>
        <option value="transfer">Transfer Inventory ({pins.filter((p) => p.type === "transfer").length})</option>
        <option value="rezoning">Rezoning Risk ({pins.filter((p) => p.type === "rezoning").length})</option>
        <option value="unlock">Approved ({pins.filter((p) => p.type === "unlock").length})</option>
      </select>

      <span className="text-[11px] font-medium text-[#065F46] bg-[#D1FAE5] border border-[#A7F3D0] px-2 py-1 rounded">
        3 active sites in demo • {filteredPins.length}/{pins.length} shown
      </span>

      {/* Intelligence Legend in Toolbar */}
      <div className="flex items-center gap-3 text-[11px] text-slate-700 font-medium shrink-0">
        <span className="text-slate-500 uppercase font-semibold tracking-wider">Districts / Signals:</span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Rezoning
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Transfer
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500" /> Approved
        </span>
      </div>
    </div>
  )

  const MapOrFallbackCanvas = !API_KEY ? (
    <div className="flex-1 overflow-y-auto p-4 bg-[#F0FDF4] space-y-3">
      <div className="flex items-center justify-between gap-2 bg-[#ECFDF5] border border-[#A7F3D0] rounded-md px-3.5 py-2 shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <MapPinIcon className="h-4 w-4 text-[#059669] shrink-0" strokeWidth={1.75} />
          <span className="text-xs font-medium text-[#065F46] leading-snug">
            Map tiles unavailable locally. Using parcel grid fallback. Live site uses Google Maps.
          </span>
        </div>
        <Badge variant="outline" className="border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46] text-[10px] font-mono shrink-0">
          {filteredPins.length} of {pins.length}
        </Badge>
      </div>

      <div
        className={cn(
          "grid gap-3",
          isFullScreen ? "grid-cols-1 2xl:grid-cols-3" : "grid-cols-1 2xl:grid-cols-2"
        )}
      >
        {(isFullScreen ? filteredPins : filteredPins.slice(0, 6)).map((pin) => (
          <div
            key={pin.id}
            onClick={() => handleSelectPin(pin)}
            className={cn(
              "rounded-lg border p-3 cursor-pointer transition-colors bg-[#F8FFFC] hover:border-[#059669] flex flex-col justify-between gap-2 shadow-xs",
              selectedPin?.id === pin.id ? "border-[#059669] ring-1 ring-emerald-500/30 bg-[#D1FAE5]/40" : "border-[#A7F3D0]"
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: getPinColor(pin.type) }}
                  />
                  <h4 className="text-xs font-semibold text-slate-900 truncate">{pin.label}</h4>
                </div>
                <Badge variant="outline" className="text-[9.5px] border-slate-200 bg-slate-50 text-slate-700 shrink-0">
                  {pin.statusLabel}
                </Badge>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                {pin.address} • <span className="font-mono text-slate-700">BBL {pin.bbl}</span>
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono font-semibold text-emerald-700">{pin.impact}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleWatchlist(pin)
                }}
                className={cn(
                  "flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-semibold cursor-pointer whitespace-nowrap shrink-0",
                  watchlist.includes(pin.id)
                    ? "bg-[#D1FAE5] border-[#059669] text-[#065F46]"
                    : "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46] hover:bg-[#D1FAE5]"
                )}
              >
                {watchlist.includes(pin.id) ? (
                  <>
                    <Check className="h-3 w-3" /> Added to Watchlist
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="h-3 w-3" /> + Watchlist
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div className="relative flex-1 min-h-0">
      {!isTilesLoaded && !loadTimedOut && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 text-center p-6">
          <div className="relative mb-3">
            <div className="h-12 w-12 rounded-full border-2 border-emerald-200 border-t-emerald-600 animate-spin" />
            <Building className="h-5 w-5 text-emerald-600 absolute inset-0 m-auto" strokeWidth={1.75} />
          </div>
          <p className="text-sm font-semibold text-slate-900 tracking-tight">Loading map</p>
        </div>
      )}

      {!isTilesLoaded && loadTimedOut && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 p-6 text-center">
          <AlertTriangle className="h-6 w-6 text-amber-500 mb-2" strokeWidth={1.75} />
          <p className="text-sm font-semibold text-slate-900">Map tiles did not load. Using parcel grid fallback.</p>
        </div>
      )}

      <APIProvider apiKey={API_KEY}>
        <Map
          defaultCenter={{ lat: 40.752, lng: -73.978 }}
          defaultZoom={13}
          mapId="light-map-explorer"
          disableDefaultUI={false}
          zoomControl={true}
          streetViewControl={false}
          mapTypeControl={false}
          fullscreenControl={false}
          gestureHandling={isFullScreen ? "greedy" : "auto"}
          onTilesLoaded={() => setIsTilesLoaded(true)}
        >
          <MapController
            targetPin={targetPin}
            onTargetHandled={() => setTargetPin(null)}
            filteredPins={filteredPins}
            activeFilter={activeFilter}
          />

          {(isTilesLoaded || loadTimedOut) &&
            filteredPins.map((pin) => (
              <AdvancedMarker key={pin.id} position={pin.position} onClick={() => setSelectedPin(pin)}>
                <Pin
                  background={getPinColor(pin.type)}
                  borderColor="#FFFFFF"
                  glyphColor="#FFFFFF"
                  scale={selectedPin?.id === pin.id ? 1.55 : 1.3}
                />
              </AdvancedMarker>
            ))}

          {selectedPin && (
            <InfoWindow position={selectedPin.position} onCloseClick={() => setSelectedPin(null)}>
              <div className="p-1 w-[330px] max-w-full bg-white text-slate-900 font-sans space-y-2.5 overflow-x-hidden">
                <SiteSatelliteThumbnail pin={selectedPin} />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-xs text-slate-900 leading-snug">{selectedPin.label}</h3>
                  <button
                    type="button"
                    onClick={() => toggleWatchlist(selectedPin)}
                    className={cn(
                      "flex items-center gap-1 px-2.5 py-1 rounded border text-[11px] font-semibold shrink-0 cursor-pointer whitespace-nowrap",
                      watchlist.includes(selectedPin.id)
                        ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                        : "bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700"
                    )}
                  >
                    {watchlist.includes(selectedPin.id) ? (
                      <>
                        <Check className="h-3 w-3" /> Added to Watchlist
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="h-3 w-3" /> + Watchlist
                      </>
                    )}
                  </button>
                </div>

                <table className="w-full text-left border-collapse text-[11px] border border-[#A7F3D0] rounded overflow-hidden table-fixed">
                  <tbody>
                    <tr className="border-b border-[#A7F3D0]/60 bg-[#F0FDF4]">
                      <th className="py-1 px-2 font-semibold text-[#065F46] w-[88px] align-top">Address</th>
                      <td className="py-1 px-2 text-slate-900 font-medium break-words whitespace-normal">{selectedPin.address}</td>
                    </tr>
                    <tr className="border-b border-[#A7F3D0]/60">
                      <th className="py-1 px-2 font-semibold text-[#065F46] align-top">BBL</th>
                      <td className="py-1 px-2 font-mono text-slate-900 break-words whitespace-normal">{selectedPin.bbl}</td>
                    </tr>
                    <tr className="border-b border-[#A7F3D0]/60 bg-[#F0FDF4]">
                      <th className="py-1 px-2 font-semibold text-[#065F46] align-top">Zoning</th>
                      <td className="py-1 px-2 font-mono text-slate-900 break-words whitespace-normal">{selectedPin.zoning}</td>
                    </tr>
                    <tr className="border-b border-[#A7F3D0]/60">
                      <th className="py-1 px-2 font-semibold text-[#065F46] align-top">Lot Area</th>
                      <td className="py-1 px-2 font-mono text-slate-900 break-words whitespace-normal">{selectedPin.lotArea}</td>
                    </tr>
                    <tr className="border-b border-[#A7F3D0]/60 bg-[#F0FDF4]">
                      <th className="py-1 px-2 font-semibold text-[#065F46] align-top">FAR</th>
                      <td className="py-1 px-2 font-mono text-slate-900 break-words whitespace-normal">{selectedPin.far}</td>
                    </tr>
                    <tr className="border-b border-[#A7F3D0]/60">
                      <th className="py-1 px-2 font-semibold text-[#065F46] align-top">Transferable</th>
                      <td className="py-1 px-2 font-mono text-slate-900 break-words whitespace-normal">{selectedPin.transferableSqFt}</td>
                    </tr>
                    <tr className="bg-[#ECFDF5]">
                      <th className="py-1 px-2 font-semibold text-[#065F46] align-top">Value</th>
                      <td className="py-1 px-2 font-mono font-bold text-[#065F46] break-words whitespace-normal">{selectedPin.valueLabel}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </InfoWindow>
          )}
        </Map>
      </APIProvider>
    </div>
  )

  if (!isFullScreen) {
    return (
      <div className="flex flex-col h-full w-full overflow-hidden bg-white">
        {Toolbar}
        {MapOrFallbackCanvas}
      </div>
    )
  }

  // Full-Screen Zoning Map: Toolbar above + Left Data Panel + Map Canvas
  return (
    <div className="flex flex-col h-full w-full overflow-hidden bg-[#F0FDF4]">
      {Toolbar}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Left Data Panel */}
        <aside className="w-[340px] shrink-0 border-r border-[#A7F3D0] bg-[#F8FFFC] flex-col overflow-hidden hidden md:flex">
          <div className="p-3.5 border-b border-[#A7F3D0] flex items-center justify-between bg-[#ECFDF5]">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
              Site Index ({filteredPins.length})
            </span>
          </div>

          {/* Selected Site Details */}
          {selectedPin && (
            <div className="p-3.5 border-b border-[#A7F3D0] bg-[#ECFDF5] space-y-2.5 shrink-0 z-10">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-slate-900 leading-snug">{selectedPin.label}</h4>
                <button
                  type="button"
                  onClick={() => toggleWatchlist(selectedPin)}
                  className={cn(
                    "flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-semibold shrink-0 cursor-pointer",
                    watchlist.includes(selectedPin.id)
                      ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                  )}
                >
                  {watchlist.includes(selectedPin.id) ? (
                    <>
                      <Check className="h-3 w-3" /> Added to Watchlist
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-3 w-3" /> + Watchlist
                    </>
                  )}
                </button>
              </div>
              <ParcelDetailsTable pin={selectedPin} />
              <table className="w-full text-left border-collapse text-xs">
                <tbody>
                  <tr className="border-b border-slate-200/80">
                    <th className="py-1 text-[10px] uppercase text-slate-500 font-semibold">ZONING CONTEXT</th>
                    <td className="py-1 text-right text-slate-800 font-medium">{selectedPin.rights}</td>
                  </tr>
                  <tr>
                    <th className="py-1 text-[10px] uppercase text-slate-500 font-semibold">METRIC</th>
                    <td className="py-1 text-right font-mono font-semibold text-emerald-700">{selectedPin.impact}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Site List */}
          <div className="flex-1 min-h-0 overflow-y-auto p-2.5 space-y-1.5">
            {filteredPins.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => handleSelectPin(pin)}
                className={cn(
                  "w-full text-left p-2.5 rounded-md border transition-colors cursor-pointer",
                  selectedPin?.id === pin.id
                    ? "bg-[#D1FAE5] border-[#059669] text-[#065F46]"
                    : "bg-[#F0FDF4]/60 border-[#A7F3D0] text-slate-800 hover:border-[#059669] hover:bg-[#ECFDF5]"
                )}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <span className="text-xs font-semibold flex items-center gap-1.5 leading-snug">
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: getPinColor(pin.type) }}
                    />
                    {pin.label}
                  </span>
                  <span className="text-[11px] font-mono text-emerald-700 shrink-0">
                    {pin.impact.split(": ")[1] || pin.impact}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 font-mono">
                  {pin.bbl} • {pin.neighborhood}
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Map Canvas */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0">{MapOrFallbackCanvas}</div>
      </div>
    </div>
  )
}
