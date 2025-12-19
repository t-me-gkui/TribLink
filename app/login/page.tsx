"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"
import Image from "next/image"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()
  const { login } = useAuth()
  const guestBrowse = useAuth((s) => s.guestBrowse)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setError("Please fill all fields")
      return
    }
    login(email, password)
    router.push("/")
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-orange-50 to-amber-50 items-center justify-center p-8">
        <div className="text-center">
          <Image src="/triblink-logo.png" alt="TribLink" width={150} height={150} className="mx-auto mb-8" />
          <h2 className="text-3xl font-bold text-amber-900 mb-4">Welcome to TribLink</h2>
          <p className="text-amber-700">Authentic tribal products, directly from communities</p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-white">
        <div className="w-full max-w-md">
          <div className="text-center mb-8 lg:hidden">
            <Image src="/triblink-logo.png" alt="TribLink" width={100} height={100} className="mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">TribLink</h1>
          </div>

          <h2 className="text-2xl font-bold mb-2">Login</h2>
          <p className="text-gray-600 mb-6">Sign in to your account to continue shopping</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <Input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
              />
            </div>

            {error && <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">{error}</div>}

            <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700">
              Login
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link href="/signup" className="text-orange-600 font-semibold hover:underline">
                Sign up
              </Link>
            </p>
            <div className="mt-4">
              <Button
                variant="ghost"
                onClick={() => {
                  guestBrowse()
                  router.push("/")
                }}
                className="text-sm"
              >
                Skip to browse
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
