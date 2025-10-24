"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { MapPin, Camera, Phone, AlertTriangle, Upload, X } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

interface IncidentReport {
  type: string
  severity: string
  title: string
  description: string
  location: {
    address: string
    coordinates?: { lat: number; lng: number }
  }
  contactInfo: {
    name: string
    phone: string
    email: string
  }
  images: File[]
  urgency: string
}

export function IncidentForm() {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [report, setReport] = useState<IncidentReport>({
    type: "",
    severity: "",
    title: "",
    description: "",
    location: { address: "" },
    contactInfo: {
      name: user?.name || "",
      phone: "",
      email: user?.email || "",
    },
    images: [],
    urgency: "",
  })

  const incidentTypes = [
    { value: "fire", label: "Fire Emergency", icon: "🔥" },
    { value: "flood", label: "Flooding", icon: "🌊" },
    { value: "building-collapse", label: "Building Collapse", icon: "🏢" },
    { value: "medical", label: "Medical Emergency", icon: "🏥" },
    { value: "accident", label: "Traffic Accident", icon: "🚗" },
    { value: "gas-leak", label: "Gas Leak", icon: "⚠️" },
    { value: "power-outage", label: "Power Outage", icon: "⚡" },
    { value: "other", label: "Other Emergency", icon: "🚨" },
  ]

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setReport((prev) => ({
      ...prev,
      images: [...prev.images, ...files].slice(0, 5), // Max 5 images
    }))
  }

  const removeImage = (index: number) => {
    setReport((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setReport((prev) => ({
            ...prev,
            location: {
              ...prev.location,
              coordinates: {
                lat: position.coords.latitude,
                lng: position.coords.longitude,
              },
            },
          }))
        },
        (error) => {
          console.error("Error getting location:", error)
        },
      )
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setSubmitted(true)
    } catch (error) {
      console.error("Error submitting report:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Report Submitted Successfully</h2>
          <p className="text-muted-foreground mb-6">
            Your incident report has been received and is being processed by emergency services. You will receive
            updates via SMS and email.
          </p>
          <div className="bg-muted p-4 rounded-lg mb-6">
            <p className="font-semibold">Report ID: #INC-{Date.now().toString().slice(-6)}</p>
            <p className="text-sm text-muted-foreground">Save this ID for future reference</p>
          </div>
          <Button onClick={() => setSubmitted(false)} className="mr-3">
            Submit Another Report
          </Button>
          <Button variant="outline" asChild>
            <a href="/dashboard">Return to Dashboard</a>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
      {/* Emergency Notice */}
      <Alert className="border-red-200 dark:border-red-800">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          <strong>For immediate life-threatening emergencies, call 911 directly.</strong>
          This form is for reporting incidents that require emergency response coordination.
        </AlertDescription>
      </Alert>

      {/* Incident Type */}
      <Card>
        <CardHeader>
          <CardTitle>Incident Type</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {incidentTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setReport((prev) => ({ ...prev, type: type.value }))}
                className={`p-4 rounded-lg border-2 transition-colors text-center ${
                  report.type === type.value ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                }`}
              >
                <div className="text-2xl mb-2">{type.icon}</div>
                <div className="text-sm font-medium">{type.label}</div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="severity">Severity Level</Label>
              <Select
                value={report.severity}
                onValueChange={(value) => setReport((prev) => ({ ...prev, severity: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - Minor incident</SelectItem>
                  <SelectItem value="medium">Medium - Significant incident</SelectItem>
                  <SelectItem value="high">High - Major incident</SelectItem>
                  <SelectItem value="critical">Critical - Life threatening</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="urgency">Response Urgency</Label>
              <Select
                value={report.urgency}
                onValueChange={(value) => setReport((prev) => ({ ...prev, urgency: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="How urgent?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Immediate - Within minutes</SelectItem>
                  <SelectItem value="urgent">Urgent - Within 1 hour</SelectItem>
                  <SelectItem value="standard">Standard - Within 4 hours</SelectItem>
                  <SelectItem value="low">Low - Within 24 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Incident Details */}
      <Card>
        <CardHeader>
          <CardTitle>Incident Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="title">Brief Title</Label>
            <Input
              id="title"
              value={report.title}
              onChange={(e) => setReport((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., House fire on Main Street"
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Detailed Description</Label>
            <Textarea
              id="description"
              value={report.description}
              onChange={(e) => setReport((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Provide as much detail as possible about what happened, current situation, and any immediate dangers..."
              rows={4}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Location */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Location Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="address">Address or Location Description</Label>
            <div className="flex gap-2">
              <Input
                id="address"
                value={report.location.address}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    location: { ...prev.location, address: e.target.value },
                  }))
                }
                placeholder="Enter street address or describe the location"
                required
              />
              <Button type="button" variant="outline" onClick={getCurrentLocation}>
                <MapPin className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {report.location.coordinates && (
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm font-medium">GPS Coordinates Captured</p>
              <p className="text-xs text-muted-foreground">
                Lat: {report.location.coordinates.lat.toFixed(6)}, Lng: {report.location.coordinates.lng.toFixed(6)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5" />
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contact-name">Your Name</Label>
              <Input
                id="contact-name"
                value={report.contactInfo.name}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    contactInfo: { ...prev.contactInfo, name: e.target.value },
                  }))
                }
                required
              />
            </div>

            <div>
              <Label htmlFor="contact-phone">Phone Number</Label>
              <Input
                id="contact-phone"
                type="tel"
                value={report.contactInfo.phone}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    contactInfo: { ...prev.contactInfo, phone: e.target.value },
                  }))
                }
                placeholder="For emergency services to contact you"
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="contact-email">Email Address</Label>
            <Input
              id="contact-email"
              type="email"
              value={report.contactInfo.email}
              onChange={(e) =>
                setReport((prev) => ({
                  ...prev,
                  contactInfo: { ...prev.contactInfo, email: e.target.value },
                }))
              }
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Photo Upload */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5" />
            Photos (Optional)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="images">Upload Photos</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <input
                id="images"
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Button type="button" variant="outline" onClick={() => document.getElementById("images")?.click()}>
                <Upload className="w-4 h-4 mr-2" />
                Choose Photos
              </Button>
              <p className="text-sm text-muted-foreground mt-2">
                Upload up to 5 photos to help emergency responders understand the situation
              </p>
            </div>
          </div>

          {report.images.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {report.images.map((file, index) => (
                <div key={index} className="relative">
                  <img
                    src={URL.createObjectURL(file) || "/placeholder.svg"}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-20 object-cover rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute -top-2 -right-2 w-6 h-6 p-0"
                    onClick={() => removeImage(index)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Submit */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div>
              <p className="font-medium">Ready to submit your report?</p>
              <p className="text-sm text-muted-foreground">
                Emergency services will be notified immediately upon submission.
              </p>
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" asChild>
                <a href="/dashboard">Cancel</a>
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || !report.type || !report.title || !report.description}
                className="min-w-32"
              >
                {isSubmitting ? "Submitting..." : "Submit Report"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
