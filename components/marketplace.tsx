"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Search, X } from "lucide-react"
import ProductCard from "./product-card"

interface MarketplaceProps {
  products: any[]
  section: "products" | "cuisine" | "arogya"
}

const CATEGORIES = {
  products: ["All Products", "Textiles", "Pottery", "Wood Crafts", "Jewelry", "Stone Crafts"],
  cuisine: ["All Dishes", "Rice Based", "Millet", "Sweets", "Snacks", "Honey"],
  arogya: ["All Herbs", "Roots", "Leaves", "Powders", "Seeds", "Blends"],
}

export default function Marketplace({ products, section }: MarketplaceProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Products")
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [sortBy, setSortBy] = useState("relevance")
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesCategory = selectedCategory === "All Products" || p.category === selectedCategory
        const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1]
        return matchesSearch && matchesCategory && matchesPrice
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "price-low":
            return a.price - b.price
          case "price-high":
            return b.price - a.price
          case "newest":
            return b.id - a.id
          default:
            return 0
        }
      })
  }, [products, searchQuery, selectedCategory, priceRange, sortBy])

  return (
    <div className="min-h-screen bg-background">
      {/* Search Bar */}
      <div className="bg-white border-b sticky top-0 z-30 py-4 px-4">
        <div className="max-w-7xl mx-auto flex gap-4">
          <div className="flex-1 flex items-center bg-gray-100 rounded-lg px-4">
            <Search className="w-5 h-5 text-gray-500" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 bg-transparent ml-2 flex-1"
            />
          </div>
          <Button onClick={() => setIsFilterOpen(!isFilterOpen)} variant="outline" className="md:hidden">
            Filters
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex gap-6 p-4 md:p-6">
        {/* Sidebar - Categories & Filters */}
        <aside className={`${isFilterOpen ? "block" : "hidden"} md:block md:w-64 space-y-6 animate-fade-in`}>
          {/* Categories */}
          <div className="bg-white rounded-lg p-4 border">
            <h3 className="font-bold text-lg mb-4 flex items-center justify-between">
              Categories
              <button onClick={() => setIsFilterOpen(false)} className="md:hidden" aria-label="Close filters" title="Close filters">
                <X className="w-5 h-5" />
              </button>
            </h3>
            <div className="space-y-3">
              {CATEGORIES[section as keyof typeof CATEGORIES].map((cat) => (
                <label
                  key={cat}
                  className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                >
                  <Checkbox checked={selectedCategory === cat} onCheckedChange={() => setSelectedCategory(cat)} />
                  <span className="text-sm">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div className="bg-white rounded-lg p-4 border">
            <h3 className="font-bold mb-4">Price Range</h3>
            <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={5000} step={50} className="mb-4" />
            <div className="text-sm text-gray-600">
              ₹{priceRange[0]} - ₹{priceRange[1]}
            </div>
          </div>

          {/* Sort */}
          <div className="bg-white rounded-lg p-4 border">
            <h3 className="font-bold mb-4">Sort By</h3>
            <div className="space-y-2">
              {[
                { value: "relevance", label: "Relevance" },
                { value: "price-low", label: "Price: Low to High" },
                { value: "price-high", label: "Price: High to Low" },
                { value: "newest", label: "Newest" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                >
                  <input
                    type="radio"
                    name="sort"
                    value={opt.value}
                    checked={sortBy === opt.value}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-600">Showing {filteredProducts.length} results</p>
            {searchQuery && (
              <Button variant="ghost" size="sm" onClick={() => setSearchQuery("")}>
                Clear search
              </Button>
            )}
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} section={section} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found. Try adjusting your filters.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
