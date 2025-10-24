// app/components/chatbot/DisasterSenseChatbot.tsx

"use client"

import { useState, useRef, useEffect, FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Bot, Send, User } from "lucide-react"

// --- TYPES AND PRE-DEFINED DATA ---

interface Message {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: Date
  type?: "emergency" | "info" | "warning"
}

const emergencyResponses = {
  flood: {
    response:
      "🚨 FLOOD EMERGENCY GUIDANCE:\n\n1. Move to higher ground immediately\n2. Avoid walking/driving through flood water\n3. Stay away from electrical equipment\n4. Call emergency services: 108 (India)\n5. Find nearest relief center using our Relief Center Locator",
    type: "emergency" as const,
  },
  earthquake: {
    response:
      "🚨 EARTHQUAKE SAFETY:\n\n1. DROP, COVER, and HOLD ON\n2. Stay away from windows and heavy objects\n3. If outdoors, move away from buildings\n4. After shaking stops, evacuate if building is damaged\n5. Check for injuries and provide first aid",
    type: "emergency" as const,
  },
  fire: {
    response:
      "🚨 FIRE EMERGENCY:\n\n1. Call Fire Department: 101 (India)\n2. Evacuate immediately via nearest exit\n3. Stay low to avoid smoke\n4. Don't use elevators\n5. Meet at designated assembly point",
    type: "emergency" as const,
  },
  cyclone: {
    response:
      "🌪️ CYCLONE SAFETY:\n\n1. Stay indoors and away from windows\n2. Move to the strongest part of building\n3. Keep emergency supplies ready\n4. Monitor weather updates from official sources like the IMD\n5. Avoid going outside until all-clear is given",
    type: "emergency" as const,
  },
}

const quickActions = [
  { label: "Flood Help", key: "flood" },
  { label: "Earthquake", key: "earthquake" },
  { label: "Fire Emergency", key: "fire" },
  { label: "Cyclone Safety", key: "cyclone" },
]


export default function DisasterSenseChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hello! I am the DisasterSense assistant. For immediate help, use the quick action buttons or ask me about a specific emergency like 'flood' or 'fire'. For other queries, I will connect to our AI.",
      sender: "bot",
      timestamp: new Date(),
      type: "info",
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  // --- HELPER FUNCTIONS ---

  const scrollToBottom = () => {
    // Your scrollToBottom function is perfect, no changes needed.
    const scrollViewport = document.querySelector('[data-radix-scroll-area-viewport]');
    if (scrollViewport) {
      scrollViewport.scrollTop = scrollViewport.scrollHeight;
    }
  }

  useEffect(() => {
    setTimeout(scrollToBottom, 100);
  }, [messages]);

  // This function now ONLY checks for local, pre-defined answers
  const getLocalEmergencyResponse = (userMessage: string): Message | null => {
    const lowerMessage = userMessage.toLowerCase()
    for (const [key, response] of Object.entries(emergencyResponses)) {
      if (lowerMessage.includes(key)) {
        return {
          id: Date.now().toString(),
          content: response.response,
          sender: "bot",
          timestamp: new Date(),
          type: response.type,
        }
      }
    }
    return null // Return null if no local match is found
  }

  // --- CORE LOGIC ---

  const handleSendMessage = async (messageContent?: string) => {
    const contentToSend = messageContent || inputValue.trim();
    if (!contentToSend) return;

    // 1. Add user message to the UI immediately
    const userMessage: Message = {
      id: Date.now().toString(),
      content: contentToSend,
      sender: "user",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // 2. Check for a local, pre-defined response FIRST
    const localResponse = getLocalEmergencyResponse(contentToSend);

    if (localResponse) {
      // FAST PATH: Found a local emergency response
      setTimeout(() => {
        setMessages((prev) => [...prev, localResponse]);
        setIsTyping(false);
      }, 1000); // Simulate typing
    } else {
      // SMART PATH: No local response, call the AI backend
      try {
        // Create conversation history for the AI
        const history = messages
          .filter(m => m.sender === 'user' || m.sender === 'bot')
          .slice(-6) // Send the last 6 messages for context
          .map(m => ({ user: m.sender === 'user' ? m.content : '', assistant: m.sender === 'bot' ? m.content : '' }))
          .filter(h => h.user || h.assistant);

        const response = await fetch('/api/chatbot', { // NOTE: Renamed from /api/chat
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: contentToSend,
            language: 'en', // Or detect language if needed
            context: { history }, // Pass conversation history
          }),
        });

        if (!response.ok) {
          throw new Error('AI response error');
        }
        
        const data = await response.json();
        const aiMessage: Message = {
          id: Date.now().toString(),
          content: data.response,
          sender: "bot",
          timestamp: new Date(),
          type: "info",
        };
        setMessages((prev) => [...prev, aiMessage]);

      } catch (error) {
        console.error(error);
        const errorMessage: Message = {
          id: Date.now().toString(),
          content: "Sorry, I'm having trouble connecting to the AI. Please try a specific emergency keyword or check your connection.",
          sender: "bot",
          timestamp: new Date(),
          type: "warning",
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsTyping(false);
      }
    }
  }

  const handleQuickAction = (key: string) => {
    handleSendMessage(key);
  }

  // --- JSX / RENDER ---
  // Your JSX is perfectly fine, you can keep it as is.
  // I have only made a minor change to the input onKeyPress handler.

  return (
    <Card className="w-full max-w-2xl mx-auto h-[70vh] flex flex-col shadow-2xl">
      <CardHeader className="pb-3 border-b">
        <CardTitle className="flex items-center gap-3">
          <Bot className="h-6 w-6 text-primary" />
          <span className="text-lg">Emergency Assistant</span>
          <Badge variant="outline" className="ml-auto border-green-500 text-green-600">
            Online
          </Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 text-sm ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.sender === "bot" && (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : message.type === "emergency"
                        ? "bg-red-100 text-red-900"
                        : "bg-muted text-foreground"
                  }`}
                >
                  <div className="whitespace-pre-wrap">{message.content}</div>
                  <div className="text-xs opacity-60 mt-1 text-right">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
                {message.sender === "user" && (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="bg-muted rounded-lg px-4 py-3 flex items-center">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
            <div ref={scrollAreaRef} />
          </div>
        </ScrollArea>

        <div className="p-4 border-t bg-background/80">
          <div className="flex gap-2 flex-wrap mb-3">
            {quickActions.map((action) => (
              <Button
                key={action.key}
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction(action.key)}
              >
                {action.label}
              </Button>
            ))}
          </div>
          <form
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2"
          >
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about an emergency or type a question..."
              className="flex-1"
              autoComplete="off"
            />
            <Button type="submit" disabled={!inputValue.trim() || isTyping}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}