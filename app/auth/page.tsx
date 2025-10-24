"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "@/components/auth/login-form"
import { RegisterForm } from "@/components/auth/register-form"
import { useAuth } from "@/components/auth/auth-provider"
import { Shield, Heart, Users, Building } from "lucide-react"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user && !loading) {
      router.push("/dashboard")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <div className="space-y-8 text-center lg:text-left">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-6xl font-bold text-primary">DisasterSense</h1>
            <p className="text-xl text-muted-foreground max-w-lg">
              Real-time disaster alerts, emergency coordination, and community support when it matters most.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
            <div className="flex flex-col items-center p-4 bg-card rounded-lg">
              <Shield className="h-8 w-8 text-primary mb-2" />
              <span className="text-sm font-medium">Real-time Alerts</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-card rounded-lg">
              <Heart className="h-8 w-8 text-secondary mb-2" />
              <span className="text-sm font-medium">Emergency Help</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-card rounded-lg">
              <Users className="h-8 w-8 text-primary mb-2" />
              <span className="text-sm font-medium">Volunteer Network</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-card rounded-lg">
              <Building className="h-8 w-8 text-secondary mb-2" />
              <span className="text-sm font-medium">Relief Centers</span>
            </div>
          </div>
        </div>

        {/* Right side - Auth Forms */}
        <div className="flex justify-center">
          {isLogin ? (
            <LoginForm onToggleMode={() => setIsLogin(false)} />
          ) : (
            <RegisterForm onToggleMode={() => setIsLogin(true)} />
          )}
        </div>
      </div>
    </div>
  )
}
