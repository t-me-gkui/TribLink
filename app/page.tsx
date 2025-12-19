"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import CategoryNav from "@/components/category-nav"
import HeroBanner from "@/components/hero-banner"
import Footer from "@/components/footer"
import SplashScreen from "@/components/splash-screen"
import Marketplace from "@/components/marketplace"

type Section = "home" | "cuisine" | "arogya"

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>("home")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Simulate app loading
    setTimeout(() => setIsLoading(false), 2000)
  }, [])

  const handleSectionChange = (section: Section) => {
    setIsLoading(true)
    setActiveSection(section)
    setTimeout(() => setIsLoading(false), 100)
  }

  return (
    <>
      {isLoading && <SplashScreen />}

      <div className="min-h-screen bg-background">
        <Header activeSection={activeSection} onSectionChange={handleSectionChange} />
        <CategoryNav activeSection={activeSection} onSectionChange={handleSectionChange} />

        <main className="overflow-hidden">
          {isLoading && <PageTransition />}

          {activeSection === "home" && <HomePage />}
          {activeSection === "cuisine" && <CuisinePage />}
          {activeSection === "arogya" && <ArogyaPage />}
        </main>

        <Footer />
      </div>
    </>
  )
}

const PageTransition = () => <div className="fixed inset-0 z-40 animate-fade-out pointer-events-none" />

const HomePage = () => {
  const allProducts = [
    {
      id: 1,
      name: "Handwoven Tribal Basket",
      category: "Textiles",
      price: 1299,
      image: "/handwoven-basket-tribal-craft.jpg",
      description: "Authentic handwoven basket from tribal artisans",
      discount: 24,
    },
    {
      id: 2,
      name: "Tribal Wooden Mask",
      category: "Wood Crafts",
      price: 2499,
      image: "/wooden-mask-tribal.jpg",
      description: "Hand-carved wooden mask representing tribal folklore",
      discount: 24,
    },
    {
      id: 3,
      name: "Hand-Painted Tribal Fabric",
      category: "Textiles",
      price: 899,
      image: "/hand-painted-fabric-tribal.jpg",
      description: "Vibrant hand-painted fabric with traditional tribal patterns",
      discount: 25,
    },
    {
      id: 4,
      name: "Tribal Stone Figurine",
      category: "Stone Crafts",
      price: 3999,
      image: "/stone-carved-figurine.jpg",
      description: "Intricately carved stone figurine depicting tribal deities",
      discount: 20,
    },
    {
      id: 5,
      name: "Beaded Tribal Jewelry",
      category: "Jewelry",
      price: 1599,
      image: "/beaded-jewelry-tribal.jpg",
      description: "Traditional beaded jewelry with colorful beads",
      discount: 20,
    },
    {
      id: 6,
      name: "Traditional Clay Pottery",
      category: "Pottery",
      price: 749,
      image: "/clay-pottery-tribal.jpg",
      description: "Hand-molded clay pottery with tribal motifs",
      discount: 25,
    },
  ]

  return (
    <>
      <HeroBanner
        title="Welcome to Triblink"
        subtitle="Authentic tribal products, directly from communities"
        image="/tribal-marketplace-vibrant.jpg"
      />
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-balance">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in mb-12">
          <CategoryCard
            title="Triblink Cuisine"
            subtitle="Authentic tribal dishes"
            icon="🍲"
            color="from-orange-50 to-amber-50"
          />
          <CategoryCard
            title="Triblink Arogya"
            subtitle="Medicinal herbs & wellness"
            icon="🌿"
            color="from-green-50 to-emerald-50"
          />
        </div>
      </section>
      <Marketplace products={allProducts} section="products" />
    </>
  )
}

const CuisinePage = () => {
  const cuisineProducts = TRIBAL_DISHES.map((dish, idx) => ({
    id: dish.id,
    name: dish.name,
    category: dish.tribe,
    price: dish.price,
    image: dish.image,
    description: dish.description,
    discount: Math.floor(Math.random() * 30) + 10,
  }))

  return (
    <>
      <HeroBanner
        title="Triblink Cuisine"
        subtitle="Taste the authentic flavors of tribal communities"
        image="/tribal-food-dishes-authentic.jpg"
      />
      <Marketplace products={cuisineProducts} section="cuisine" />
    </>
  )
}

