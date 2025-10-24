"use client"

import { useState } from "react"
import { HelpRequests } from "@/components/volunteer/help-requests"
import { VolunteerDashboard } from "@/components/volunteer/volunteer-dashboard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Heart, Clock, MapPin, AlertTriangle, RefreshCw } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

export default function VolunteerPage() {
  const { user } = useAuth()
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const handleRefresh = () => {
    setLastUpdated(new Date())
    // In a real app, this would trigger a data refresh
  }

  const isVolunteer = user?.role === "volunteer"

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-balance">
            {isVolunteer ? "Volunteer Dashboard" : "Volunteer Coordination"}
          </h1>
          <p className="text-muted-foreground">
            {isVolunteer
              ? "Find help requests and coordinate your volunteer activities"
              : "Coordinate volunteers and manage help requests in your area"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          {!isVolunteer && (
            <Button>
              <Users className="w-4 h-4 mr-2" />
              Manage Volunteers
            </Button>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">24</p>
                <p className="text-sm text-muted-foreground">Open Requests</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">89</p>
                <p className="text-sm text-muted-foreground">Active Volunteers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">156</p>
                <p className="text-sm text-muted-foreground">People Helped Today</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">2.3h</p>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Emergency Notice */}
      {isVolunteer && (
        <Card className="border-orange-200 dark:border-orange-800">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold text-orange-800 dark:text-orange-200">High Priority Requests Available</h3>
                <p className="text-orange-600 dark:text-orange-400 text-sm">
                  There are 3 critical help requests in your area that need immediate attention.
                </p>
              </div>
              <Button variant="outline" size="sm">
                <MapPin className="w-4 h-4 mr-2" />
                View Map
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Content */}
      {isVolunteer ? (
        <Tabs defaultValue="dashboard" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              My Dashboard
            </TabsTrigger>
            <TabsTrigger value="requests" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Help Requests
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-4">
            <VolunteerDashboard />
          </TabsContent>

          <TabsContent value="requests" className="space-y-4">
            <HelpRequests />
          </TabsContent>
        </Tabs>
      ) : (
        <div className="space-y-4">
          <HelpRequests />
        </div>
      )}

      {/* Help Information */}
      <Card>
        <CardHeader>
          <CardTitle>Volunteer Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Safety First</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Always prioritize your personal safety</li>
                <li>• Work in teams when possible, especially for high-risk tasks</li>
                <li>• Report any unsafe conditions immediately</li>
                <li>• Follow all emergency protocols and guidelines</li>
                <li>• Stay in communication with coordination teams</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Best Practices</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Verify your identity and credentials when arriving</li>
                <li>• Be respectful and empathetic to those in need</li>
                <li>• Document your activities and report completion</li>
                <li>• Coordinate with other volunteers and organizations</li>
                <li>• Take care of your physical and mental well-being</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
