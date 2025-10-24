"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MapPin, Clock, Users, Phone, MessageCircle, Search, Filter, AlertTriangle } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

interface HelpRequest {
  id: string
  title: string
  description: string
  type: "evacuation" | "medical" | "supplies" | "rescue" | "transport" | "other"
  urgency: "low" | "medium" | "high" | "critical"
  location: {
    address: string
    coordinates: { lat: number; lng: number }
  }
  requester: {
    name: string
    phone: string
    verified: boolean
  }
  volunteersNeeded: number
  volunteersAssigned: number
  skills: string[]
  estimatedDuration: string
  createdAt: Date
  status: "open" | "assigned" | "in-progress" | "completed"
  distance?: number
}

const mockHelpRequests: HelpRequest[] = [
  {
    id: "1",
    title: "Elderly Couple Needs Evacuation",
    description:
      "Elderly couple on 3rd floor unable to evacuate due to mobility issues. Need assistance getting to ground level and transportation to shelter.",
    type: "evacuation",
    urgency: "critical",
    location: {
      address: "456 Oak Street, Apt 3B",
      coordinates: { lat: 40.7128, lng: -74.006 },
    },
    requester: {
      name: "Sarah Johnson",
      phone: "(555) 123-4567",
      verified: true,
    },
    volunteersNeeded: 3,
    volunteersAssigned: 1,
    skills: ["Physical Assistance", "Transportation"],
    estimatedDuration: "2-3 hours",
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
    status: "open",
    distance: 0.5,
  },
  {
    id: "2",
    title: "Medical Supplies Delivery",
    description:
      "Diabetic patient needs insulin delivery. Pharmacy is closed and patient cannot travel to relief center.",
    type: "medical",
    urgency: "high",
    location: {
      address: "789 Pine Avenue",
      coordinates: { lat: 40.7589, lng: -73.9851 },
    },
    requester: {
      name: "Michael Chen",
      phone: "(555) 987-6543",
      verified: true,
    },
    volunteersNeeded: 1,
    volunteersAssigned: 0,
    skills: ["Medical Knowledge", "Transportation"],
    estimatedDuration: "1-2 hours",
    createdAt: new Date(Date.now() - 45 * 60 * 1000),
    status: "open",
    distance: 1.2,
  },
  {
    id: "3",
    title: "Family with Pets Needs Transport",
    description:
      "Family of 4 with 2 dogs needs transportation to pet-friendly shelter. Car was damaged in the incident.",
    type: "transport",
    urgency: "medium",
    location: {
      address: "321 Elm Street",
      coordinates: { lat: 40.6782, lng: -73.9442 },
    },
    requester: {
      name: "Lisa Rodriguez",
      phone: "(555) 456-7890",
      verified: false,
    },
    volunteersNeeded: 2,
    volunteersAssigned: 2,
    skills: ["Transportation", "Pet Care"],
    estimatedDuration: "1 hour",
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
    status: "assigned",
    distance: 2.1,
  },
  {
    id: "4",
    title: "Food Distribution Help Needed",
    description: "Need volunteers to help distribute food packages at community center. Heavy lifting required.",
    type: "supplies",
    urgency: "medium",
    location: {
      address: "654 Community Center Dr",
      coordinates: { lat: 40.7831, lng: -73.9712 },
    },
    requester: {
      name: "Red Cross Volunteer",
      phone: "(555) 321-0987",
      verified: true,
    },
    volunteersNeeded: 5,
    volunteersAssigned: 3,
    skills: ["Physical Labor", "Organization"],
    estimatedDuration: "4-6 hours",
    createdAt: new Date(Date.now() - 90 * 60 * 1000),
    status: "open",
    distance: 1.8,
  },
  {
    id: "5",
    title: "Search for Missing Cat",
    description: "Cat went missing during evacuation. Last seen near the old bridge. Family is very worried.",
    type: "rescue",
    urgency: "low",
    location: {
      address: "Old Bridge Area, Riverside",
      coordinates: { lat: 40.7282, lng: -74.0776 },
    },
    requester: {
      name: "Emma Thompson",
      phone: "(555) 654-3210",
      verified: true,
    },
    volunteersNeeded: 2,
    volunteersAssigned: 1,
    skills: ["Animal Handling", "Search & Rescue"],
    estimatedDuration: "2-4 hours",
    createdAt: new Date(Date.now() - 120 * 60 * 1000),
    status: "in-progress",
    distance: 3.2,
  },
]

