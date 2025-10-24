"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Navigation, Phone, Bed, Utensils, Search, Filter } from "lucide-react"

interface ReliefCenter {
  id: string
  name: string
  type: "shelter" | "medical" | "food" | "supply" | "evacuation"
  status: "open" | "full" | "closed" | "limited"
  location: {
    lat: number
    lng: number
    address: string
  }
  contact: {
    phone: string
    email?: string
  }
  capacity: {
    current: number
    maximum: number
  }
  services: string[]
  hours: string
  lastUpdated: Date
  distance?: number
}

const mockReliefCenters: ReliefCenter[] = [
  {
    id: "1",
    name: "Downtown Emergency Shelter",
    type: "shelter",
    status: "open",
    location: {
      lat: 40.7128,
      lng: -74.006,
      address: "123 Main Street, Downtown",
    },
    contact: {
      phone: "(555) 123-4567",
      email: "downtown.shelter@emergency.gov",
    },
    capacity: {
      current: 85,
      maximum: 150,
    },
    services: ["Temporary Housing", "Meals", "Medical Care", "Pet Care"],
    hours: "24/7",
    lastUpdated: new Date(Date.now() - 15 * 60 * 1000),
    distance: 0.8,
  },
  {
    id: "2",
    name: "Central Medical Station",
    type: "medical",
    status: "open",
    location: {
      lat: 40.7589,
      lng: -73.9851,
      address: "456 Health Ave, Central District",
    },
    contact: {
      phone: "(555) 987-6543",
    },
    capacity: {
      current: 12,
      maximum: 25,
    },
    services: ["Emergency Medical Care", "First Aid", "Prescription Refills", "Mental Health Support"],
    hours: "24/7",
    lastUpdated: new Date(Date.now() - 30 * 60 * 1000),
    distance: 1.2,
  },
  {
    id: "3",
    name: "Community Food Distribution",
    type: "food",
    status: "limited",
    location: {
      lat: 40.6782,
      lng: -73.9442,
      address: "789 Community Blvd, Riverside",
    },
    contact: {
      phone: "(555) 456-7890",
    },
    capacity: {
      current: 200,
      maximum: 300,
    },
    services: ["Hot Meals", "Food Packages", "Water Distribution", "Baby Formula"],
    hours: "8:00 AM - 8:00 PM",
    lastUpdated: new Date(Date.now() - 45 * 60 * 1000),
    distance: 2.1,
  },
  {
    id: "4",
    name: "North Side Supply Center",
    type: "supply",
    status: "open",
    location: {
      lat: 40.7831,
      lng: -73.9712,
      address: "321 Supply St, North Side",
    },
    contact: {
      phone: "(555) 321-0987",
    },
    capacity: {
      current: 45,
      maximum: 100,
    },
    services: ["Clothing", "Blankets", "Hygiene Kits", "Emergency Supplies"],
    hours: "9:00 AM - 6:00 PM",
    lastUpdated: new Date(Date.now() - 60 * 60 * 1000),
    distance: 1.8,
  },
  {
    id: "5",
    name: "Westside Evacuation Center",
    type: "evacuation",
    status: "full",
    location: {
      lat: 40.7282,
      lng: -74.0776,
      address: "654 Safe Haven Dr, Westside",
    },
    contact: {
      phone: "(555) 654-3210",
    },
    capacity: {
      current: 200,
      maximum: 200,
    },
    services: ["Temporary Shelter", "Transportation", "Communication Center", "Pet Shelter"],
    hours: "24/7",
    lastUpdated: new Date(Date.now() - 20 * 60 * 1000),
    distance: 3.2,
  },
]

