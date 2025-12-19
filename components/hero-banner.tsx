"use client"

interface HeroBannerProps {
  title: string
  subtitle: string
  image: string
}

export default function HeroBanner({ title, subtitle, image }: HeroBannerProps) {
  return (
    <div className="relative w-full h-64 md:h-96 overflow-hidden bg-gradient-to-r from-amber-50 to-orange-50 animate-fade-in">
      <div className="absolute inset-0 opacity-30">
        <img src={image || "/placeholder.svg"} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3 text-balance">{title}</h1>
        <p className="text-lg md:text-xl text-foreground/70 text-balance">{subtitle}</p>
      </div>
    </div>
  )
}
