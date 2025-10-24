"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Clock, Users, MapPin, Star, Award, Calendar, CheckCircle } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

interface VolunteerStats {
  totalHours: number
  completedTasks: number
  rating: number
  badgesEarned: string[]
  currentStreak: number
}

interface ActiveAssignment {
  id: string
  title: string
  type: string
  urgency: string
  location: string
  estimatedDuration: string
  progress: number
  startTime: Date
}

const mockVolunteerStats: VolunteerStats = {
  totalHours: 156,
  completedTasks: 43,
  rating: 4.8,
  badgesEarned: ["First Responder", "Medical Helper", "Community Hero", "Reliable Volunteer"],
  currentStreak: 12,
}

const mockActiveAssignments: ActiveAssignment[] = [
  {
    id: "1",
    title: "Elderly Couple Evacuation",
    type: "evacuation",
    urgency: "critical",
    location: "456 Oak Street, Apt 3B",
    estimatedDuration: "2-3 hours",
    progress: 65,
    startTime: new Date(Date.now() - 90 * 60 * 1000),
  },
  {
    id: "2",
    title: "Food Distribution Help",
    type: "supplies",
    urgency: "medium",
    location: "654 Community Center Dr",
    estimatedDuration: "4-6 hours",
    progress: 25,
    startTime: new Date(Date.now() - 30 * 60 * 1000),
  },
]

export function VolunteerDashboard() {
  const { user } = useAuth()
  const [stats] = useState(mockVolunteerStats)
  const [activeAssignments] = useState(mockActiveAssignments)

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`
    } else {
      return `${Math.floor(diffInMinutes / 60)}h ago`
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                {user?.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">Welcome back, {user?.name}!</h2>
              <p className="text-muted-foreground">Thank you for helping your community during these critical times.</p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{stats.rating}/5.0</span>
                </div>
                <Badge variant="secondary">{stats.currentStreak} day streak</Badge>
                <Badge variant="outline">Level: Community Hero</Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">{stats.totalHours}</p>
              <p className="text-sm text-muted-foreground">Hours Contributed</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.completedTasks}</p>
                <p className="text-sm text-muted-foreground">Tasks Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.totalHours}</p>
                <p className="text-sm text-muted-foreground">Total Hours</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.rating}</p>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.badgesEarned.length}</p>
                <p className="text-sm text-muted-foreground">Badges Earned</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Assignments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Active Assignments
            </CardTitle>
          </CardHeader>
          <CardContent>
            {activeAssignments.length > 0 ? (
              <div className="space-y-4">
                {activeAssignments.map((assignment) => (
                  <div key={assignment.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{assignment.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getUrgencyColor(assignment.urgency)}>
                            {assignment.urgency.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="capitalize">
                            {assignment.type}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {assignment.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Started {formatTimeAgo(assignment.startTime)}
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{assignment.progress}%</span>
                      </div>
                      <Progress value={assignment.progress} className="h-2" />
                    </div>

                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline">
                        Update Status
                      </Button>
                      <Button size="sm">Complete Task</Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No active assignments</p>
                <Button className="mt-4" asChild>
                  <a href="/volunteer">Find Help Requests</a>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Achievements & Badges */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              Achievements & Badges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {stats.badgesEarned.map((badge, index) => (
                  <div key={index} className="p-3 bg-muted rounded-lg text-center">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mx-auto mb-2">
                      <Award className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <p className="text-xs font-medium">{badge}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-semibold mb-3">Recent Achievements</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 bg-green-50 dark:bg-green-950 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    <div>
                      <p className="text-sm font-medium">Completed 40+ Tasks</p>
                      <p className="text-xs text-muted-foreground">Earned 2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <Star className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <div>
                      <p className="text-sm font-medium">5-Star Rating Streak</p>
                      <p className="text-xs text-muted-foreground">Earned 1 week ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="h-20 flex-col gap-2" asChild>
              <a href="/volunteer">
                <Users className="w-6 h-6" />
                <span>Find Help Requests</span>
              </a>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <Calendar className="w-6 h-6" />
              <span>Schedule Availability</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <MapPin className="w-6 h-6" />
              <span>Update Location</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
