"use client"
import { IncidentForm } from "@/components/report/incident-form"
import { MissingPersonForm } from "@/components/report/missing-person-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, User, Phone, Clock } from "lucide-react"

export default function ReportPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-balance">Report Emergency or Missing Person</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Report incidents requiring emergency response or submit missing person information to help coordinate search
          efforts.
        </p>
      </div>

      {/* Emergency Contact Info */}
      <Card className="max-w-4xl mx-auto border-red-200 dark:border-red-800">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-red-800 dark:text-red-200">
                For Immediate Life-Threatening Emergencies
              </h3>
              <p className="text-red-600 dark:text-red-400">
                Call 911 directly. Do not use this form for immediate emergencies.
              </p>
            </div>
            <Button variant="destructive" size="lg" asChild>
              <a href="tel:911">Call 911</a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Report Types */}
      <div className="max-w-4xl mx-auto">
        <Tabs defaultValue="incident" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="incident" className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Report Incident
            </TabsTrigger>
            <TabsTrigger value="missing" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Missing Person
            </TabsTrigger>
          </TabsList>

          <TabsContent value="incident" className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-semibold">Report Emergency Incident</h2>
              <p className="text-muted-foreground">
                Report fires, floods, building collapses, accidents, and other emergencies requiring coordinated
                response.
              </p>
            </div>
            <IncidentForm />
          </TabsContent>

          <TabsContent value="missing" className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-semibold">Report Missing Person</h2>
              <p className="text-muted-foreground">
                Submit detailed information about a missing person to help law enforcement and search teams.
              </p>
            </div>
            <MissingPersonForm />
          </TabsContent>
        </Tabs>
      </div>

      {/* Help Information */}
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            What Happens After You Submit?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Incident Reports</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Emergency services are notified immediately</li>
                <li>• Response teams are dispatched based on severity</li>
                <li>• You'll receive updates via SMS and email</li>
                <li>• Volunteers may be coordinated if needed</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Missing Person Reports</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Information shared with law enforcement</li>
                <li>• Search teams and volunteers are alerted</li>
                <li>• Social media and public alerts may be issued</li>
                <li>• Regular updates provided on search progress</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
