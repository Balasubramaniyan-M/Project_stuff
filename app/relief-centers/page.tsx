"use client"

import { useState } from "react"
import { ReliefCenterMap } from "@/components/relief/relief-center-map"
import { ReliefCenterList } from "@/components/relief/relief-center-list"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, List, Navigation, Phone, AlertTriangle, RefreshCw } from "lucide-react"

export default function ReliefCentersPage() {
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const handleRefresh = () => {
    setLastUpdated(new Date())
    // In a real app, this would trigger a data refresh
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-balance">Relief Centers & Safe Zones</h1>
          <p className="text-muted-foreground">
            Find nearby shelters, medical facilities, food distribution centers, and emergency supplies
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline">
            <Navigation className="w-4 h-4 mr-2" />
            Use My Location
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">6</p>
                <p className="text-sm text-muted-foreground">Open Centers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <span className="text-lg">🏠</span>
              </div>
              <div>
                <p className="text-2xl font-bold">890</p>
                <p className="text-sm text-muted-foreground">Total Capacity</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <span className="text-lg">👥</span>
              </div>
              <div>
                <p className="text-2xl font-bold">550</p>
                <p className="text-sm text-muted-foreground">Currently Occupied</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <Navigation className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">0.8km</p>
                <p className="text-sm text-muted-foreground">Nearest Center</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Emergency Notice */}
      <Card className="border-orange-200 dark:border-orange-800">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-orange-800 dark:text-orange-200">High Demand Alert</h3>
              <p className="text-orange-600 dark:text-orange-400 text-sm">
                Several centers are approaching capacity. Consider alternative locations or contact centers directly for
                availability.
              </p>
            </div>
            <Button variant="outline" size="sm">
              <Phone className="w-4 h-4 mr-2" />
              Emergency Line
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Center Views */}
      <Tabs defaultValue="map" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="map" className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Map View
          </TabsTrigger>
          <TabsTrigger value="list" className="flex items-center gap-2">
            <List className="w-4 h-4" />
            List View
          </TabsTrigger>
        </TabsList>

        <TabsContent value="map" className="space-y-4">
          <ReliefCenterMap />
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <ReliefCenterList />
        </TabsContent>
      </Tabs>

      {/* Help Information */}
      <Card>
        <CardHeader>
          <CardTitle>Need Help Finding the Right Center?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Types of Relief Centers</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>
                  • <strong>Shelters:</strong> Temporary housing with meals and basic amenities
                </li>
                <li>
                  • <strong>Medical:</strong> Emergency medical care and prescription services
                </li>
                <li>
                  • <strong>Food Distribution:</strong> Hot meals and emergency food packages
                </li>
                <li>
                  • <strong>Supply Centers:</strong> Clothing, blankets, and emergency supplies
                </li>
                <li>
                  • <strong>Evacuation:</strong> Transportation and temporary shelter
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">What to Bring</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Valid identification for all family members</li>
                <li>• Medications and medical supplies</li>
                <li>• Important documents (insurance, medical records)</li>
                <li>• Personal hygiene items</li>
                <li>• Comfort items for children and pets</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
