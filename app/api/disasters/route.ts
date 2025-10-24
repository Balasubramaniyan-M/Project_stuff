import { type NextRequest, NextResponse } from "next/server"
import { adminDb } from "@/lib/firebase-admin"
import { verifyAuthToken } from "@/lib/auth-utils"

// Fetch disaster alerts from external APIs and store in Firestore
export async function GET(request: NextRequest) {
  try {
    await verifyAuthToken(request)

    const { searchParams } = new URL(request.url)
    const lat = searchParams.get("lat")
    const lng = searchParams.get("lng")
    const radius = searchParams.get("radius") || "100"
    const severity = searchParams.get("severity")

    // Fetch from Firestore first
    let query = adminDb.collection("disasters").orderBy("timestamp", "desc")

    if (severity) {
      query = query.where("severity", "==", severity)
    }

    const snapshot = await query.limit(50).get()
    const disasters = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    // If no recent data, fetch from external APIs
    if (disasters.length === 0 || shouldRefreshData(disasters[0]?.timestamp)) {
      await fetchAndStoreExternalDisasters()

      // Fetch updated data
      const updatedSnapshot = await query.limit(50).get()
      const updatedDisasters = updatedSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))

      return NextResponse.json({
        success: true,
        disasters: updatedDisasters,
        source: "external_api",
      })
    }

    return NextResponse.json({
      success: true,
      disasters,
      source: "cache",
    })
  } catch (error: any) {
    console.error("Disasters fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch disasters" }, { status: 500 })
  }
}

async function fetchAndStoreExternalDisasters() {
  try {
    // Fetch from NASA EONET API
    const eonetResponse = await fetch("https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=20")
    const eonetData = await eonetResponse.json()

    // Fetch from OpenWeatherMap API
    const weatherResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/onecall?lat=0&lon=0&appid=${process.env.OPENWEATHER_API_KEY}&exclude=minutely,hourly,daily`,
    )
    const weatherData = await weatherResponse.json()

    const batch = adminDb.batch()

    // Process NASA EONET events
    for (const event of eonetData.events || []) {
      const disasterRef = adminDb.collection("disasters").doc()

      const geometry = event.geometry?.[0]
      const coordinates = geometry?.coordinates || [0, 0]

      batch.set(disasterRef, {
        id: event.id,
        title: event.title,
        description: event.description || "",
        type: event.categories?.[0]?.title || "Unknown",
        severity: mapSeverity(event.categories?.[0]?.title),
        location: {
          coordinates: coordinates,
          address: event.sources?.[0]?.url || "",
        },
        timestamp: event.geometry?.[0]?.date || new Date().toISOString(),
        source: "NASA_EONET",
        isActive: true,
        affectedRadius: 50, // km
        metadata: {
          categories: event.categories,
          sources: event.sources,
        },
      })
    }

    // Add weather alerts if severe
    if (weatherData.alerts) {
      for (const alert of weatherData.alerts) {
        const alertRef = adminDb.collection("disasters").doc()

        batch.set(alertRef, {
          title: alert.event,
          description: alert.description,
          type: "Weather Alert",
          severity: "high",
          location: {
            coordinates: [weatherData.lon, weatherData.lat],
            address: alert.sender_name,
          },
          timestamp: new Date(alert.start * 1000).toISOString(),
          source: "OpenWeatherMap",
          isActive: true,
          affectedRadius: 25,
          metadata: {
            start: alert.start,
            end: alert.end,
            tags: alert.tags,
          },
        })
      }
    }

    await batch.commit()
    console.log("External disaster data fetched and stored")
  } catch (error) {
    console.error("Error fetching external disaster data:", error)
  }
}

function mapSeverity(category: string): string {
  const severityMap: { [key: string]: string } = {
    Earthquakes: "critical",
    "Severe Storms": "high",
    Floods: "high",
    Volcanoes: "critical",
    Wildfires: "high",
    Drought: "medium",
    "Dust and Haze": "low",
    Snow: "medium",
    "Water Color": "low",
  }

  return severityMap[category] || "medium"
}

function shouldRefreshData(lastTimestamp: string): boolean {
  if (!lastTimestamp) return true

  const lastUpdate = new Date(lastTimestamp)
  const now = new Date()
  const hoursDiff = (now.getTime() - lastUpdate.getTime()) / (1000 * 60 * 60)

  return hoursDiff > 1 // Refresh every hour
}
