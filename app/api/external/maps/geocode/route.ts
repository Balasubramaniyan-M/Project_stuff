import { type NextRequest, NextResponse } from "next/server"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function GET(request: NextRequest) {
  try {
    await verifyAuthToken(request)

    const { searchParams } = new URL(request.url)
    const address = searchParams.get("address")
    const lat = searchParams.get("lat")
    const lng = searchParams.get("lng")

    if (!address && (!lat || !lng)) {
      return NextResponse.json({ error: "Either address or coordinates are required" }, { status: 400 })
    }

    let url = "https://api.mapbox.com/geocoding/v5/mapbox.places/"

    if (address) {
      // Forward geocoding (address to coordinates)
      url += `${encodeURIComponent(address)}.json?access_token=${process.env.MAPBOX_ACCESS_TOKEN}`
    } else {
      // Reverse geocoding (coordinates to address)
      url += `${lng},${lat}.json?access_token=${process.env.MAPBOX_ACCESS_TOKEN}`
    }

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error("Mapbox API error")
    }

    const data = await response.json()

    if (data.features.length === 0) {
      return NextResponse.json({ error: "No results found" }, { status: 404 })
    }

    const feature = data.features[0]

    return NextResponse.json({
      success: true,
      result: {
        address: feature.place_name,
        coordinates: feature.center, // [lng, lat]
        bbox: feature.bbox,
        context: feature.context,
      },
    })
  } catch (error: any) {
    console.error("Geocoding error:", error)
    return NextResponse.json({ error: "Failed to geocode location" }, { status: 500 })
  }
}
