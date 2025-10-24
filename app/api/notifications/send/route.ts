import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { requireRole } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    // Only government officials can send notifications
    await requireRole(request, ["government"])

    const { title, message, severity, location, radius } = await request.json()

    if (!title || !message) {
      return NextResponse.json({ error: "Title and message are required" }, { status: 400 })
    }

    // Store notification in Firestore
    const notificationRef = await adminDb.collection("notifications").add({
      title,
      message,
      severity: severity || "medium",
      location: location || null,
      radius: radius || 10,
      timestamp: new Date().toISOString(),
      sentBy: "government",
      isActive: true,
    })

    // Send push notifications (Firebase Cloud Messaging)
    await sendPushNotifications(title, message, severity, location, radius)

    // Send SMS/Email alerts
    await sendAlertMessages(title, message, location, radius)

    return NextResponse.json({
      success: true,
      notificationId: notificationRef.id,
      message: "Notification sent successfully",
    })
  } catch (error: any) {
    console.error("Notification send error:", error)
    return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
  }
}

async function sendPushNotifications(title: string, message: string, severity: string, location: any, radius: number) {
  // Implementation for Firebase Cloud Messaging
  // This would send push notifications to users in the affected area
  console.log("Sending push notifications:", { title, message, severity })
}

async function sendAlertMessages(title: string, message: string, location: any, radius: number) {
  // Implementation for SMS/Email alerts using WhatsApp Cloud API or EmailJS
  console.log("Sending alert messages:", { title, message })
}
