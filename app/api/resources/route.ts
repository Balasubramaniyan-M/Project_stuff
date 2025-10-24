import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { verifyAuthToken, requireRole } from "@/lib/auth-utils"

export async function GET(request: NextRequest) {
  try {
    await verifyAuthToken(request)

    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const location = searchParams.get("location")
    const availability = searchParams.get("availability")

    let query = adminDb.collection("resources").orderBy("updatedAt", "desc")

    if (category) {
      query = query.where("category", "==", category)
    }

    if (availability) {
      query = query.where("availability", "==", availability)
    }

    const snapshot = await query.get()
    const resources = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    return NextResponse.json({
      success: true,
      resources,
    })
  } catch (error: any) {
    console.error("Resources fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch resources" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // Only NGOs and government can add resources
    await requireRole(request, ["ngo", "government"])

    const { name, category, quantity, unit, location, availability, description, contactInfo, expiryDate } =
      await request.json()

    if (!name || !category || !quantity || !location) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const resourceRef = await adminDb.collection("resources").add({
      name,
      category, // 'food', 'water', 'medical', 'clothing', 'shelter', 'equipment'
      quantity: {
        available: quantity,
        total: quantity,
        unit: unit || "units",
      },
      location: {
        coordinates: location.coordinates,
        address: location.address,
      },
      availability: availability || "available",
      description: description || "",
      contactInfo,
      expiryDate: expiryDate || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: "active",
      requests: [],
    })

    return NextResponse.json({
      success: true,
      resourceId: resourceRef.id,
      message: "Resource added successfully",
    })
  } catch (error: any) {
    console.error("Resource creation error:", error)
    return NextResponse.json({ error: "Failed to add resource" }, { status: 500 })
  }
}
