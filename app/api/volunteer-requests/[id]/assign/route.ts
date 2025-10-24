import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const decodedToken = await verifyAuthToken(request)

    // Check if user is a volunteer
    const userDoc = await adminDb.collection("users").doc(decodedToken.uid).get()
    const userData = userDoc.data()

    if (!userData || userData.role !== "volunteer") {
      return NextResponse.json({ error: "Only volunteers can assign themselves to requests" }, { status: 403 })
    }

    const requestDoc = await adminDb.collection("volunteer_requests").doc(params.id).get()

    if (!requestDoc.exists) {
      return NextResponse.json({ error: "Request not found" }, { status: 404 })
    }

    const requestData = requestDoc.data()

    if (requestData?.status !== "open") {
      return NextResponse.json({ error: "Request is no longer open" }, { status: 400 })
    }

    // Check if volunteer is already assigned
    if (requestData?.volunteersAssigned?.includes(decodedToken.uid)) {
      return NextResponse.json({ error: "Already assigned to this request" }, { status: 400 })
    }

    // Assign volunteer to request
    await adminDb
      .collection("volunteer_requests")
      .doc(params.id)
      .update({
        volunteersAssigned: adminDb.FieldValue.arrayUnion(decodedToken.uid),
        status: requestData.volunteersAssigned.length + 1 >= requestData.volunteersNeeded ? "assigned" : "open",
        updatedAt: new Date().toISOString(),
      })

    return NextResponse.json({
      success: true,
      message: "Successfully assigned to volunteer request",
    })
  } catch (error: any) {
    console.error("Volunteer assignment error:", error)
    return NextResponse.json({ error: "Failed to assign volunteer" }, { status: 500 })
  }
}