export function ReliefCenterMap() {
  const [centers, setCenters] = useState(mockReliefCenters)
  const [selectedCenter, setSelectedCenter] = useState<ReliefCenter | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredCenters = centers.filter((center) => {
    const matchesSearch =
      center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      center.location.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || center.type === typeFilter
    const matchesStatus = statusFilter === "all" || center.status === statusFilter

    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-green-500"
      case "limited":
        return "bg-yellow-500"
      case "full":
        return "bg-orange-500"
      case "closed":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "shelter":
        return <Bed className="w-4 h-4" />
      case "medical":
        return <span className="text-sm">🏥</span>
      case "food":
        return <Utensils className="w-4 h-4" />
      case "supply":
        return <span className="text-sm">📦</span>
      case "evacuation":
        return <span className="text-sm">🚌</span>
      default:
        return <MapPin className="w-4 h-4" />
    }
  }

  const getCapacityPercentage = (current: number, maximum: number) => {
    return Math.round((current / maximum) * 100)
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
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Map Container */}
      <div className="lg:col-span-2">
        <Card className="h-[600px]">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Relief Centers Map
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 h-full">
            <div className="w-full h-full bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 relative overflow-hidden rounded-b-lg">
              {/* Simulated Map Background */}
              <div className="absolute inset-0 opacity-20">
                <div className="w-full h-full bg-[url('/street-map-layout.jpg')] bg-cover bg-center" />
              </div>

              {/* Relief Center Markers */}
              {filteredCenters.map((center) => (
                <div
                  key={center.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  style={{
                    left: `${50 + (center.location.lng + 74.006) * 100}%`,
                    top: `${50 - (center.location.lat - 40.7128) * 100}%`,
                  }}
                  onClick={() => setSelectedCenter(center)}
                >
                  {/* Center Marker */}
                  <div
                    className={`w-10 h-10 rounded-full ${getStatusColor(center.status)} flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform`}
                  >
                    {getTypeIcon(center.type)}
                  </div>

                  {/* Center Label */}
                  <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 px-2 py-1 rounded shadow-lg text-xs whitespace-nowrap">
                    {center.name}
                  </div>

                  {/* Distance Badge */}
                  {center.distance && (
                    <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs px-1 py-0.5 rounded-full">
                      {center.distance}km
                    </div>
                  )}
                </div>
              ))}

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg">
                <h4 className="font-semibold text-sm mb-2">Center Types</h4>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <Bed className="w-3 h-3" />
                    Shelter
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-sm">🏥</span>
                    Medical
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Utensils className="w-3 h-3" />
                    Food
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-sm">📦</span>
                    Supplies
                  </div>
                </div>
              </div>

              {/* Status Legend */}
              <div className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg">
                <h4 className="font-semibold text-sm mb-2">Status</h4>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    Open
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    Limited
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full bg-orange-500" />
                    Full
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    Closed
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Center Details & Filters */}
      <div className="space-y-4">
        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Filter className="w-5 h-5" />
              Find Centers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search centers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="shelter">Shelters</SelectItem>
                <SelectItem value="medical">Medical</SelectItem>
                <SelectItem value="food">Food Distribution</SelectItem>
                <SelectItem value="supply">Supply Centers</SelectItem>
                <SelectItem value="evacuation">Evacuation</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="limited">Limited Capacity</SelectItem>
                <SelectItem value="full">Full</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Selected Center Details */}
        {selectedCenter ? (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{selectedCenter.name}</CardTitle>
                <Badge className={getStatusColor(selectedCenter.status)}>{selectedCenter.status.toUpperCase()}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Type</p>
                <div className="flex items-center gap-2">
                  {getTypeIcon(selectedCenter.type)}
                  <span className="capitalize">{selectedCenter.type}</span>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Address</p>
                <p className="text-sm">{selectedCenter.location.address}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Distance</p>
                <p className="text-sm">{selectedCenter.distance} km away</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Capacity</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getStatusColor(selectedCenter.status)}`}
                      style={{
                        width: `${getCapacityPercentage(selectedCenter.capacity.current, selectedCenter.capacity.maximum)}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm">
                    {selectedCenter.capacity.current}/{selectedCenter.capacity.maximum}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Services</p>
                <div className="flex flex-wrap gap-1">
                  {selectedCenter.services.map((service, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Hours</p>
                <p className="text-sm">{selectedCenter.hours}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Contact</p>
                <p className="text-sm">{selectedCenter.contact.phone}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Last Updated</p>
                <p className="text-sm">{formatTimeAgo(selectedCenter.lastUpdated)}</p>
              </div>

              <div className="pt-4 space-y-2">
                <Button className="w-full">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Center
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-6 text-center">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Click on a center marker to view details</p>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Open Centers</span>
                <Badge variant="secondary">{centers.filter((c) => c.status === "open").length}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Total Capacity</span>
                <Badge variant="secondary">{centers.reduce((sum, c) => sum + c.capacity.maximum, 0)}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Currently Occupied</span>
                <Badge variant="secondary">{centers.reduce((sum, c) => sum + c.capacity.current, 0)}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
