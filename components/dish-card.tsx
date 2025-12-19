"use client"

import { ShoppingCart, Heart } from "lucide-react"
import { useState } from "react"

interface Dish {
  id: number
  name: string
  tribe: string
  price: number
  image: string
  description: string
}

interface DishCardProps {
  dish: Dish
}

export default function DishCard({ dish }: DishCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-border animate-fade-in">
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={dish.image || "/placeholder.svg"}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-2 right-2 p-2 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors"
        >
          <Heart
            className="w-5 h-5 transition-colors"
            fill={isFavorite ? "#dc2626" : "none"}
            stroke={isFavorite ? "#dc2626" : "#666"}
          />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-amber-600 font-semibold mb-1">{dish.tribe} Tribe</p>
        <h3 className="font-bold text-lg mb-1 text-foreground">{dish.name}</h3>
        <p className="text-sm text-foreground/60 mb-3">{dish.description}</p>

        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-foreground">₹{dish.price}</div>
          <button className="p-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors active:scale-95">
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
