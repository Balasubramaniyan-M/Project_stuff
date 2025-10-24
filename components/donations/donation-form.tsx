"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CreditCard, Heart, Package, Utensils, Shirt, Pill } from "lucide-react"

const donationTypes = [
  { id: "money", label: "Money", icon: CreditCard },
  { id: "food", label: "Food", icon: Utensils },
  { id: "clothing", label: "Clothing", icon: Shirt },
  { id: "medicine", label: "Medicine", icon: Pill },
  { id: "supplies", label: "General Supplies", icon: Package },
]

export default function DonationForm() {
  const [donationType, setDonationType] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    console.log("Donation submitted:", { donationType, amount, description })
    setIsSubmitting(false)

    // Reset form
    setDonationType("")
    setAmount("")
    setDescription("")
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <Heart className="h-6 w-6 text-red-500" />
          Make a Donation
        </CardTitle>
        <CardDescription>Help disaster victims by donating money or resources</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="donation-type">Donation Type</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {donationTypes.map((type) => {
                const Icon = type.icon
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setDonationType(type.id)}
                    className={`p-4 rounded-lg border-2 transition-all hover:border-blue-300 ${
                      donationType === type.id ? "border-blue-500 bg-blue-50" : "border-gray-200"
                    }`}
                  >
                    <Icon className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                    <div className="text-sm font-medium">{type.label}</div>
                  </button>
                )
              })}
            </div>
          </div>

          {donationType === "money" && (
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          )}

          {donationType && donationType !== "money" && (
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity/Details</Label>
              <Input
                id="quantity"
                placeholder="e.g., 10 kg rice, 20 blankets"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="description">Additional Notes (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Any specific instructions or preferences"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" disabled={!donationType || isSubmitting}>
            {isSubmitting ? "Processing..." : "Donate Now"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