const ArogyaPage = () => {
  const arogyaProducts = MEDICINAL_HERBS.map((herb, idx) => ({
    id: herb.id,
    name: herb.name,
    category: "Herbs",
    price: herb.price,
    image: herb.image,
    description: herb.benefits[0],
    discount: Math.floor(Math.random() * 25) + 15,
  }))

  return (
    <>
      <HeroBanner
        title="Triblink Arogya"
        subtitle="Medicinal herbs with traditional wellness wisdom"
        image="/medicinal-herbs-natural.jpg"
      />
      <Marketplace products={arogyaProducts} section="arogya" />
    </>
  )
}

const CategoryCard = ({ title, subtitle, icon, color }: any) => (
  <div
    className={`bg-gradient-to-br ${color} rounded-lg p-8 hover:shadow-lg transition-shadow duration-300 cursor-pointer group`}
  >
    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
    <h3 className="text-2xl font-bold mb-2">{title}</h3>
    <p className="text-foreground/70">{subtitle}</p>
  </div>
)

const TRIBAL_DISHES = [
  {
    id: 1,
    name: "Bhelpuri Mix",
    tribe: "Rajasthani",
    price: 299,
    image: "/bhelpuri-snack.jpg",
    description: "Traditional spiced puffed rice mix with namkeen",
  },
  {
    id: 2,
    name: "Warli Millet Bread",
    tribe: "Warli",
    price: 349,
    image: "/millet-bread-tribal.jpg",
    description: "Nutritious millet flour bread with traditional seeds",
  },
  {
    id: 3,
    name: "Bamboo Shoot Curry",
    tribe: "Northeast India",
    price: 450,
    image: "/bamboo-shoot-curry.jpg",
    description: "Authentic spiced bamboo shoots with tribal spices",
  },
  {
    id: 4,
    name: "Mahua Sweets",
    tribe: "Gond",
    price: 399,
    image: "/mahua-sweets.jpg",
    description: "Traditional sweets made from mahua flowers",
  },
  {
    id: 5,
    name: "Finger Millet Roti",
    tribe: "Chhattisgarh",
    price: 279,
    image: "/millet-roti.jpg",
    description: "Ancient grain roti packed with nutrition",
  },
  {
    id: 6,
    name: "Wild Honey Mix",
    tribe: "Santhal",
    price: 599,
    image: "/wild-honey-tribal.jpg",
    description: "Pure forest honey with nuts and seeds",
  },
]

const MEDICINAL_HERBS = [
  {
    id: 1,
    name: "Ashwagandha Root",
    scientificName: "Withania somnifera",
    price: 449,
    image: "/ashwagandha-root.jpg",
    benefits: ["Stress relief", "Immunity boost", "Energy increase"],
    properties: "Adaptogen, Anti-inflammatory, Antioxidant",
    usage: "Mix 1/2 tsp with warm milk daily",
  },
  {
    id: 2,
    name: "Tulsi Leaves (Holy Basil)",
    scientificName: "Ocimum sanctum",
    price: 199,
    image: "/holy-basil-tulsi.jpg",
    benefits: ["Respiratory health", "Fever reduction", "Digestion"],
    properties: "Antimicrobial, Antiviral, Immune-boosting",
    usage: "Steep 5-7 leaves in hot water for 5 mins",
  },
  {
    id: 3,
    name: "Triphala Powder",
    scientificName: "Three fruit blend",
    price: 279,
    image: "/triphala-powder.jpg",
    benefits: ["Digestive health", "Detoxification", "Gut wellness"],
    properties: "Laxative, Antioxidant, Rejuvenating",
    usage: "1 tsp with warm water at night",
  },
  {
    id: 4,
    name: "Brahmi Leaves",
    scientificName: "Bacopa monnieri",
    price: 349,
    image: "/brahmi-leaves.jpg",
    benefits: ["Memory enhancement", "Brain clarity", "Anxiety relief"],
    properties: "Nootropic, Nervine tonic, Cooling",
    usage: "Juice 5-7 leaves, mix with honey",
  },
  {
    id: 5,
    name: "Neem Leaves Powder",
    scientificName: "Azadirachta indica",
    price: 229,
    image: "/neem-powder.jpg",
    benefits: ["Skin purification", "Blood cleansing", "Antibacterial"],
    properties: "Antiseptic, Antifungal, Blood purifier",
    usage: "1/4 tsp mixed with turmeric daily",
  },
  {
    id: 6,
    name: "Giloy Stem (Amrita)",
    scientificName: "Tinospora cordifolia",
    price: 399,
    image: "/giloy-stem.jpg",
    benefits: ["Immunity", "Fever management", "Detox"],
    properties: "Immunomodulator, Antipyretic, Bitter tonic",
    usage: "Boil 6-inch stem in water, strain",
  },
]
