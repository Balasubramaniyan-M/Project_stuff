"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { AlertTriangle, MapPin, Users, Heart, Clock } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

export function RecentActivity() {
  const { user } = useAuth()

  const getActivitiesForRole = () => {
    switch (user?.role) {
      case "victim":
        return [
          {
            id: 1,
            type: "alert",
            title: "Flood Warning Issued",
            description: "Heavy rainfall expected in downtown area",
            time: "2 minutes ago",
            icon: AlertTriangle,
            severity: "high",
          },
          {
            id: 2,
            type: "help",
            title: "Relief Center Opened",
            description: "New shelter available at Community Center",
            time: "15 minutes ago",
            icon: MapPin,
            severity: "medium",
          },
          {
            id: 3,
            type: "volunteer",
            title: "Volunteer Assigned",
            description: "Sarah M. will assist with your request",
            time: "1 hour ago",
            icon: Users,
            severity: "low",
          },
        ]
      case "volunteer":
        return [
          {
            id: 1,
            type: "request",
            title: "New Help Request",
            description: "Family needs evacuation assistance",
            time: "5 minutes ago",
            icon: Users,
            severity: "high",
          },
          {
            id: 2,
            type: "completed",
            title: "Mission Completed",
            description: "Successfully delivered supplies to shelter",
            time: "2 hours ago",
            icon: Heart,
            severity: "low",
          },
          {
            id: 3,
            type: "alert",
            title: "Area Alert Update",
            description: "Flood levels decreasing in sector 7",
            time: "3 hours ago",
            icon: AlertTriangle,
            severity: "medium",
          },
        ]
      case "ngo":
        return [
          {
            id: 1,
            type: "resource",
            title: "Resource Request",
            description: "Medical supplies needed at Relief Center #3",
            time: "10 minutes ago",
            icon: Heart,
            severity: "high",
          },
          {
            id: 2,
            type: "volunteer",
            title: "Volunteer Check-in",
            description: "12 volunteers reported for duty",
            time: "30 minutes ago",
            icon: Users,
            severity: "low",
          },
          {
            id: 3,
            type: "operation",
            title: "New Operation Started",
            description: "Emergency response in residential area",
            time: "1 hour ago",
            icon: MapPin,
            severity: "high",
          },
        ]
      case "government":
        return [
          {
            id: 1,
            type: "incident",
            title: "Incident Report Filed",
            description: "Bridge damage reported in sector 12",
            time: "8 minutes ago",
            icon: AlertTriangle,
            severity: "high",
          },
          {
            id: 2,
            type: "coordination",
            title: "Inter-agency Meeting",
            description: "Emergency coordination meeting scheduled",
            time: "45 minutes ago",
            icon: Users,
            severity: "medium",
          },
          {
            id: 3,
            type: "resource",
            title: "Resource Allocation",
            description: "Emergency funds released for relief operations",
            time: "2 hours ago",
            icon: Heart,
            severity: "low",
          },
        ]
      default:
        return []
    }
  }

  const activities = getActivitiesForRole()

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-destructive text-destructive-foreground"
      case "medium":
        return "bg-secondary text-secondary-foreground"
      case "low":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-primary/10">
                  <activity.icon className="w-4 h-4 text-primary" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{activity.title}</p>
                  <Badge className={getSeverityColor(activity.severity)}>{activity.severity}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{activity.description}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
