"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useStore } from "@/hooks/use-store"
import { useAuth } from "@/hooks/use-auth"
import Image from "next/image"
import { Check } from "lucide-react"

export default function CheckoutClient() {
  const router = useRouter()
  const { cart, clearCart } = useStore()
  const { isLoggedIn, user } = useAuth()
  const [step, setStep] = useState(1)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(" ")[0] || "",
    lastName: user?.name?.split(" ")[1] || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: "",
    state: "",
    zipCode: "",
    paymentMethod: "card",
  })

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
    if (cart.length === 0 && !orderPlaced) {
      router.push("/cart")
    }
  }, [isLoggedIn, cart.length, router, orderPlaced])

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = cart.length > 0 ? 100 : 0
  const tax = Math.round(subtotal * 0.1)
  const total = subtotal + shipping + tax

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePlaceOrder = () => {
    if (
      !formData.firstName ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.state ||
      !formData.zipCode
    ) {
      alert("Please fill all required fields")
      return
    }

    // Simulate placing order
    setOrderPlaced(true)
    clearCart()
    setTimeout(() => {
      router.push("/orders")
    }, 1200)
  }

  if (!isLoggedIn) return null

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header activeSection="home" onSectionChange={() => {}} />

      <main className="flex-1 max-w-7xl mx-auto w-full p-6">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white border rounded-lg p-6">
            <h2 className="font-semibold mb-4">Shipping Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="First name" />
              <Input name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Last name" />
              <Input name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone number" />
              <Input name="address" value={formData.address} onChange={handleInputChange} placeholder="Address" />
              <Input name="city" value={formData.city} onChange={handleInputChange} placeholder="City" />
              <Input name="state" value={formData.state} onChange={handleInputChange} placeholder="State" />
              <Input name="zipCode" value={formData.zipCode} onChange={handleInputChange} placeholder="Zip code" />
            </div>

            <div className="mt-6">
              <h3 className="font-semibold mb-2">Payment</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-2">
                  <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === "card"} onChange={(e) => setFormData((p) => ({ ...p, paymentMethod: (e.target as HTMLInputElement).value }))} />
                  <span>Credit / Debit Card</span>
                </label>

                <label className="flex items-center gap-2">
                  <input type="radio" name="paymentMethod" value="upi" checked={formData.paymentMethod === "upi"} onChange={(e) => setFormData((p) => ({ ...p, paymentMethod: (e.target as HTMLInputElement).value }))} />
                  <span>UPI</span>
                </label>
              </div>
            </div>

            <div className="mt-6 text-right">
              <Button onClick={handlePlaceOrder} className="bg-amber-600 hover:bg-amber-700 text-white">
                Place Order
              </Button>
            </div>
          </div>

          <aside className="bg-white border rounded-lg p-6 h-fit">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm mb-4 border-b pb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>₹{shipping}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%)</span>
                <span>₹{tax}</span>
              </div>
            </div>
            <div className="flex justify-between font-bold text-lg mb-6">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} width={60} height={60} className="object-cover rounded" />
                  <div>
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-sm text-gray-600">₹{item.price} x {item.quantity}</div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}
