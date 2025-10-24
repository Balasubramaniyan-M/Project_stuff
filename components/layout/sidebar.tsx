"use client"

import { useState } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Home,
  AlertTriangle,
  MapPin,
  Users,
  Heart,
  MessageCircle,
  Settings,
  LogOut,
  Menu,
  X,
  Shield,
  Building,
  Search,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navigationItems = {
  victim: [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/alerts", icon: AlertTriangle, label: "Emergency Alerts" },
    { href: "/report", icon: Search, label: "Report Incident" },
    { href: "/relief-centers", icon: MapPin, label: "Find Help" },
    { href: "/chat", icon: MessageCircle, label: "AI Assistant" },
  ],
  volunteer: [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/alerts", icon: AlertTriangle, label: "Emergency Alerts" },
    { href: "/volunteer", icon: Users, label: "Help Requests" },
    { href: "/relief-centers", icon: MapPin, label: "Relief Centers" },
    { href: "/chat", icon: MessageCircle, label: "AI Assistant" },
  ],
  ngo: [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/alerts", icon: AlertTriangle, label: "Emergency Alerts" },
    { href: "/resources", icon: Heart, label: "Resource Management" },
    { href: "/volunteer", icon: Users, label: "Volunteer Coordination" },
    { href: "/relief-centers", icon: MapPin, label: "Relief Centers" },
    { href: "/admin", icon: Building, label: "Admin Panel" },
  ],
  government: [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/alerts", icon: AlertTriangle, label: "Emergency Alerts" },
    { href: "/admin", icon: Shield, label: "Admin Panel" },
    { href: "/resources", icon: Heart, label: "Resource Tracking" },
    { href: "/volunteer", icon: Users, label: "Volunteer Network" },
    { href: "/relief-centers", icon: MapPin, label: "Relief Centers" },
  ],
}

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuth()
  const pathname = usePathname()

  if (!user) return null

  const navItems = navigationItems[user.role] || navigationItems.victim

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "victim":
        return "bg-blue-100 text-blue-800"
      case "volunteer":
        return "bg-green-100 text-green-800"
      case "ngo":
        return "bg-purple-100 text-purple-800"
      case "government":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-bold text-lg">DisasterSense</h2>
            <p className="text-xs text-muted-foreground">Emergency Portal</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
              onClick={() => setIsOpen(false)}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start gap-3 p-3">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium">{user.name}</p>
                <Badge className={cn("text-xs", getRoleBadgeColor(user.role))}>
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </Badge>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem asChild>
              <Link href="/profile" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Profile Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="text-destructive">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>

      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-full w-64 bg-card border-r border-border transition-transform lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <SidebarContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 h-full bg-card border-r border-border">
        <SidebarContent />
      </aside>
    </>
  )
}
