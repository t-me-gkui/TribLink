"use client"

import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-foreground/5 border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/triblink-logo.png"
                alt="TribLink Logo"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
              />
              <h3 className="font-bold text-lg">Triblink</h3>
            </div>
            <p className="text-sm text-foreground/60">Connecting tribal communities with conscious consumers</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li className="hover:text-foreground cursor-pointer transition-colors">Home</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Cuisine</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Arogya</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li className="hover:text-foreground cursor-pointer transition-colors">Contact</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">FAQ</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Terms</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li className="hover:text-foreground cursor-pointer transition-colors">Instagram</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Facebook</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Twitter</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-foreground/60">
          <p>© 2025 Triblink. Supporting tribal communities. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
