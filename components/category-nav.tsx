"use client"

interface CategoryNavProps {
  activeSection: string
  onSectionChange: (section: "home" | "cuisine" | "arogya") => void
}

export default function CategoryNav({ activeSection, onSectionChange }: CategoryNavProps) {
  const categories = [
    { id: "home", label: "All Products", icon: "🏠" },
    { id: "cuisine", label: "Cuisine", icon: "🍲" },
    { id: "arogya", label: "Arogya", icon: "🌿" },
  ]

  return (
    <div className="bg-card border-b border-border sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-6 overflow-x-auto py-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSectionChange(cat.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
                activeSection === cat.id
                  ? "bg-amber-100 text-amber-800 font-semibold"
                  : "text-foreground/70 hover:bg-muted"
              }`}
            >
              <span className="text-lg">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
