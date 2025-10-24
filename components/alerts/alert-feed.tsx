"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Clock, MapPin, Filter, Search, Bell, Share2 } from "lucide-react"

interface Alert {
  id: string
  type: "flood" | "earthquake" | "fire" | "storm" | "landslide" | "medical" | "security"
  severity: "low" | "medium" | "high" | "critical"
  title: string
  description: string
  location: string
  timestamp: Date
  status: "active" | "resolved" | "monitoring"
  source: string
  affectedPeople?: number
}

const mockAlerts: Alert[] = [
  {
    id: "1",
    type: "flood",
    severity: "critical",
    title: "Flash Flood Emergency",
    description:
      "Immediate evacuation required for residents in low-lying areas. Water levels rising rapidly due to dam overflow.",
    location: "Downtown District, Sector 7",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    status: "active",
    source: "Emergency Services",
    affectedPeople: 1200,
  },
  {
    id: "2",
    type: "fire",
    severity: "high",
    title: "Wildfire Spreading",
    description: "Large wildfire moving towards residential areas. Evacuation orders issued for zones A and B.",
    location: "Hillside Community, North Ridge",
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    status: "active",
    source: "Fire Department",
    affectedPeople: 800,
  },
  {
    id: "3",
    type: "storm",
    severity: "medium",
    title: "Severe Weather Warning",
    description: "Strong winds up to 80 mph expected. Secure loose objects and avoid travel.",
    location: "Metropolitan Area",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    status: "monitoring",
    source: "Weather Service",
    affectedPeople: 5000,
  },
  {
    id: "4",
    type: "earthquake",
    severity: "high",
    title: "Earthquake Aftershocks",
    description: "Multiple aftershocks following 6.2 magnitude earthquake. Structural damage reported.",
    location: "Central Business District",
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    status: "monitoring",
    source: "Geological Survey",
    affectedPeople: 2500,
  },
  {
    id: "5",
    type: "medical",
    severity: "medium",
    title: "Medical Emergency Response",
    description: "Mass casualty incident at industrial facility. Multiple ambulances dispatched.",
    location: "Industrial Zone, East Side",
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    status: "resolved",
    source: "Medical Services",
    affectedPeople: 45,
  },
]

export function AlertFeed() {
  const [alerts, setAlerts] = useState(mockAlerts)
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeverity = severityFilter === "all" || alert.severity === severityFilter
    const matchesStatus = statusFilter === "all" || alert.status === statusFilter

    return matchesSearch && matchesSeverity && matchesStatus
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-600 text-white"
      case "high":
        return "bg-red-500 text-white"
      case "medium":
        return "bg-yellow-500 text-white"
      case "low":
        return "bg-green-500 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "monitoring":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "resolved":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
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
      case "medical":
        return "🏥"
      case "security":
        return "🚨"
      default:
        return "⚠️"
    }
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`
    }
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filter Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search alerts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="monitoring">Monitoring</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Alert Feed */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => (
          <Card key={alert.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {/* Alert Icon */}
                <div
                  className={`w-12 h-12 rounded-full ${getSeverityColor(alert.severity)} flex items-center justify-center text-lg`}
                >
                  {getTypeIcon(alert.type)}
                </div>

                {/* Alert Content */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-balance">{alert.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getSeverityColor(alert.severity)}>{alert.severity.toUpperCase()}</Badge>
                        <Badge className={getStatusColor(alert.status)}>{alert.status.toUpperCase()}</Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Bell className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-pretty">{alert.description}</p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {alert.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {formatTimeAgo(alert.timestamp)}
                    </div>
                    {alert.affectedPeople && (
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="w-4 h-4" />
                        {alert.affectedPeople.toLocaleString()} affected
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <p className="text-xs text-muted-foreground">Source: {alert.source}</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      {alert.status === "active" && (
                        <Button size="sm" variant="destructive">
                          Get Safety Info
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAlerts.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No alerts found</h3>
            <p className="text-muted-foreground">
              No alerts match your current filters. Try adjusting your search criteria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
