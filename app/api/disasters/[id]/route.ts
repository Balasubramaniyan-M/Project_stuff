import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await verifyAuthToken(request)

    const disasterDoc = await adminDb.collection("disasters").doc(params.id).get()

    if (!disasterDoc.exists) {
      return NextResponse.json({ error: "Disaster not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      disaster: {
        id: disasterDoc.id,
        ...disasterDoc.data(),
      },
    })
  } catch (error: any) {
    console.error("Disaster fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch disaster" }, { status: 500 })
  }
}
