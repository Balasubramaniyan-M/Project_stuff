import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import DonationForm from "@/components/donations/donation-form"
import ResourceTracker from "@/components/donations/resource-tracker"
import { Heart, BarChart3 } from "lucide-react"

export default function DonationsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Donations & Resource Management</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Support disaster relief efforts through donations and track resource distribution across relief centers in
            real-time.
          </p>
        </div>

        <Tabs defaultValue="donate" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="donate" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Make Donation
            </TabsTrigger>
            <TabsTrigger value="track" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Track Resources
            </TabsTrigger>
          </TabsList>

          <TabsContent value="donate" className="space-y-6">
            <DonationForm />
          </TabsContent>

          <TabsContent value="track" className="space-y-6">
            <ResourceTracker />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
