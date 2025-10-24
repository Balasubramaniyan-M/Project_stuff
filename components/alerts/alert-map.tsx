"use client"

import { useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Layers, ZoomIn, ZoomOut, RotateCcw } from "lucide-react"

interface DisasterAlert {
  id: string
  type: "flood" | "earthquake" | "fire" | "storm" | "landslide"
  severity: "low" | "medium" | "high" | "critical"
  title: string
  description: string
  location: {
    lat: number
    lng: number
    address: string
  }
  radius: number // in km
  timestamp: Date
  status: "active" | "resolved" | "monitoring"
}

const mockAlerts: DisasterAlert[] = [
  {
    id: "1",
    type: "flood",
    severity: "high",
    title: "Flash Flood Warning",
    description: "Heavy rainfall causing rapid water rise in downtown area",
    location: { lat: 40.7128, lng: -74.006, address: "Downtown Manhattan, NY" },
    radius: 5,
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    status: "active",
  },
  {
    id: "2",
    type: "storm",
    severity: "medium",
    title: "Severe Thunderstorm",
    description: "Strong winds and hail expected in the area",
    location: { lat: 40.7589, lng: -73.9851, address: "Central Park, NY" },
    radius: 8,
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    status: "monitoring",
  },
  {
    id: "3",
    type: "fire",
    severity: "critical",
    title: "Wildfire Spreading",
    description: "Rapidly spreading wildfire threatening residential areas",
    location: { lat: 40.6782, lng: -73.9442, address: "Brooklyn Heights, NY" },
    radius: 12,
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    status: "active",
  },
]

export function AlertMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedAlert, setSelectedAlert] = useState<DisasterAlert | null>(null)
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.006 })
  const [zoom, setZoom] = useState(12)

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-600"
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "flood":
        return "🌊"
      case "earthquake":
        return "🌍"
      case "fire":
        return "🔥"
      case "storm":
        return "⛈️"
      case "landslide":
        return "🏔️"
      default:
        return "⚠️"
    }
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 60) {
      return `${diffInMinutes} minutes ago`
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)} hours ago`
    } else {
      return `${Math.floor(diffInMinutes / 1440)} days ago`
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Map Container */}
      <div className="lg:col-span-2">
        <Card className="h-[600px]">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Disaster Alert Map
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Layers className="w-4 h-4 mr-2" />
                  Layers
                </Button>
                <Button variant="outline" size="sm" onClick={() => setZoom(zoom + 1)}>
                  <ZoomIn className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(1, zoom - 1))}>
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => setMapCenter({ lat: 40.7128, lng: -74.006 })}>
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 h-full">
            <div
              ref={mapRef}
              className="w-full h-full bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 relative overflow-hidden rounded-b-lg"
            >
              {/* Simulated Map Background */}
              <div className="absolute inset-0 opacity-20">
                <div className="w-full h-full bg-[url('/street-map-layout.jpg')] bg-cover bg-center" />
              </div>

              {/* Alert Markers */}
              {mockAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  style={{
                    left: `${50 + (alert.location.lng + 74.006) * 100}%`,
                    top: `${50 - (alert.location.lat - 40.7128) * 100}%`,
                  }}
                  onClick={() => setSelectedAlert(alert)}
                >
                  {/* Alert Radius */}
                  <div
                    className={`absolute rounded-full opacity-20 ${getSeverityColor(alert.severity)}`}
                    style={{
                      width: `${alert.radius * 20}px`,
                      height: `${alert.radius * 20}px`,
                      left: "50%",
                      top: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  />

                  {/* Alert Marker */}
                  <div
                    className={`w-8 h-8 rounded-full ${getSeverityColor(alert.severity)} flex items-center justify-center text-white text-sm font-bold shadow-lg animate-pulse`}
                  >
                    {getTypeIcon(alert.type)}
                  </div>

                  {/* Alert Label */}
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 px-2 py-1 rounded shadow-lg text-xs whitespace-nowrap">
                    {alert.title}
                  </div>
                </div>
              ))}

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg">
                <h4 className="font-semibold text-sm mb-2">Alert Severity</h4>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full bg-red-600" />
                    Critical
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    High
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    Medium
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    Low
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alert Details Panel */}
      <div className="space-y-4">
        {selectedAlert ? (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{selectedAlert.title}</CardTitle>
                <Badge className={getSeverityColor(selectedAlert.severity)}>
                  {selectedAlert.severity.toUpperCase()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Description</p>
                <p className="text-sm">{selectedAlert.description}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Location</p>
                <p className="text-sm">{selectedAlert.location.address}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Affected Radius</p>
                <p className="text-sm">{selectedAlert.radius} km</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Time</p>
                <p className="text-sm">{formatTimeAgo(selectedAlert.timestamp)}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Status</p>
                <Badge variant={selectedAlert.status === "active" ? "destructive" : "secondary"}>
                  {selectedAlert.status.toUpperCase()}
                </Badge>
              </div>

              <div className="pt-4 space-y-2">
                <Button className="w-full" variant="destructive">
                  Get Safety Instructions
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  Share Alert
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-6 text-center">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Click on an alert marker to view details</p>
            </CardContent>
          </Card>
        )}

        {/* Active Alerts Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Active Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockAlerts
                .filter((alert) => alert.status === "active")
                .map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 cursor-pointer hover:bg-muted transition-colors"
                    onClick={() => setSelectedAlert(alert)}
                  >
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity)}`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{alert.title}</p>
                      <p className="text-xs text-muted-foreground">{formatTimeAgo(alert.timestamp)}</p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
