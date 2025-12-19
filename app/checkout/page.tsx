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

export default function CheckoutPage() {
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
    setOrderPlaced(true)
    setStep(3)
  }

  const handleContinueShopping = () => {
    clearCart()
    router.push("/")
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header activeSection="home" onSectionChange={() => {}} />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Order Placed Successfully!</h1>
            <p className="text-gray-600 mb-2">Thank you for your purchase</p>
            <p className="text-gray-600 mb-6">Order total: ₹{total}</p>
            <p className="text-sm text-gray-500 mb-6">
              You will receive a confirmation email shortly. Track your order in My Orders.
            </p>
            <Button onClick={handleContinueShopping} className="w-full bg-orange-600 hover:bg-orange-700">
              Continue Shopping
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header activeSection="home" onSectionChange={() => {}} />

      <main className="flex-1 max-w-6xl mx-auto w-full p-6">
        {/* Progress Steps */}
        <div className="flex justify-between mb-12">
          {["Cart", "Address", "Payment", "Order"].map((stepName, idx) => (
            <div key={idx} className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 ${
                  idx + 1 <= step ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-600"
                }`}
              >
                {idx + 1}
              </div>
              <p className="text-sm">{stepName}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-white rounded-lg border p-6">
                <h2 className="text-2xl font-bold mb-6">Review Your Cart</h2>
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-4 border-b">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <div className="font-bold">₹{item.price * item.quantity}</div>
                    </div>
                  ))}
                </div>
                <Button onClick={() => setStep(2)} className="w-full bg-orange-600 hover:bg-orange-700">
                  Continue to Delivery Address
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-lg border p-6">
                <h2 className="text-2xl font-bold mb-6">Delivery Address</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="First Name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                    />
                    <Input
                      placeholder="Last Name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <Input placeholder="Phone Number" name="phone" value={formData.phone} onChange={handleInputChange} />
                  <Input placeholder="Address" name="address" value={formData.address} onChange={handleInputChange} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="City" name="city" value={formData.city} onChange={handleInputChange} />
                    <Input placeholder="State" name="state" value={formData.state} onChange={handleInputChange} />
                  </div>
                  <Input placeholder="Zip Code" name="zipCode" value={formData.zipCode} onChange={handleInputChange} />
                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                      Back
                    </Button>
                    <Button onClick={() => setStep(3)} className="flex-1 bg-orange-600 hover:bg-orange-700">
                      Continue to Payment
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-lg border p-6">
                <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                <div className="space-y-4 mb-6">
                  <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === "card"}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <span className="ml-3 font-semibold">Credit/Debit Card</span>
                  </label>
                  <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === "upi"}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <span className="ml-3 font-semibold">UPI Payment</span>
                  </label>
                  <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === "cod"}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <span className="ml-3 font-semibold">Cash on Delivery</span>
                  </label>
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                    Back
                  </Button>
                  <Button onClick={handlePlaceOrder} className="flex-1 bg-orange-600 hover:bg-orange-700">
                    Place Order
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="bg-white border rounded-lg p-6 h-fit sticky top-24">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm mb-4 border-b pb-4">
              <div className="flex justify-between">
                <span>Subtotal ({cart.length} items)</span>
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
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-orange-600">₹{total}</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
