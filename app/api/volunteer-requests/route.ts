import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function GET(request: NextRequest) {
  try {
    const decodedToken = await verifyAuthToken(request)

    const { searchParams } = new URL(request.url)
    const lat = searchParams.get("lat")
    const lng = searchParams.get("lng")
    const radius = searchParams.get("radius") || "25"
    const status = searchParams.get("status") || "open"
    const type = searchParams.get("type")

    let query = adminDb.collection("volunteer_requests").orderBy("timestamp", "desc")

    if (status) {
      query = query.where("status", "==", status)
    }

    if (type) {
      query = query.where("type", "==", type)
    }

    const snapshot = await query.limit(50).get()
    let requests = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    // Filter by location if coordinates provided
    if (lat && lng) {
      requests = requests
        .filter((request) => {
          const distance = calculateDistance(
            Number.parseFloat(lat),
            Number.parseFloat(lng),
            request.location.coordinates[1],
            request.location.coordinates[0],
          )
          return distance <= Number.parseFloat(radius)
        })
        .map((request) => ({
          ...request,
          distance: calculateDistance(
            Number.parseFloat(lat),
            Number.parseFloat(lng),
            request.location.coordinates[1],
            request.location.coordinates[0],
          ),
        }))
        .sort((a, b) => a.distance - b.distance)
    }

    return NextResponse.json({
      success: true,
      requests,
    })
  } catch (error: any) {
    console.error("Volunteer requests fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch volunteer requests" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const decodedToken = await verifyAuthToken(request)

    const { title, description, type, priority, location, skillsRequired, volunteersNeeded, timeCommitment } =
      await request.json()

    if (!title || !description || !type || !location) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const requestRef = await adminDb.collection("volunteer_requests").add({
      title,
      description,
      type, // 'rescue', 'medical', 'supply_distribution', 'evacuation', 'cleanup'
      priority: priority || "medium",
      location: {
        coordinates: location.coordinates,
        address: location.address,
      },
      skillsRequired: skillsRequired || [],
      volunteersNeeded: volunteersNeeded || 1,
      volunteersAssigned: [],
      timeCommitment: timeCommitment || "flexible",
      requestedBy: decodedToken.uid,
      timestamp: new Date().toISOString(),
      status: "open",
      updates: [],
    })

    return NextResponse.json({
      success: true,
      requestId: requestRef.id,
      message: "Volunteer request created successfully",
    })
  } catch (error: any) {
    console.error("Volunteer request creation error:", error)
    return NextResponse.json({ error: "Failed to create volunteer request" }, { status: 500 })
  }
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}
