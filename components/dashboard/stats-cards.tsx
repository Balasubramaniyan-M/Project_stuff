"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Users, MapPin, Heart, TrendingUp, Clock } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

export function StatsCards() {
  const { user } = useAuth()

  const getStatsForRole = () => {
    switch (user?.role) {
      case "victim":
        return [
          {
            title: "Active Alerts",
            value: "3",
            description: "In your area",
            icon: AlertTriangle,
            trend: "+2 from yesterday",
            color: "text-destructive",
          },
          {
            title: "Nearby Help",
            value: "12",
            description: "Relief centers",
            icon: MapPin,
            trend: "2.5km average distance",
            color: "text-primary",
          },
          {
            title: "Response Time",
            value: "8min",
            description: "Average response",
            icon: Clock,
            trend: "15% faster than usual",
            color: "text-green-600",
          },
          {
            title: "Community Support",
            value: "89%",
            description: "Help availability",
            icon: Heart,
            trend: "High support level",
            color: "text-secondary",
          },
        ]
      case "volunteer":
        return [
          {
            title: "Help Requests",
            value: "24",
            description: "Pending nearby",
            icon: Users,
            trend: "+8 new today",
            color: "text-primary",
          },
          {
            title: "Hours Contributed",
            value: "156",
            description: "This month",
            icon: Clock,
            trend: "+12 from last month",
            color: "text-green-600",
          },
          {
            title: "People Helped",
            value: "43",
            description: "Total assisted",
            icon: Heart,
            trend: "+5 this week",
            color: "text-secondary",
          },
          {
            title: "Active Alerts",
            value: "7",
            description: "In coverage area",
            icon: AlertTriangle,
            trend: "3 high priority",
            color: "text-destructive",
          },
        ]
      case "ngo":
        return [
          {
            title: "Active Operations",
            value: "15",
            description: "Relief operations",
            icon: MapPin,
            trend: "+3 new this week",
            color: "text-primary",
          },
          {
            title: "Resources Distributed",
            value: "2.4K",
            description: "Items this month",
            icon: Heart,
            trend: "+18% from last month",
            color: "text-green-600",
          },
          {
            title: "Volunteers Coordinated",
            value: "89",
            description: "Active volunteers",
            icon: Users,
            trend: "+12 new volunteers",
            color: "text-secondary",
          },
          {
            title: "Emergency Responses",
            value: "31",
            description: "This month",
            icon: AlertTriangle,
            trend: "Average 2.3 hours response",
            color: "text-destructive",
          },
        ]
      case "government":
        return [
          {
            title: "Active Incidents",
            value: "18",
            description: "Across all regions",
            icon: AlertTriangle,
            trend: "-2 from yesterday",
            color: "text-destructive",
          },
          {
            title: "Resource Allocation",
            value: "94%",
            description: "Efficiency rate",
            icon: TrendingUp,
            trend: "+5% improvement",
            color: "text-green-600",
          },
          {
            title: "Relief Centers",
            value: "47",
            description: "Currently active",
            icon: MapPin,
            trend: "3 new centers opened",
            color: "text-primary",
          },
          {
            title: "Coordination Score",
            value: "8.7/10",
            description: "Inter-agency rating",
            icon: Users,
            trend: "+0.3 from last month",
            color: "text-secondary",
          },
        ]
      default:
        return []
    }
  }

  const stats = getStatsForRole()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="relative overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            <div className="flex items-center mt-2">
              <Badge variant="secondary" className="text-xs">
                {stat.trend}
              </Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
