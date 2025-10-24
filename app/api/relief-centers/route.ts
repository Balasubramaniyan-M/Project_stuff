import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { verifyAuthToken, requireRole } from "@/lib/auth-utils"

export async function GET(request: NextRequest) {
  try {
    await verifyAuthToken(request)

    const { searchParams } = new URL(request.url)
    const lat = searchParams.get("lat")
    const lng = searchParams.get("lng")
    const radius = searchParams.get("radius") || "50"
    const type = searchParams.get("type")
    const hasCapacity = searchParams.get("hasCapacity")

    let query = adminDb.collection("relief_centers").where("isActive", "==", true)

    if (type) {
      query = query.where("type", "==", type)
    }

    const snapshot = await query.get()
    let reliefCenters = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    // Filter by location if coordinates provided
    if (lat && lng) {
      reliefCenters = reliefCenters
        .filter((center) => {
          const distance = calculateDistance(
            Number.parseFloat(lat),
            Number.parseFloat(lng),
            center.location.coordinates[1],
            center.location.coordinates[0],
          )
          return distance <= Number.parseFloat(radius)
        })
        .map((center) => ({
          ...center,
          distance: calculateDistance(
            Number.parseFloat(lat),
            Number.parseFloat(lng),
            center.location.coordinates[1],
            center.location.coordinates[0],
          ),
        }))
        .sort((a, b) => a.distance - b.distance)
    }

    // Filter by capacity if requested
    if (hasCapacity === "true") {
      reliefCenters = reliefCenters.filter((center) => center.capacity.current < center.capacity.maximum)
    }

    return NextResponse.json({
      success: true,
      reliefCenters,
    })
  } catch (error: any) {
    console.error("Relief centers fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch relief centers" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // Only NGOs and government officials can create relief centers
    await requireRole(request, ["ngo", "government"])

    const { name, type, location, capacity, contact, supplies, services, operatingHours } = await request.json()

    if (!name || !type || !location || !capacity || !contact) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const reliefCenterRef = await adminDb.collection("relief_centers").add({
      name,
      type, // 'shelter', 'medical', 'food_distribution', 'supply_center'
      location: {
        coordinates: location.coordinates,
        address: location.address,
      },
      capacity: {
        maximum: capacity.maximum,
        current: 0,
      },
      contact: {
        phone: contact.phone,
        email: contact.email,
        person: contact.person,
      },
      supplies: supplies || {},
      services: services || [],
      operatingHours: operatingHours || "24/7",
      isActive: true,
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      status: "operational",
    })

    return NextResponse.json({
      success: true,
      reliefCenterId: reliefCenterRef.id,
      message: "Relief center created successfully",
    })
  } catch (error: any) {
    console.error("Relief center creation error:", error)
    return NextResponse.json({ error: "Failed to create relief center" }, { status: 500 })
  }
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}