export function HelpRequests() {
  const { user } = useAuth()
  const [requests, setRequests] = useState(mockHelpRequests)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [urgencyFilter, setUrgencyFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("open")

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.location.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || request.type === typeFilter
    const matchesUrgency = urgencyFilter === "all" || request.urgency === urgencyFilter
    const matchesStatus = statusFilter === "all" || request.status === statusFilter

    return matchesSearch && matchesType && matchesUrgency && matchesStatus
  })

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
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
      case "open":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "assigned":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "in-progress":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "evacuation":
        return "🚨"
      case "medical":
        return "🏥"
      case "supplies":
        return "📦"
      case "rescue":
        return "🔍"
      case "transport":
        return "🚗"
      case "other":
        return "❓"
      default:
        return "🤝"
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

  const handleVolunteer = (requestId: string) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId ? { ...request, volunteersAssigned: request.volunteersAssigned + 1 } : request,
      ),
    )
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Find Help Requests
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search requests..."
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
                <SelectItem value="evacuation">Evacuation</SelectItem>
                <SelectItem value="medical">Medical</SelectItem>
                <SelectItem value="supplies">Supplies</SelectItem>
                <SelectItem value="rescue">Rescue</SelectItem>
                <SelectItem value="transport">Transport</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>

            <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by urgency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Urgencies</SelectItem>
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
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">Showing {filteredRequests.length} help requests</p>
        <div className="flex items-center gap-2">
          <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
            {requests.filter((r) => r.urgency === "critical").length} Critical
          </Badge>
          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            {requests.filter((r) => r.status === "open").length} Open
          </Badge>
        </div>
      </div>

      {/* Help Requests */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <Card key={request.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {/* Request Icon */}
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                  {getTypeIcon(request.type)}
                </div>

                {/* Request Content */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-balance">{request.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getUrgencyColor(request.urgency)}>{request.urgency.toUpperCase()}</Badge>
                        <Badge className={getStatusColor(request.status)}>{request.status.toUpperCase()}</Badge>
                        <Badge variant="outline" className="capitalize">
                          {request.type}
                        </Badge>
                        {request.distance && <Badge variant="secondary">{request.distance} km away</Badge>}
                      </div>
                    </div>
                    {request.urgency === "critical" && <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />}
                  </div>

                  <p className="text-muted-foreground text-pretty">{request.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Location</p>
                      <p className="text-sm flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {request.location.address}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Estimated Duration</p>
                      <p className="text-sm flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {request.estimatedDuration}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Volunteers Needed</p>
                      <div className="flex items-center gap-2">
                        <Users className="w-3 h-3" />
                        <span className="text-sm">
                          {request.volunteersAssigned}/{request.volunteersNeeded}
                        </span>
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-primary"
                            style={{ width: `${(request.volunteersAssigned / request.volunteersNeeded) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Requester</p>
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-xs">{request.requester.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{request.requester.name}</span>
                        {request.requester.verified && (
                          <Badge variant="secondary" className="text-xs">
                            Verified
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Skills Needed</p>
                    <div className="flex flex-wrap gap-1">
                      {request.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <p className="text-xs text-muted-foreground">Posted: {formatTimeAgo(request.createdAt)}</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Message
                      </Button>
                      <Button variant="outline" size="sm">
                        <Phone className="w-4 h-4 mr-2" />
                        Call
                      </Button>
                      {request.status === "open" && request.volunteersAssigned < request.volunteersNeeded && (
                        <Button
                          size="sm"
                          onClick={() => handleVolunteer(request.id)}
                          disabled={user?.role !== "volunteer"}
                        >
                          <Users className="w-4 h-4 mr-2" />
                          Volunteer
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

      {filteredRequests.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No help requests found</h3>
            <p className="text-muted-foreground">
              No requests match your current filters. Try adjusting your search criteria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
