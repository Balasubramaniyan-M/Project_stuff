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
import { User, MapPin, Camera, Phone, Upload, X, AlertTriangle } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

interface MissingPersonReport {
  personalInfo: {
    name: string
    age: string
    gender: string
    height: string
    weight: string
    hairColor: string
    eyeColor: string
    distinguishingFeatures: string
  }
  lastSeen: {
    date: string
    time: string
    location: string
    circumstances: string
  }
  clothing: {
    description: string
  }
  contactInfo: {
    reporterName: string
    relationship: string
    phone: string
    email: string
  }
  photos: File[]
  medicalInfo: string
  additionalInfo: string
}

export function MissingPersonForm() {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [report, setReport] = useState<MissingPersonReport>({
    personalInfo: {
      name: "",
      age: "",
      gender: "",
      height: "",
      weight: "",
      hairColor: "",
      eyeColor: "",
      distinguishingFeatures: "",
    },
    lastSeen: {
      date: "",
      time: "",
      location: "",
      circumstances: "",
    },
    clothing: {
      description: "",
    },
    contactInfo: {
      reporterName: user?.name || "",
      relationship: "",
      phone: "",
      email: user?.email || "",
    },
    photos: [],
    medicalInfo: "",
    additionalInfo: "",
  })

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setReport((prev) => ({
      ...prev,
      photos: [...prev.photos, ...files].slice(0, 5),
    }))
  }

  const removeImage = (index: number) => {
    setReport((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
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
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Missing Person Report Submitted</h2>
          <p className="text-muted-foreground mb-6">
            Your missing person report has been submitted to law enforcement and emergency services. The information
            will be distributed to relevant agencies and volunteer search teams.
          </p>
          <div className="bg-muted p-4 rounded-lg mb-6">
            <p className="font-semibold">Report ID: #MP-{Date.now().toString().slice(-6)}</p>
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
      {/* Important Notice */}
      <Alert className="border-blue-200 dark:border-blue-800">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          <strong>Time is critical in missing person cases.</strong>
          Please provide as much accurate information as possible. This report will be shared with law enforcement and
          search teams.
        </AlertDescription>
      </Alert>

      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Missing Person Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={report.personalInfo.name}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, name: e.target.value },
                  }))
                }
                required
              />
            </div>

            <div>
              <Label htmlFor="age">Age *</Label>
              <Input
                id="age"
                value={report.personalInfo.age}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, age: e.target.value },
                  }))
                }
                placeholder="e.g., 25 or 8 years old"
                required
              />
            </div>

            <div>
              <Label htmlFor="gender">Gender</Label>
              <Select
                value={report.personalInfo.gender}
                onValueChange={(value) =>
                  setReport((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, gender: value },
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                  <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="height">Height</Label>
              <Input
                id="height"
                value={report.personalInfo.height}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, height: e.target.value },
                  }))
                }
                placeholder="e.g., 5&#39;8&quot; or 173 cm"
              />
            </div>

            <div>
              <Label htmlFor="weight">Weight</Label>
              <Input
                id="weight"
                value={report.personalInfo.weight}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, weight: e.target.value },
                  }))
                }
                placeholder="e.g., 150 lbs or 68 kg"
              />
            </div>

            <div>
              <Label htmlFor="hair-color">Hair Color</Label>
              <Input
                id="hair-color"
                value={report.personalInfo.hairColor}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, hairColor: e.target.value },
                  }))
                }
                placeholder="e.g., Brown, Blonde, Black"
              />
            </div>

            <div>
              <Label htmlFor="eye-color">Eye Color</Label>
              <Input
                id="eye-color"
                value={report.personalInfo.eyeColor}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, eyeColor: e.target.value },
                  }))
                }
                placeholder="e.g., Brown, Blue, Green"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="distinguishing-features">Distinguishing Features</Label>
            <Textarea
              id="distinguishing-features"
              value={report.personalInfo.distinguishingFeatures}
              onChange={(e) =>
                setReport((prev) => ({
                  ...prev,
                  personalInfo: { ...prev.personalInfo, distinguishingFeatures: e.target.value },
                }))
              }
              placeholder="Scars, tattoos, birthmarks, glasses, etc."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Last Seen Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Last Seen Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="last-seen-date">Date Last Seen *</Label>
              <Input
                id="last-seen-date"
                type="date"
                value={report.lastSeen.date}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    lastSeen: { ...prev.lastSeen, date: e.target.value },
                  }))
                }
                required
              />
            </div>

            <div>
              <Label htmlFor="last-seen-time">Time Last Seen</Label>
              <Input
                id="last-seen-time"
                type="time"
                value={report.lastSeen.time}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    lastSeen: { ...prev.lastSeen, time: e.target.value },
                  }))
                }
              />
            </div>
          </div>

          <div>
            <Label htmlFor="last-seen-location">Location Last Seen *</Label>
            <Input
              id="last-seen-location"
              value={report.lastSeen.location}
              onChange={(e) =>
                setReport((prev) => ({
                  ...prev,
                  lastSeen: { ...prev.lastSeen, location: e.target.value },
                }))
              }
              placeholder="Specific address or area description"
              required
            />
          </div>

          <div>
            <Label htmlFor="circumstances">Circumstances of Disappearance</Label>
            <Textarea
              id="circumstances"
              value={report.lastSeen.circumstances}
              onChange={(e) =>
                setReport((prev) => ({
                  ...prev,
                  lastSeen: { ...prev.lastSeen, circumstances: e.target.value },
                }))
              }
              placeholder="What was the person doing? Who were they with? Any unusual behavior or concerns?"
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      {/* Clothing Description */}
      <Card>
        <CardHeader>
          <CardTitle>Clothing & Appearance</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <Label htmlFor="clothing">Clothing Description</Label>
            <Textarea
              id="clothing"
              value={report.clothing.description}
              onChange={(e) =>
                setReport((prev) => ({
                  ...prev,
                  clothing: { ...prev.clothing, description: e.target.value },
                }))
              }
              placeholder="Describe what the person was wearing when last seen (colors, style, brands, etc.)"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Photos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5" />
            Recent Photos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="photos">Upload Recent Photos</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <input
                id="photos"
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Button type="button" variant="outline" onClick={() => document.getElementById("photos")?.click()}>
                <Upload className="w-4 h-4 mr-2" />
                Choose Photos
              </Button>
              <p className="text-sm text-muted-foreground mt-2">
                Upload recent, clear photos of the missing person (up to 5 photos)
              </p>
            </div>
          </div>

          {report.photos.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {report.photos.map((file, index) => (
                <div key={index} className="relative">
                  <img
                    src={URL.createObjectURL(file) || "/placeholder.svg"}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg"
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

      {/* Medical & Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="medical-info">Medical Conditions or Medications</Label>
            <Textarea
              id="medical-info"
              value={report.medicalInfo}
              onChange={(e) => setReport((prev) => ({ ...prev, medicalInfo: e.target.value }))}
              placeholder="Any medical conditions, medications, or special needs that search teams should know about"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="additional-info">Additional Information</Label>
            <Textarea
              id="additional-info"
              value={report.additionalInfo}
              onChange={(e) => setReport((prev) => ({ ...prev, additionalInfo: e.target.value }))}
              placeholder="Any other relevant information that might help in the search"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Reporter Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5" />
            Your Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="reporter-name">Your Name *</Label>
              <Input
                id="reporter-name"
                value={report.contactInfo.reporterName}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    contactInfo: { ...prev.contactInfo, reporterName: e.target.value },
                  }))
                }
                required
              />
            </div>

            <div>
              <Label htmlFor="relationship">Relationship to Missing Person *</Label>
              <Select
                value={report.contactInfo.relationship}
                onValueChange={(value) =>
                  setReport((prev) => ({
                    ...prev,
                    contactInfo: { ...prev.contactInfo, relationship: value },
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select relationship" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="parent">Parent</SelectItem>
                  <SelectItem value="spouse">Spouse/Partner</SelectItem>
                  <SelectItem value="sibling">Sibling</SelectItem>
                  <SelectItem value="child">Child</SelectItem>
                  <SelectItem value="friend">Friend</SelectItem>
                  <SelectItem value="other-family">Other Family Member</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="reporter-phone">Phone Number *</Label>
              <Input
                id="reporter-phone"
                type="tel"
                value={report.contactInfo.phone}
                onChange={(e) =>
                  setReport((prev) => ({
                    ...prev,
                    contactInfo: { ...prev.contactInfo, phone: e.target.value },
                  }))
                }
                required
              />
            </div>

            <div>
              <Label htmlFor="reporter-email">Email Address *</Label>
              <Input
                id="reporter-email"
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
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div>
              <p className="font-medium">Ready to submit the missing person report?</p>
              <p className="text-sm text-muted-foreground">
                This information will be shared with law enforcement and search teams immediately.
              </p>
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" asChild>
                <a href="/dashboard">Cancel</a>
              </Button>
              <Button
                type="submit"
                disabled={
                  isSubmitting || !report.personalInfo.name || !report.lastSeen.date || !report.lastSeen.location
                }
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
