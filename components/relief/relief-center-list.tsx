"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Clock, Users, Navigation, Search, Filter, Bed, Utensils } from "lucide-react"

interface ReliefCenter {
  id: string
  name: string
  type: "shelter" | "medical" | "food" | "supply" | "evacuation"
  status: "open" | "full" | "closed" | "limited"
  location: {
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
  description: string
}

const mockReliefCenters: ReliefCenter[] = [
  {
    id: "1",
    name: "Downtown Emergency Shelter",
    type: "shelter",
    status: "open",
    location: {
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
    services: ["Temporary Housing", "Meals", "Medical Care", "Pet Care", "Laundry"],
    hours: "24/7",
    lastUpdated: new Date(Date.now() - 15 * 60 * 1000),
    distance: 0.8,
    description: "Large emergency shelter with full amenities including meals, medical care, and pet accommodation.",
  },
  {
    id: "2",
    name: "Central Medical Station",
    type: "medical",
    status: "open",
    location: {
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
    description: "Medical facility providing emergency care, prescription services, and mental health support.",
  },
  {
    id: "3",
    name: "Community Food Distribution",
    type: "food",
    status: "limited",
    location: {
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
    description: "Food distribution center serving hot meals and providing emergency food packages.",
  },
  {
    id: "4",
    name: "North Side Supply Center",
    type: "supply",
    status: "open",
    location: {
      address: "321 Supply St, North Side",
    },
    contact: {
      phone: "(555) 321-0987",
    },
    capacity: {
      current: 45,
      maximum: 100,
    },
    services: ["Clothing", "Blankets", "Hygiene Kits", "Emergency Supplies", "Tools"],
    hours: "9:00 AM - 6:00 PM",
    lastUpdated: new Date(Date.now() - 60 * 60 * 1000),
    distance: 1.8,
    description: "Supply distribution center providing clothing, blankets, hygiene items, and emergency supplies.",
  },
  {
    id: "5",
    name: "Westside Evacuation Center",
    type: "evacuation",
    status: "full",
    location: {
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
    description: "Evacuation center with transportation services and communication facilities.",
  },
  {
    id: "6",
    name: "Riverside Mobile Medical Unit",
    type: "medical",
    status: "open",
    location: {
      address: "987 River Rd, Riverside Park",
    },
    contact: {
      phone: "(555) 789-0123",
    },
    capacity: {
      current: 8,
      maximum: 15,
    },
    services: ["Basic Medical Care", "Vaccinations", "Health Screenings"],
    hours: "10:00 AM - 6:00 PM",
    lastUpdated: new Date(Date.now() - 90 * 60 * 1000),
    distance: 2.8,
    description: "Mobile medical unit providing basic healthcare services and health screenings.",
  },
]

export function ReliefCenterList() {
  const [centers, setCenters] = useState(mockReliefCenters)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("distance")

  const filteredAndSortedCenters = centers
    .filter((center) => {
      const matchesSearch =
        center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        center.location.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        center.services.some((service) => service.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesType = typeFilter === "all" || center.type === typeFilter
      const matchesStatus = statusFilter === "all" || center.status === statusFilter

      return matchesSearch && matchesType && matchesStatus
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "distance":
          return (a.distance || 0) - (b.distance || 0)
        case "capacity":
          return b.capacity.maximum - b.capacity.current - (a.capacity.maximum - a.capacity.current)
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "limited":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "full":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      case "closed":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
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
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Find Relief Centers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="distance">Distance</SelectItem>
                <SelectItem value="capacity">Available Space</SelectItem>
                <SelectItem value="name">Name</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Showing {filteredAndSortedCenters.length} of {centers.length} relief centers
        </p>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{centers.filter((c) => c.status === "open").length} Open</Badge>
          <Badge variant="secondary">{centers.filter((c) => c.status === "limited").length} Limited</Badge>
        </div>
      </div>

      {/* Center List */}
      <div className="space-y-4">
        {filteredAndSortedCenters.map((center) => (
          <Card key={center.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {/* Center Icon */}
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  {getTypeIcon(center.type)}
                </div>

                {/* Center Content */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-balance">{center.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getStatusColor(center.status)}>{center.status.toUpperCase()}</Badge>
                        <Badge variant="outline" className="capitalize">
                          {center.type}
                        </Badge>
                        {center.distance && <Badge variant="secondary">{center.distance} km away</Badge>}
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-pretty">{center.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Location</p>
                      <p className="text-sm flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {center.location.address}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Hours</p>
                      <p className="text-sm flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {center.hours}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Capacity</p>
                      <div className="flex items-center gap-2">
                        <Users className="w-3 h-3" />
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-primary"
                            style={{
                              width: `${getCapacityPercentage(center.capacity.current, center.capacity.maximum)}%`,
                            }}
                          />
                        </div>
                        <span className="text-xs">
                          {center.capacity.current}/{center.capacity.maximum}
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Contact</p>
                      <p className="text-sm flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {center.contact.phone}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Services Available</p>
                    <div className="flex flex-wrap gap-1">
                      {center.services.map((service, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <p className="text-xs text-muted-foreground">Last updated: {formatTimeAgo(center.lastUpdated)}</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Phone className="w-4 h-4 mr-2" />
                        Call
                      </Button>
                      <Button size="sm">
                        <Navigation className="w-4 h-4 mr-2" />
                        Directions
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAndSortedCenters.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No relief centers found</h3>
            <p className="text-muted-foreground">
              No centers match your current filters. Try adjusting your search criteria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
