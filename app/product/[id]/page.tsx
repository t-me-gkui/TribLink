"use client"

import { useState } from "react"
import { useParams, useSearchParams } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart, Share2, Star } from "lucide-react"
import { useStore } from "@/hooks/use-store"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

// Product database
const ALL_PRODUCTS: any = {
  products: [
    {
      id: 1,
      name: "Handwoven Tribal Basket",
      category: "Textiles",
      price: 1299,
      originalPrice: 1699,
      discount: 24,
      rating: 4.5,
      reviews: 2100,
      image: "/handwoven-basket-tribal-craft.jpg",
      description: "Authentic handwoven basket from tribal artisans. Perfect for storage and decoration.",
      fullDescription:
        "This stunning handwoven tribal basket is crafted by skilled artisans using traditional techniques passed down through generations. Made from natural fibers, each basket is unique and carries the heritage of tribal communities. Perfect for home decoration, storage, or gifting.",
      tribe: "Forest Communities",
      artisan: "Local Tribal Weavers",
      materials: ["Natural fibers", "Plant-based dyes"],
      careInstructions: "Keep away from moisture. Dust regularly with a soft cloth.",
      inStock: true,
    },
    {
      id: 2,
      name: "Tribal Wooden Mask",
      category: "Wood Crafts",
      price: 2499,
      originalPrice: 3299,
      discount: 24,
      rating: 4.8,
      reviews: 856,
      image: "/wooden-mask-tribal.jpg",
      description: "Hand-carved wooden mask representing tribal folklore and traditions.",
      fullDescription:
        "A magnificent hand-carved wooden mask carved from sustainable wood by experienced tribal artisans. Each mask tells a story of tribal folklore and spiritual traditions. This piece is both a collector's item and a meaningful decoration.",
      tribe: "Central India Tribal Communities",
      artisan: "Master Wood Carvers",
      materials: ["Sustainable wood", "Natural finishes"],
      careInstructions: "Keep away from direct sunlight. Apply wood oil occasionally to maintain shine.",
      inStock: true,
    },
    {
      id: 3,
      name: "Hand-Painted Tribal Fabric",
      category: "Textiles",
      price: 899,
      originalPrice: 1199,
      discount: 25,
      rating: 4.6,
      reviews: 1234,
      image: "/hand-painted-fabric-tribal.jpg",
      description: "Vibrant hand-painted fabric with traditional tribal patterns and designs.",
      fullDescription:
        "This beautiful hand-painted fabric showcases intricate tribal patterns in vibrant colors. Each design is meticulously painted by hand, making every piece unique. Perfect for creating traditional garments, wall hangings, or home decor.",
      tribe: "Northeast India",
      artisan: "Tribal Textile Artists",
      materials: ["100% Cotton", "Natural dyes"],
      careInstructions: "Wash in cold water. Dry in shade to preserve colors.",
      inStock: true,
    },
    {
      id: 4,
      name: "Tribal Stone Figurine",
      category: "Stone Crafts",
      price: 3999,
      originalPrice: 4999,
      discount: 20,
      rating: 4.7,
      reviews: 456,
      image: "/stone-carved-figurine.jpg",
      description: "Intricately carved stone figurine depicting tribal deities and spiritual figures.",
      fullDescription:
        "A masterpiece of stone carving, this figurine is intricately carved to depict tribal deities and spiritual guardians. Created using traditional chiseling techniques, each piece is a testament to the artistic excellence of tribal craftsmen.",
      tribe: "Tribal Communities",
      artisan: "Expert Stone Sculptors",
      materials: ["Natural stone", "Hand-carved"],
      careInstructions: "Handle with care. Can be displayed indoors or outdoors.",
      inStock: true,
    },
    {
      id: 5,
      name: "Beaded Tribal Jewelry",
      category: "Jewelry",
      price: 1599,
      originalPrice: 1999,
      discount: 20,
      rating: 4.9,
      reviews: 678,
      image: "/beaded-jewelry-tribal.jpg",
      description: "Traditional beaded jewelry with colorful beads and tribal patterns.",
      fullDescription:
        "Exquisite beaded jewelry crafted with precision and traditional techniques. Each piece features colorful beads arranged in meaningful tribal patterns. Wear it as a statement piece or treasure it as a cultural artifact.",
      tribe: "Tribal Artisans",
      artisan: "Bead Craftspeople",
      materials: ["Beads", "Thread", "Metal accents"],
      careInstructions: "Store in a dry place. Avoid exposure to water.",
      inStock: true,
    },
    {
      id: 6,
      name: "Traditional Clay Pottery",
      category: "Pottery",
      price: 749,
      originalPrice: 999,
      discount: 25,
      rating: 4.4,
      reviews: 923,
      image: "/clay-pottery-tribal.jpg",
      description: "Hand-molded clay pottery with tribal motifs and natural glazing.",
      fullDescription:
        "Beautiful hand-molded pottery crafted from natural clay using age-old techniques. The intricate tribal motifs are hand-painted with natural pigments, making each piece a work of art.",
      tribe: "Pottery Communities",
      artisan: "Traditional Potters",
      materials: ["Natural clay", "Natural pigments"],
      careInstructions: "Hand wash recommended. Not microwave or dishwasher safe.",
      inStock: true,
    },
  ],
  cuisine: [
    {
      id: 101,
      name: "Bhelpuri Mix",
      tribe: "Rajasthani",
      price: 299,
      originalPrice: 399,
      discount: 25,
      rating: 4.3,
      reviews: 1250,
      image: "/bhelpuri-snack.jpg",
      description: "Traditional spiced puffed rice mix with namkeen",
      fullDescription:
        "Authentic Rajasthani bhelpuri mix made with puffed rice, dried fruits, and a blend of traditional spices. A crunchy, savory snack that's perfect for tea time or parties.",
      ingredients: ["Puffed rice", "Namkeen", "Dried fruits", "Tribal spices"],
      servingSize: "200g",
      shelfLife: "3 months",
      inStock: true,
    },
    {
      id: 102,
      name: "Warli Millet Bread",
      tribe: "Warli",
      price: 349,
      originalPrice: 449,
      discount: 22,
      rating: 4.6,
      reviews: 890,
      image: "/millet-bread-tribal.jpg",
      description: "Nutritious millet flour bread with traditional seeds",
      fullDescription:
        "Nutrient-rich millet bread made using traditional Warli recipes. High in fiber and minerals, this bread is a staple in tribal communities and offers both taste and nutrition.",
      ingredients: ["Millet flour", "Seeds", "Tribal spices"],
      servingSize: "6 pieces",
      shelfLife: "5 days",
      inStock: true,
    },
  ],
  arogya: [
    {
      id: 201,
      name: "Ashwagandha Root",
      scientificName: "Withania somnifera",
      price: 449,
      originalPrice: 599,
      discount: 25,
      rating: 4.7,
      reviews: 3450,
      image: "/ashwagandha-root.jpg",
      description: "Stress relief and immunity boost adaptogen",
      fullDescription:
        "Premium quality Ashwagandha root, one of the most powerful Ayurvedic herbs. Known for its adaptogenic properties, it helps reduce stress, boost immunity, and increase energy levels.",
      benefits: ["Stress relief", "Immunity boost", "Energy increase", "Better sleep"],
      properties: "Adaptogen, Anti-inflammatory, Antioxidant",
      usage: "Mix 1/2 tsp with warm milk daily before bedtime",
      dosage: "500-600mg daily",
      inStock: true,
    },
    {
      id: 202,
      name: "Tulsi Leaves (Holy Basil)",
      scientificName: "Ocimum sanctum",
      price: 199,
      originalPrice: 299,
      discount: 33,
      rating: 4.5,
      reviews: 2100,
      image: "/holy-basil-tulsi.jpg",
      description: "Respiratory health and immunity support",
      fullDescription:
        "Sacred Tulsi leaves, revered in traditional Indian medicine for centuries. Perfect for respiratory health, fever reduction, and overall immunity enhancement.",
      benefits: ["Respiratory health", "Fever reduction", "Digestion", "Stress relief"],
      properties: "Antimicrobial, Antiviral, Immune-boosting",
      usage: "Steep 5-7 leaves in hot water for 5 mins",
      dosage: "1-2 cups daily",
      inStock: true,
    },
  ],
}

