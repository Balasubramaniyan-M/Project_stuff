import { adminAuth } from "./firebase-admin"
import type { NextRequest } from "next/server"

export async function verifyAuthToken(request: NextRequest) {
  try {
    const authHeader = request.headers.get("Authorization")
    if (!authHeader?.startsWith("Bearer ")) {
      throw new Error("No valid authorization header")
    }

    const token = authHeader.split("Bearer ")[1]
    const decodedToken = await adminAuth.verifyIdToken(token)

    return decodedToken
  } catch (error) {
    throw new Error("Authentication failed")
  }
}

export async function requireRole(request: NextRequest, allowedRoles: string[]) {
  const decodedToken = await verifyAuthToken(request)

  // Get user role from Firestore
  const { adminDb } = await import("./firebase-admin")
  const userDoc = await adminDb.collection("users").doc(decodedToken.uid).get()

  if (!userDoc.exists) {
    throw new Error("User not found")
  }

  const userData = userDoc.data()
  if (!allowedRoles.includes(userData?.role)) {
    throw new Error("Insufficient permissions")
  }

  return { decodedToken, userData }
}
