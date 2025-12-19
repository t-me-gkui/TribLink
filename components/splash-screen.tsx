"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function SplashScreen() {
  const [isHiding, setIsHiding] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHiding(true)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (isHiding) return null

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#F5F1E8] to-[#FFF8F0] flex flex-col items-center justify-center">
      <div className="animate-fade-in-scale">
        <Image
          src="/triblink-logo.png"
          alt="TribLink"
          width={200}
          height={200}
          priority
          quality={90}
          className="drop-shadow-lg"
        />
      </div>

      <div className="mt-8 text-center animate-fade-in-delayed">
        <h1 className="text-4xl font-bold text-[#3D2817] mb-2">TribLink</h1>
        <p className="text-lg text-[#8B6F47]">Authentic Tribal Community Products</p>
      </div>

      <div className="mt-12 flex gap-2">
        <div className="w-2 h-2 bg-[#D4601D] rounded-full animate-pulse-dot-1" />
        <div className="w-2 h-2 bg-[#D4601D] rounded-full animate-pulse-dot-2" />
        <div className="w-2 h-2 bg-[#D4601D] rounded-full animate-pulse-dot-3" />
      </div>
    </div>
  )
}
