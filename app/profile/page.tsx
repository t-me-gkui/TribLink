"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { User, LogOut } from "lucide-react"

export default function ProfilePage() {
  const { user, isLoggedIn, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header activeSection="home" onSectionChange={() => {}} />

      <main className="flex-1 max-w-2xl mx-auto w-full p-6">
        <div className="bg-white rounded-lg border p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-orange-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-gray-600">{user.email}</p>
            </div>
          </div>

          <div className="space-y-6 border-t pt-6">
            <div>
              <label className="text-sm text-gray-600">Full Name</label>
              <p className="text-lg font-semibold">{user.name}</p>
            </div>

            <div>
              <label className="text-sm text-gray-600">Email Address</label>
              <p className="text-lg font-semibold">{user.email}</p>
            </div>

            {user.phone && (
              <div>
                <label className="text-sm text-gray-600">Phone</label>
                <p className="text-lg font-semibold">{user.phone}</p>
              </div>
            )}

            {user.address && (
              <div>
                <label className="text-sm text-gray-600">Address</label>
                <p className="text-lg font-semibold">{user.address}</p>
              </div>
            )}
          </div>

          <div className="border-t mt-8 pt-6 flex gap-4">
            <Button variant="outline" onClick={() => router.push("/orders")}>
              My Orders
            </Button>
            <Button
              onClick={() => {
                logout()
                router.push("/")
              }}
              className="bg-red-600 hover:bg-red-700"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
