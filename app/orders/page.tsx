"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Package, Truck, CheckCircle } from "lucide-react"

export default function OrdersPage() {
  const { isLoggedIn } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  const mockOrders = [
    {
      id: "TL-001234",
      date: "2025-11-05",
      total: 2599,
      status: "Delivered",
      items: 2,
      statusIcon: CheckCircle,
    },
    {
      id: "TL-001233",
      date: "2025-10-28",
      total: 1899,
      status: "In Transit",
      items: 1,
      statusIcon: Truck,
    },
    {
      id: "TL-001232",
      date: "2025-10-15",
      total: 3299,
      status: "Processing",
      items: 3,
      statusIcon: Package,
    },
  ]

  if (!isLoggedIn) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header activeSection="home" onSectionChange={() => {}} />

      <main className="flex-1 max-w-4xl mx-auto w-full p-6">
        <h1 className="text-3xl font-bold mb-8">My Orders</h1>

        <div className="space-y-4">
          {mockOrders.map((order) => {
            const StatusIcon = order.statusIcon
            return (
              <div key={order.id} className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <div>
                    <p className="text-sm text-gray-600">Order ID</p>
                    <p className="font-semibold">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date</p>
                    <p className="font-semibold">{order.date}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="font-semibold">₹{order.total}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-800"
                          : order.status === "In Transit"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      <StatusIcon className="w-4 h-4" />
                      {order.status}
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {mockOrders.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 mb-4">No orders yet</p>
            <Button className="bg-orange-600 hover:bg-orange-700">Start Shopping</Button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
