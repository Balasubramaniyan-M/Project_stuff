import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function GET(request: NextRequest) {
  try {
    await verifyAuthToken(request)

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status") || "missing"
    const location = searchParams.get("location")

    let query = adminDb.collection("missing_persons").orderBy("timestamp", "desc")

    if (status) {
      query = query.where("status", "==", status)
    }

    const snapshot = await query.limit(100).get()
    const missingPersons = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    return NextResponse.json({
      success: true,
      missingPersons,
    })
  } catch (error: any) {
    console.error("Missing persons fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch missing persons" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const decodedToken = await verifyAuthToken(request)

    const formData = await request.formData()
    const name = formData.get("name") as string
    const age = formData.get("age") as string
    const description = formData.get("description") as string
    const lastSeenLocation = formData.get("lastSeenLocation") as string
    const lastSeenDate = formData.get("lastSeenDate") as string
    const contactInfo = formData.get("contactInfo") as string
    const physicalDescription = formData.get("physicalDescription") as string
    const photo = formData.get("photo") as File

    if (!name || !age || !lastSeenLocation || !contactInfo) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Upload photo if provided
    let photoUrl = ""
    if (photo && photo.size > 0) {
      photoUrl = await uploadImage(photo, "missing_persons", decodedToken.uid)
    }

    // Create missing person document
    const missingPersonRef = await adminDb.collection("missing_persons").add({
      name,
      age: Number.parseInt(age),
      description: description || "",
      physicalDescription: physicalDescription || "",
      lastSeenLocation,
      lastSeenDate,
      contactInfo,
      photo: photoUrl,
      reportedBy: decodedToken.uid,
      timestamp: new Date().toISOString(),
      status: "missing",
      sightings: [],
      updates: [],
    })

    return NextResponse.json({
      success: true,
      missingPersonId: missingPersonRef.id,
      message: "Missing person report submitted successfully",
    })
  } catch (error: any) {
    console.error("Missing person creation error:", error)
    return NextResponse.json({ error: "Failed to create missing person report" }, { status: 500 })
  }
}

async function uploadImage(file: File, folder: string, userId: string): Promise<string> {
  const { adminStorage } = await import("@/lib/firebase-admin")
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
