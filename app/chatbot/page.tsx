import EmergencyChatbot from "@/components/chatbot/emergency-chatbot"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Phone, MapPin } from "lucide-react"

const emergencyContacts = [
  { service: "Emergency Services", number: "108", icon: AlertTriangle },
  { service: "Fire Department", number: "101", icon: AlertTriangle },
  { service: "Police", number: "100", icon: Phone },
  { service: "Ambulance", number: "102", icon: Phone },
]

export default function ChatbotPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Emergency AI Assistant</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get immediate emergency guidance and support through our AI-powered chatbot. Available 24/7 for disaster
            response assistance.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <EmergencyChatbot />
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Phone className="h-5 w-5 text-red-600" />
                  Emergency Contacts
                </CardTitle>
                <CardDescription>Call immediately if in immediate danger</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {emergencyContacts.map((contact) => {
                  const Icon = contact.icon
                  return (
                    <div key={contact.service} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-red-600" />
                        <span className="font-medium text-sm">{contact.service}</span>
                      </div>
                      <a href={`tel:${contact.number}`} className="text-lg font-bold text-red-600 hover:text-red-700">
                        {contact.number}
                      </a>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  Quick Actions
                </CardTitle>
                <CardDescription>Access other DisasterSense features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <a
                  href="/relief-centers"
                  className="block p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <div className="font-medium text-blue-900">Find Relief Centers</div>
                  <div className="text-sm text-blue-700">Locate nearby shelters and aid</div>
                </a>
                <a href="/report" className="block p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
                  <div className="font-medium text-orange-900">Report Incident</div>
                  <div className="text-sm text-orange-700">Report emergencies or missing persons</div>
                </a>
                <a href="/volunteer" className="block p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                  <div className="font-medium text-green-900">Volunteer Help</div>
                  <div className="text-sm text-green-700">Connect with volunteers</div>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
