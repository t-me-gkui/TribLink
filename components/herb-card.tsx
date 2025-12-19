"use client"

import { ChevronDown } from "lucide-react"
import { useState } from "react"

interface Herb {
  id: number
  name: string
  scientificName: string
  price: number
  image: string
  benefits: string[]
  properties: string
  usage: string
}

interface HerbCardProps {
  herb: Herb
}

export default function HerbCard({ herb }: HerbCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-border animate-fade-in">
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50">
        <img
          src={herb.image || "/placeholder.svg"}
          alt={herb.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
          Medicinal
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg text-foreground mb-1">{herb.name}</h3>
        <p className="text-xs text-green-600 italic mb-3">{herb.scientificName}</p>

        <div className="mb-4">
          <p className="text-sm font-semibold text-foreground/80 mb-2">Benefits:</p>
          <div className="flex flex-wrap gap-1">
            {herb.benefits.map((benefit) => (
              <span key={benefit} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                {benefit}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between px-3 py-2 bg-muted rounded-lg hover:bg-muted/80 transition-colors mb-3 text-sm"
        >
          <span className="font-semibold">Properties & Usage</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
        </button>

        {expanded && (
          <div className="space-y-2 mb-4 pb-4 border-b border-border animate-slide-down">
            <div>
              <p className="text-xs font-semibold text-foreground/70">Properties:</p>
              <p className="text-sm text-foreground/60">{herb.properties}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground/70">Usage:</p>
              <p className="text-sm text-foreground/60">{herb.usage}</p>
            </div>
          </div>
        )}

        <div className="text-xl font-bold text-foreground mb-3">₹{herb.price}</div>
        <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors active:scale-95 font-semibold">
          Add to Cart
        </button>
      </div>
    </div>
  )
}
