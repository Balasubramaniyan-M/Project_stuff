import { type NextRequest, NextResponse } from "next/server"
import { adminDb, adminStorage } from "@/lib/firebase-admin"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function GET(request: NextRequest) {
  try {
    await verifyAuthToken(request)

    const { searchParams } = new URL(request.url)
    const lat = searchParams.get("lat")
    const lng = searchParams.get("lng")
    const radius = searchParams.get("radius")
    const type = searchParams.get("type")
    const status = searchParams.get("status") || "active"

    let query = adminDb.collection("incidents").orderBy("timestamp", "desc")

    if (type) {
      query = query.where("type", "==", type)
    }

    if (status) {
      query = query.where("status", "==", status)
    }

    const snapshot = await query.limit(50).get()
    const incidents = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    // Filter by location if coordinates provided
    let filteredIncidents = incidents
    if (lat && lng && radius) {
      filteredIncidents = incidents.filter((incident) => {
        const distance = calculateDistance(
          Number.parseFloat(lat),
          Number.parseFloat(lng),
          incident.location.coordinates[1],
          incident.location.coordinates[0],
        )
        return distance <= Number.parseFloat(radius)
      })
    }

    return NextResponse.json({
      success: true,
      incidents: filteredIncidents,
    })
  } catch (error: any) {
    console.error("Incidents fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch incidents" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const decodedToken = await verifyAuthToken(request)

    const formData = await request.formData()
    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const type = formData.get("type") as string
    const priority = formData.get("priority") as string
    const latitude = Number.parseFloat(formData.get("latitude") as string)
    const longitude = Number.parseFloat(formData.get("longitude") as string)
    const address = formData.get("address") as string
    const images = formData.getAll("images") as File[]

    if (!title || !description || !type || isNaN(latitude) || isNaN(longitude)) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Upload images to Firebase Storage
    const imageUrls: string[] = []
    for (const image of images) {
      if (image.size > 0) {
        const imageUrl = await uploadImage(image, "incidents", decodedToken.uid)
        imageUrls.push(imageUrl)
      }
    }

    // Create incident document
    const incidentRef = await adminDb.collection("incidents").add({
      title,
      description,
      type,
      priority: priority || "medium",
      location: {
        coordinates: [longitude, latitude],
        address: address || "",
      },
      images: imageUrls,
      reportedBy: decodedToken.uid,
      timestamp: new Date().toISOString(),
      status: "active",
      verificationStatus: "pending",
      helpersAssigned: [],
      updates: [],
    })

    return NextResponse.json({
      success: true,
      incidentId: incidentRef.id,
      message: "Incident reported successfully",
    })
  } catch (error: any) {
    console.error("Incident creation error:", error)
    return NextResponse.json({ error: "Failed to create incident" }, { status: 500 })
  }
}

async function uploadImage(file: File, folder: string, userId: string): Promise<string> {
  const bucket = adminStorage.bucket()
  const fileName = `${folder}/${userId}/${Date.now()}_${file.name}`
  const fileBuffer = Buffer.from(await file.arrayBuffer())

  const fileRef = bucket.file(fileName)
  await fileRef.save(fileBuffer, {
    metadata: {
      contentType: file.type,
    },
  })

  await fileRef.makePublic()
  return `https://storage.googleapis.com/${bucket.name}/${fileName}`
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
