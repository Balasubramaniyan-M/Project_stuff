// app/api/chatbot/route.ts

import { type NextRequest, NextResponse } from "next/server"
// import { verifyAuthToken } from "@/lib/auth-utils"

// Helper functions are below the main POST handler

export async function POST(request: NextRequest) {
  try {
    // await verifyAuthToken(request)

    const { message, language, context } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const aiResponse = await getHuggingFaceResponse(message, context)

    let translatedResponse = aiResponse
    if (language && language !== "en") {
      translatedResponse = await translateText(aiResponse, "en", language)
    }

    return NextResponse.json({
      success: true,
      response: translatedResponse,
      originalResponse: aiResponse,
    })
  } catch (error: any) {
    console.error("Chatbot error:", error)
    return NextResponse.json({ error: "Failed to get chatbot response" }, { status: 500 })
  }
}

// --- HELPER FUNCTIONS ---

async function getHuggingFaceResponse(message: string, context: any) {
  // Using a modern, instruction-tuned model for better results with your prompt
  const API_URL = "https://api-inference.huggingface.co/models/HuggingFaceH4/zephyr-7b-beta";

  try {
    const systemPrompt = `You are DisasterSense, an emergency disaster response assistant. Provide helpful, accurate, and concise guidance for disaster situations. Prioritize safety and immediate action steps. Be empathetic but direct. If unsure, recommend contacting local emergency services. Current location context: ${context?.location ? context.location : "Not specified"}.`

    // Extract conversation history from the context sent by the frontend
    const past_user_inputs = context?.history?.map((h: any) => h.user) || [];
    const generated_responses = context?.history?.map((h: any) => h.assistant) || [];

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        // CORRECTED: Ensure your .env.local file uses HUGGING_FACE_API_KEY
        Authorization: `Bearer ${process.env.HUGGING_FACE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: {
          past_user_inputs: past_user_inputs,
          generated_responses: generated_responses,
          // For instruction-tuned models, we wrap the prompt and message
          text: `<|system|>\n${systemPrompt}</s>\n<|user|>\n${message}</s>\n<|assistant|>\n`,
        },
        parameters: {
          max_new_tokens: 250, // Use max_new_tokens for text generation models
          temperature: 0.7,
          return_full_text: false, // Important for instruction models
        },
      }),
    })

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Hugging Face API error: ${response.status} ${errorBody}`);
    }

    const data = await response.json();
    
    // The response format for this model is slightly different
    const generatedText = data[0]?.generated_text || '';

    if (!generatedText) {
      return getEmergencyResponse(message);
    }

    return generatedText.trim();

  } catch (error) {
    console.error("Hugging Face API error:", error);
    return getEmergencyResponse(message); // Fallback on any error
  }
}

function getEmergencyResponse(message: string): string {
  const lowerMessage = message.toLowerCase()

  if (lowerMessage.includes("earthquake")) {
    return "During an earthquake: DROP to hands and knees, take COVER under a desk/table, and HOLD ON. Stay away from windows and heavy objects. If outdoors, move away from buildings. After shaking stops, check for injuries and hazards. Have an emergency kit ready with water, food, and first aid supplies."
  }
  if (lowerMessage.includes("flood")) {
    return "During flooding: Move to higher ground immediately. Never drive through flooded roads - 6 inches can knock you down, 12 inches can carry away a car. Stay away from electrical equipment if wet. Listen to emergency broadcasts. If trapped, signal for help from the highest point possible."
  }
  if (lowerMessage.includes("fire") || lowerMessage.includes("wildfire")) {
    return "During a fire: Evacuate immediately if ordered. Stay low to avoid smoke. Feel doors before opening - if hot, find another exit. If clothes catch fire: Stop, Drop, and Roll. For wildfires: Close all windows, turn on lights, and remove flammable items from around your home."
  }
  if (lowerMessage.includes("cyclone") || lowerMessage.includes("hurricane") || lowerMessage.includes("storm")) {
    return "During severe storms: Stay indoors away from windows. Go to the lowest floor and interior room. Avoid electrical equipment and plumbing. Have emergency supplies ready. If in a mobile home, evacuate to a sturdy building. Listen to weather updates continuously."
  }
  return "In any emergency: Stay calm and assess the situation. Call local emergency services if in immediate danger. Follow official evacuation orders. Keep emergency supplies ready: water, food, flashlight, radio, first aid kit. Stay informed through official channels."
}

async function translateText(text: string, fromLang: string, toLang: string): Promise<string> {
  // Your implementation using libretranslate.de is great and can remain unchanged.
  try {
    const response = await fetch("https://libretranslate.de/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.