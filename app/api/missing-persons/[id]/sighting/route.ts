import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const decodedToken = await verifyAuthToken(request)

    const { location, description, timestamp, contactInfo } = await request.json()

    if (!location || !description) {
      return NextResponse.json({ error: "Location and description are required" }, { status: 400 })
    }

    const sighting = {
      id: Date.now().toString(),
      location,
      description,
      timestamp: timestamp || new Date().toISOString(),
      reportedBy: decodedToken.uid,
      contactInfo: contactInfo || "",
      verified: false,
    }

    // Add sighting to missing person document
    await adminDb
      .collection("missing_persons")
      .doc(params.id)
      .update({
        sightings: adminDb.FieldValue.arrayUnion(sighting),
        updatedAt: new Date().toISOString(),
      })

    return NextResponse.json({
      success: true,
      message: "Sighting reported successfully",
    })
  } catch (error: any) {
    console.error("Sighting creation error:", error)
    return NextResponse.json({ error: "Failed to report sighting" }, { status: 500 })
  }
}
