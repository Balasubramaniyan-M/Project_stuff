"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, MapPin, Users, Heart, Plus, ExternalLink } from "lucide-react"

export default function DashboardPage() {
  const { user } = useAuth()

  if (!user) return null

  const getWelcomeMessage = () => {
    const timeOfDay = new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening"
    return `Good ${timeOfDay}, ${user.name}`
  }

  const getQuickActions = () => {
    switch (user.role) {
      case "victim":
        return [
          { label: "Report Emergency", href: "/report", icon: AlertTriangle, variant: "destructive" as const },
          { label: "Find Help", href: "/relief-centers", icon: MapPin, variant: "default" as const },
          { label: "Chat with AI", href: "/chat", icon: Users, variant: "secondary" as const },
        ]
      case "volunteer":
        return [
          { label: "View Requests", href: "/volunteer", icon: Users, variant: "default" as const },
          { label: "Check Alerts", href: "/alerts", icon: AlertTriangle, variant: "destructive" as const },
          { label: "Find Centers", href: "/relief-centers", icon: MapPin, variant: "secondary" as const },
        ]
      case "ngo":
        return [
          { label: "Manage Resources", href: "/resources", icon: Heart, variant: "default" as const },
          { label: "Coordinate Volunteers", href: "/volunteer", icon: Users, variant: "secondary" as const },
          { label: "Admin Panel", href: "/admin", icon: Plus, variant: "outline" as const },
        ]
      case "government":
        return [
          { label: "Admin Dashboard", href: "/admin", icon: Plus, variant: "default" as const },
          { label: "Resource Tracking", href: "/resources", icon: Heart, variant: "secondary" as const },
          { label: "System Overview", href: "/alerts", icon: AlertTriangle, variant: "outline" as const },
        ]
      default:
        return []
    }
  }

  const quickActions = getQuickActions()

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-balance">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground">
            {user.role === "victim" && "Stay safe and get the help you need during emergencies."}
            {user.role === "volunteer" && "Thank you for helping your community during critical times."}
            {user.role === "ngo" && "Coordinate relief efforts and manage resources effectively."}
            {user.role === "government" && "Monitor and coordinate emergency response operations."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={user.verified ? "default" : "secondary"}>
            {user.verified ? "Verified" : "Pending Verification"}
          </Badge>
        </div>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {quickActions.map((action, index) => (
              <Button key={index} variant={action.variant} className="flex items-center gap-2" asChild>
                <a href={action.href}>
                  <action.icon className="w-4 h-4" />
                  {action.label}
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <StatsCards />

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>

        {/* Emergency Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Emergency Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950 rounded-lg">
              <div>
                <p className="font-medium text-green-800 dark:text-green-200">System Status</p>
                <p className="text-sm text-green-600 dark:text-green-400">All systems operational</p>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            </div>

            <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
              <div>
                <p className="font-medium text-yellow-800 dark:text-yellow-200">Weather Alert</p>
                <p className="text-sm text-yellow-600 dark:text-yellow-400">Moderate rain expected</p>
              </div>
              <Badge variant="secondary">Active</Badge>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <div>
                <p className="font-medium text-blue-800 dark:text-blue-200">Response Teams</p>
                <p className="text-sm text-blue-600 dark:text-blue-400">12 teams on standby</p>
              </div>
              <Badge variant="outline">Ready</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
