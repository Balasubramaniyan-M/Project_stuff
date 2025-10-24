import { type NextRequest, NextResponse } from "next/server"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function GET(request: NextRequest) {
  try {
    await verifyAuthToken(request)

    const { searchParams } = new URL(request.url)
    const lat = searchParams.get("lat")
    const lng = searchParams.get("lng")

    if (!lat || !lng) {
      return NextResponse.json({ error: "Latitude and longitude are required" }, { status: 400 })
    }

    const weatherResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`,
    )

    if (!weatherResponse.ok) {
      throw new Error("Weather API error")
    }

    const weatherData = await weatherResponse.json()

    // Get weather alerts
    const alertsResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lng}&appid=${process.env.OPENWEATHER_API_KEY}&exclude=minutely,hourly,daily`,
    )

    let alerts = []
    if (alertsResponse.ok) {
      const alertsData = await alertsResponse.json()
      alerts = alertsData.alerts || []
    }

    return NextResponse.json({
      success: true,
      weather: {
        temperature: weatherData.main.temp,
        description: weatherData.weather[0].description,
        humidity: weatherData.main.humidity,
        windSpeed: weatherData.wind.speed,
        pressure: weatherData.main.pressure,
        visibility: weatherData.visibility,
      },
      alerts: alerts.map((alert: any) => ({
        event: alert.event,
        description: alert.description,
        start: new Date(alert.start * 1000).toISOString(),
        end: new Date(alert.end * 1000).toISOString(),
        severity: alert.tags?.includes("Severe") ? "high" : "medium",
      })),
    })
  } catch (error: any) {
    console.error("Weather fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch weather data" }, { status: 500 })
  }
}
