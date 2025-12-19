"use client"

import { ShoppingCart, Heart, User, Menu, X } from "lucide-react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/hooks/use-store"
import { useAuth } from "@/hooks/use-auth"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface HeaderProps {
  activeSection: string
  onSectionChange: (section: "home" | "cuisine" | "arogya") => void
}

export default function Header({ activeSection, onSectionChange }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { cart, wishlist } = useStore()
  const { isLoggedIn, user, logout } = useAuth()
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const wishlistCount = wishlist.length

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer group hover:opacity-80 transition-opacity"
            onClick={() => onSectionChange("home")}
          >
            <Image
              src="/triblink-logo.png"
              alt="TribLink Logo"
              width={48}
              height={48}
              className="w-12 h-12 object-contain"
              priority
            />
            <div>
              <h1 className="font-bold text-xl text-foreground">Triblink</h1>
              <p className="text-xs text-foreground/60">Authentic Tribal Goods</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => onSectionChange("home")}
              className={`transition-colors ${activeSection === "home" ? "text-amber-600 font-semibold" : "text-foreground/70 hover:text-foreground"}`}
            >
              Home
            </button>
            <button
              onClick={() => onSectionChange("cuisine")}
              className={`transition-colors ${activeSection === "cuisine" ? "text-amber-600 font-semibold" : "text-foreground/70 hover:text-foreground"}`}
            >
              Cuisine
            </button>
            <button
              onClick={() => onSectionChange("arogya")}
              className={`transition-colors ${activeSection === "arogya" ? "text-amber-600 font-semibold" : "text-foreground/70 hover:text-foreground"}`}
            >
              Arogya
            </button>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <Link href="/wishlist" className="p-2 hover:bg-muted rounded-lg transition-colors relative">
              <Heart className="w-5 h-5 text-foreground/70" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link href="/cart" className="p-2 hover:bg-muted rounded-lg transition-colors relative">
              <ShoppingCart className="w-5 h-5 text-foreground/70" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-amber-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="hidden md:block p-2 hover:bg-muted rounded-lg transition-colors">
                    <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-amber-600" />
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem disabled className="text-xs text-gray-600">
                    {user?.name}
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/profile">My Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders">My Orders</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                href="/login"
                className="hidden md:block px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors text-sm font-semibold"
              >
                Login
              </Link>
            )}

            <button
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden flex flex-col gap-4 pt-4 border-t border-border animate-slide-down">
            <button
              onClick={() => {
                onSectionChange("home")
                setMobileMenuOpen(false)
              }}
              className="text-left px-2 py-2 hover:bg-muted rounded-lg transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => {
                onSectionChange("cuisine")
                setMobileMenuOpen(false)
              }}
              className="text-left px-2 py-2 hover:bg-muted rounded-lg transition-colors"
            >
              Cuisine
            </button>
            <button
              onClick={() => {
                onSectionChange("arogya")
                setMobileMenuOpen(false)
              }}
              className="text-left px-2 py-2 hover:bg-muted rounded-lg transition-colors"
            >
              Arogya
            </button>
            {isLoggedIn ? (
              <>
                <Link href="/profile" className="text-left px-2 py-2 hover:bg-muted rounded-lg transition-colors">
                  My Profile
                </Link>
                <Link href="/orders" className="text-left px-2 py-2 hover:bg-muted rounded-lg transition-colors">
                  My Orders
                </Link>
                <button
                  onClick={logout}
                  className="text-left px-2 py-2 hover:bg-muted rounded-lg transition-colors text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="text-left px-2 py-2 hover:bg-muted rounded-lg transition-colors text-amber-600 font-semibold"
              >
                Login
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
