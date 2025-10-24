"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Package, Utensils, Shirt, Pill, Users, MapPin } from "lucide-react"

const resourceData = [
  {
    id: 1,
    type: "Food",
    icon: Utensils,
    needed: 1000,
    collected: 750,
    unit: "kg",
    priority: "high",
    location: "Chennai Relief Center",
  },
  {
    id: 2,
    type: "Clothing",
    icon: Shirt,
    needed: 500,
    collected: 320,
    unit: "pieces",
    priority: "medium",
    location: "Coimbatore Shelter",
  },
  {
    id: 3,
    type: "Medicine",
    icon: Pill,
    needed: 200,
    collected: 180,
    unit: "units",
    priority: "critical",
    location: "Madurai Medical Camp",
  },
  {
    id: 4,
    type: "General Supplies",
    icon: Package,
    needed: 300,
    collected: 150,
    unit: "items",
    priority: "low",
    location: "Trichy Distribution Center",
  },
]

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "critical":
      return "bg-red-100 text-red-800 border-red-200"
    case "high":
      return "bg-orange-100 text-orange-800 border-orange-200"
    case "medium":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "low":
      return "bg-green-100 text-green-800 border-green-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export default function ResourceTracker() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Resource Tracking</h2>
        <p className="text-gray-600">Monitor resource collection and distribution across relief centers</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {resourceData.map((resource) => {
          const Icon = resource.icon
          const percentage = Math.round((resource.collected / resource.needed) * 100)

          return (
            <Card key={resource.id} className="relative">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Icon className="h-5 w-5 text-blue-600" />
                    {resource.type}
                  </CardTitle>
                  <Badge className={getPriorityColor(resource.priority)}>{resource.priority}</Badge>
                </div>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {resource.location}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-medium">{percentage}%</span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>
                      Collected: {resource.collected} {resource.unit}
                    </span>
                    <span>
                      Needed: {resource.needed} {resource.unit}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>
                      {resource.needed - resource.collected > 0
                        ? `${resource.needed - resource.collected} ${resource.unit} still needed`
                        : "Target achieved!"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