export default function ProductDetailPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const productId = Number(params.id)
  const section = (searchParams.get("section") || "products") as "products" | "cuisine" | "arogya"

  const [quantity, setQuantity] = useState(1)
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore()
  const { toast } = useToast()

  const product = ALL_PRODUCTS[section]?.find((p: any) => p.id === productId)
  const inWishlist = product ? isInWishlist(product.id) : false

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header activeSection="home" onSectionChange={() => {}} />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-gray-600 text-lg">Product not found</p>
        </main>
        <Footer />
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
      section,
    })
    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.name} added to cart`,
    })
  }

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
      toast({
        title: "Removed from wishlist",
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
      })
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header activeSection="home" onSectionChange={() => {}} />

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 animate-fade-in">
          {/* Product Image */}
          <div className="bg-white rounded-lg p-4 border">
            <div className="relative h-96 bg-gray-100 rounded-lg overflow-hidden">
              <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
              {product.discount && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-lg">
                  -{product.discount}%
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-600 mb-2">{product.tribe || product.category}</p>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-xs text-foreground/60 mb-2">Product ID: {product.id}</p>
              <p className="text-gray-600 mb-4">{product.description}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4 pb-4 border-b">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <span className="font-semibold">{product.rating}</span>
              <span className="text-gray-600">({product.reviews?.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-orange-600">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-500 line-through">₹{product.originalPrice}</span>
                )}
              </div>
              {product.discount && (
                <p className="text-green-600 font-semibold">Save ₹{product.originalPrice - product.price}</p>
              )}
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="font-semibold">Quantity:</label>
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 font-semibold border-l border-r">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 hover:bg-gray-100">
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-6 text-lg flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
                <Button onClick={handleWishlist} variant="outline" className="px-6 py-6 bg-transparent">
                  <Heart className={`w-5 h-5 ${inWishlist ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
                <Button variant="outline" className="px-6 py-6 bg-transparent">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Stock Status */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-green-800">
              {product.inStock ? "In Stock - Free delivery on orders above ₹500" : "Out of Stock"}
            </div>
          </div>
        </div>

        {/* Product Info Tabs */}
        <div className="bg-white rounded-lg border p-8 space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">About this Product</h2>
            <p className="text-gray-700 leading-relaxed mb-4">{product.fullDescription}</p>
          </div>

          {/* Benefits/Ingredients/Properties */}
          {product.benefits && (
            <div>
              <h3 className="text-xl font-bold mb-3">Health Benefits</h3>
              <ul className="grid grid-cols-2 gap-3">
                {product.benefits.map((benefit: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.properties && (
            <div>
              <h3 className="text-xl font-bold mb-3">Properties</h3>
              <p className="text-gray-700">{product.properties}</p>
            </div>
          )}

          {product.usage && (
            <div>
              <h3 className="text-xl font-bold mb-3">Usage Instructions</h3>
              <p className="text-gray-700">{product.usage}</p>
            </div>
          )}

          {product.materials && (
            <div>
              <h3 className="text-xl font-bold mb-3">Materials</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {product.materials.map((mat: string, idx: number) => (
                  <li key={idx}>{mat}</li>
                ))}
              </ul>
            </div>
          )}

          {product.careInstructions && (
            <div>
              <h3 className="text-xl font-bold mb-3">Care Instructions</h3>
              <p className="text-gray-700">{product.careInstructions}</p>
            </div>
          )}

          {product.artisan && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-bold mb-2">Artisan Information</h3>
              <p className="text-gray-700">Crafted by: {product.artisan}</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
