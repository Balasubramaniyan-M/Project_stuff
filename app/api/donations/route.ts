import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { verifyAuthToken, requireRole } from "@/lib/auth-utils"

export async function GET(request: NextRequest) {
  try {
    // Only NGOs can view donation records
    const { userData } = await requireRole(request, ["ngo", "government"])

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const type = searchParams.get("type")

    let query = adminDb.collection("donations").orderBy("timestamp", "desc")

    if (status) {
      query = query.where("status", "==", status)
    }

    if (type) {
      query = query.where("type", "==", type)
    }

    const snapshot = await query.limit(100).get()
    const donations = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    return NextResponse.json({
      success: true,
      donations,
    })
  } catch (error: any) {
    console.error("Donations fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch donations" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const decodedToken = await verifyAuthToken(request)

    const { type, amount, currency, donorInfo, isAnonymous, message, targetCause } = await request.json()

    if (!type || (type === "monetary" && !amount)) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    let paymentResult = null

    if (type === "monetary") {
      // Process payment with Razorpay
      paymentResult = await processRazorpayPayment(amount, currency || "INR", donorInfo)

      if (!paymentResult.success) {
        return NextResponse.json({ error: "Payment processing failed" }, { status: 400 })
      }
    }

    const donationRef = await adminDb.collection("donations").add({
      type, // 'monetary', 'supplies', 'services'
      amount: type === "monetary" ? amount : null,
      currency: type === "monetary" ? currency || "INR" : null,
      donorId: decodedToken.uid,
      donorInfo: isAnonymous ? null : donorInfo,
      isAnonymous: isAnonymous || false,
      message: message || "",
      targetCause: targetCause || "general",
      paymentId: paymentResult?.paymentId || null,
      status: type === "monetary" ? "completed" : "pending",
      timestamp: new Date().toISOString(),
      verificationStatus: "pending",
    })

    return NextResponse.json({
      success: true,
      donationId: donationRef.id,
      paymentId: paymentResult?.paymentId,
      message: "Donation recorded successfully",
    })
  } catch (error: any) {
    console.error("Donation creation error:", error)
    return NextResponse.json({ error: "Failed to process donation" }, { status: 500 })
  }
}

async function processRazorpayPayment(amount: number, currency: string, donorInfo: any) {
  try {
    // Mock Razorpay integration for testing
    // In production, integrate with actual Razorpay API
    const mockPaymentId = `pay_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // Simulate payment processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return {
      success: true,
      paymentId: mockPaymentId,
      amount,
      currency,
      status: "captured",
    }
  } catch (error) {
    console.error("Payment processing error:", error)
    return {
      success: false,
      error: "Payment failed",
    }
  }
}
