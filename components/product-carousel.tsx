"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useRef } from "react"

export default function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  const products = [
    { id: 1, name: "Tribal Honey", price: "₹599", icon: "🍯" },
    { id: 2, name: "Millet Flour", price: "₹199", icon: "🌾" },
    { id: 3, name: "Herbal Tea", price: "₹249", icon: "🫖" },
    { id: 4, name: "Spice Mix", price: "₹299", icon: "🌶️" },
    { id: 5, name: "Bamboo Shoots", price: "₹349", icon: "🎋" },
    { id: 6, name: "Wild Mushrooms", price: "₹449", icon: "🍄" },
  ]

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Quick Picks</h2>
      </div>

      <div className="relative group">
        <div ref={scrollRef} className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-40 bg-card rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300 cursor-pointer border border-border"
            >
              <div className="text-5xl mb-3">{product.icon}</div>
              <h3 className="font-semibold text-foreground mb-2 text-sm">{product.name}</h3>
              <p className="text-amber-600 font-bold">{product.price}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll("left")}
          className="absolute -left-4 top-1/2 -translate-y-1/2 p-2 bg-white border border-border rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute -right-4 top-1/2 -translate-y-1/2 p-2 bg-white border border-border rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  )
}
