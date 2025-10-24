import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const decodedToken = await verifyAuthToken(request)

    const { quantityRequested, reason, urgency, contactInfo } = await request.json()

    if (!quantityRequested || !reason) {
      return NextResponse.json({ error: "Quantity and reason are required" }, { status: 400 })
    }

    const resourceDoc = await adminDb.collection("resources").doc(params.id).get()

    if (!resourceDoc.exists) {
      return NextResponse.json({ error: "Resource not found" }, { status: 404 })
    }

    const resourceData = resourceDoc.data()

    if (resourceData?.quantity.available < quantityRequested) {
      return NextResponse.json({ error: "Insufficient quantity available" }, { status: 400 })
    }

    const resourceRequest = {
      id: Date.now().toString(),
      requestedBy: decodedToken.uid,
      quantityRequested,
      reason,
      urgency: urgency || "medium",
      contactInfo: contactInfo || "",
      timestamp: new Date().toISOString(),
      status: "pending",
    }

    // Add request to resource document
    await adminDb
      .collection("resources")
      .doc(params.id)
      .update({
        requests: adminDb.FieldValue.arrayUnion(resourceRequest),
        updatedAt: new Date().toISOString(),
      })

    return NextResponse.json({
      success: true,
      message: "Resource request submitted successfully",
    })
  } catch (error: any) {
    console.error("Resource request error:", error)
    return NextResponse.json({ error: "Failed to request resource" }, { status: 500 })
  }
}
