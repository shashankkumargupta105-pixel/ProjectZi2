'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  LayoutDashboard, 
  Camera, 
  AlertTriangle, 
  FileText, 
  Settings, 
  Users,
  Menu,
  X,
  Shield,
  Activity,
  TrendingUp,
  Bell
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Monitoring', href: '/monitoring', icon: Camera },
  { name: 'Violations', href: '/violations', icon: AlertTriangle },
  { name: 'Alerts', href: '/alerts', icon: Bell },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'Workers', href: '/workers', icon: Users },
  { name: 'Settings', href: '/settings', icon: Settings },
]

const sidebarItems = [
  { name: 'Overview', href: '/', icon: LayoutDashboard },
  { name: 'Real-time Monitoring', href: '/monitoring', icon: Activity },
  { name: 'Violations', href: '/violations', icon: AlertTriangle },
  { name: 'Alerts', href: '/alerts', icon: Bell },
  { name: 'Analytics', href: '/reports', icon: TrendingUp },
  { name: 'Workers', href: '/workers', icon: Users },
  { name: 'Settings', href: '/settings', icon: Settings },
]

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-sv-navy text-white">
      {/* Mobile sidebar */}
      <div className={cn(
        "fixed inset-0 z-50 lg:hidden",
        sidebarOpen ? "block" : "hidden"
      )}>
        <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-80 sv-bg-card border-r border-sv-border-custom">
          <div className="flex items-center justify-between p-6 border-b border-sv-border-custom">
            <div className="flex items-center space-x-2">
              <Shield className="w-8 h-8 sv-text-electric-blue" />
              <span className="text-xl font-bold">SafeVision AI</span>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          <nav className="p-6 space-y-2">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200",
                    isActive 
                      ? "bg-sv-electric-blue/20 text-sv-electric-blue border border-sv-electric-blue/30" 
                      : "text-gray-400 hover:text-white hover:bg-sv-dark-bg"
                  )}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-80 lg:block sv-bg-card border-r border-sv-border-custom">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-center p-6 border-b border-sv-border-custom">
            <div className="flex items-center space-x-2">
              <Shield className="w-8 h-8 sv-text-electric-blue" />
              <span className="text-xl font-bold">SafeVision AI</span>
            </div>
          </div>
          
          <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200",
                    isActive 
                      ? "bg-sv-electric-blue/20 text-sv-electric-blue border border-sv-electric-blue/30" 
                      : "text-gray-400 hover:text-white hover:bg-sv-dark-bg"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          <div className="p-6 border-t border-sv-border-custom">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-sv-electric-blue/20 flex items-center justify-center">
                <Shield className="w-5 h-5 sv-text-electric-blue" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">Admin User</div>
                <div className="text-xs text-gray-400">Safety Officer</div>
              </div>
              <Badge variant="secondary" className="text-xs">Active</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-80">
        {/* Top header */}
        <header className="sticky top-0 z-40 sv-bg-navy border-b border-sv-border-custom">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-semibold">SafeVision AI</h1>
                <p className="text-sm text-gray-400">Industrial Safety Monitoring</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs bg-sv-alert-red">
                  3
                </Badge>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-sv-electric-blue/20 flex items-center justify-center">
                  <Shield className="w-4 h-4 sv-text-electric-blue" />
                </div>
                <span className="text-sm font-medium hidden sm:block">Admin</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="sv-bg-navy min-h-screen">
          {children}
        </main>
      </div>
    </div>
  )
}