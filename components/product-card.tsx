"use client"

import { useState } from "react"
import Image from "next/image"
import { Heart, ShoppingCart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStore } from "@/hooks/use-store"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

interface ProductCardProps {
  product: any
  section: "products" | "cuisine" | "arogya"
}

export default function ProductCard({ product, section }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore()
  const { toast } = useToast()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      section,
    })
    toast({
      title: "Added to cart",
      description: `${product.name} added to your cart`,
    })
  }

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
      toast({
        title: "Removed from wishlist",
        description: `${product.name} removed from wishlist`,
      })
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        section,
      })
      toast({
        title: "Added to wishlist",
        description: `${product.name} added to wishlist`,
      })
    }
  }

  return (
    <Link href={`/product/${product.id}?section=${section}`}>
      <div
        className="bg-white rounded-lg border hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative h-48 bg-gray-100 overflow-hidden">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.discount && (
            <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              -{product.discount}%
            </div>
          )}

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              handleWishlist()
            }}
            title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={!!inWishlist}
            className="absolute top-3 left-3 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
          >
            <Heart className={`w-5 h-5 ${inWishlist ? "fill-red-500 text-red-500" : "text-gray-600"}`} aria-hidden="true" />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <p className="text-xs text-gray-500 mb-1 uppercase">{product.category || product.tribe}</p>
          <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.name}</h3>
          <p className="text-xs text-gray-600 mb-3 line-clamp-1">{product.description}</p>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-current" />
              ))}
            </div>
            <span className="text-xs text-gray-600">(2.1k reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-4">
            <span className="font-bold text-lg">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
            )}
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              handleAddToCart()
            }}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
        </div>
      </div>
    </Link>
  )
}
