import { type NextRequest, NextResponse } from "next/server"
import { adminAuth, adminDb } from "@/lib/firebase-admin"
import type { UserRecord } from "firebase-admin/auth"

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, role, phone, location } = await request.json()

    // Validate required fields
    if (!email || !password || !name || !role) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate role
    const validRoles = ["victim", "volunteer", "ngo", "government"]
    if (!validRoles.includes(role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 })
    }

    // Create user in Firebase Auth
    const userRecord: UserRecord = await adminAuth.createUser({
      email,
      password,
      displayName: name,
      phoneNumber: phone || undefined,
    })

    // Create user profile in Firestore
    await adminDb
      .collection("users")
      .doc(userRecord.uid)
      .set({
        uid: userRecord.uid,
        email,
        name,
        role,
        phone: phone || null,
        location: location || null,
        createdAt: new Date().toISOString(),
        isActive: true,
        profileComplete: false,
        notifications: {
          email: true,
          push: true,
          sms: false,
        },
      })

    return NextResponse.json({
      success: true,
      user: {
        uid: userRecord.uid,
        email: userRecord.email,
        name,
        role,
      },
    })
  } catch (error: any) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: error.message || "Registration failed" }, { status: 500 })
  }
}
