'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useMockWebSocket } from '@/hooks/use-mock-websocket'
import { 
  Shield, 
  Users, 
  Camera, 
  Zap, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp,
  Clock,
  MapPin,
  Activity,
  FileText,
  Settings
} from 'lucide-react'

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(false)
  const { isConnected, lastUpdate, realtimeEvents, requestUpdate } = useMockWebSocket()

  // Update stats with real-time data
  const complianceStats = [
    {
      title: 'Overall Compliance',
      value: lastUpdate?.complianceScore ? `${lastUpdate.complianceScore}%` : '94%',
      change: '+2.5%',
      trend: 'up',
      progress: lastUpdate?.complianceScore || 94,
      icon: CheckCircle
    },
    {
      title: 'Active Workers',
      value: '156',
      change: '+12',
      trend: 'up',
      progress: 78,
      icon: Users
    },
    {
      title: 'Cameras Online',
      value: '24/28',
      change: '4 offline',
      trend: 'down',
      progress: 86,
      icon: Camera
    },
    {
      title: 'Violations Today',
      value: lastUpdate?.violationCount ? `${lastUpdate.violationCount}` : '8',
      change: '-3',
      trend: 'down',
      progress: 25,
      icon: AlertTriangle
    }
  ]

  const recentViolations = [
    {
      id: '1',
      worker: 'John Doe',
      type: 'HELMET_MISSING',
      camera: 'Camera-01',
      time: '2 minutes ago',
      severity: 'high'
    },
    {
      id: '2',
      worker: 'Jane Smith',
      type: 'NO_SAFETY_VEST',
      camera: 'Camera-03',
      time: '5 minutes ago',
      severity: 'medium'
    },
    {
      id: '3',
      worker: 'Mike Johnson',
      type: 'UNSAFE_BEHAVIOR',
      camera: 'Camera-07',
      time: '12 minutes ago',
      severity: 'low'
    }
  ]

  const alerts = [
    {
      id: '1',
      type: 'CRITICAL',
      message: 'Multiple violations detected in Zone A',
      time: '1 minute ago',
      read: false
    },
    {
      id: '2',
      type: 'WARNING',
      message: 'Camera-05 offline for 15 minutes',
      time: '8 minutes ago',
      read: false
    },
    {
      id: '3',
      type: 'INFO',
      message: 'Daily compliance report generated',
      time: '1 hour ago',
      read: true
    }
  ]

  // Add real-time events to violations
  useEffect(() => {
    if (realtimeEvents.length > 0) {
      const latestEvent = realtimeEvents[0]
      if (latestEvent.type === 'violation' && recentViolations.length < 10) {
        const newViolation = {
          id: `V${Date.now()}`,
          worker: latestEvent.data.worker || 'Unknown Worker',
          type: latestEvent.data.type || 'UNSAFE_BEHAVIOR',
          camera: latestEvent.data.camera || 'Unknown Camera',
          time: 'Just now',
          severity: latestEvent.data.severity || 'medium'
        }
        // Add to beginning of array
        recentViolations.unshift(newViolation)
        // Keep only last 10
        recentViolations.splice(10)
      }
    }
  }, [realtimeEvents])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'sv-text-alert-red'
      case 'medium': return 'sv-text-electric-blue'
      case 'low': return 'sv-text-safe-green'
      default: return 'text-gray-400'
    }
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'CRITICAL': return 'sv-text-alert-red'
      case 'WARNING': return 'sv-text-electric-blue'
      case 'INFO': return 'sv-text-safe-green'
      default: return 'text-gray-400'
    }
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
              <p className="text-gray-400">Real-time industrial safety monitoring overview</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'sv-text-safe-green' : 'sv-text-alert-red'}`}></div>
              <span className="text-sm text-gray-400">
                {isConnected ? 'Live' : 'Disconnected'}
              </span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {complianceStats.map((stat, index) => (
            <Card key={index} className="sv-bg-card border-sv-border-custom sv-glow-electric-blue/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className="w-8 h-8 sv-text-electric-blue" />
                  <div className="flex items-center space-x-1">
                    <TrendingUp className={`w-4 h-4 ${stat.trend === 'up' ? 'sv-text-safe-green' : 'sv-text-alert-red'}`} />
                    <span className={`text-sm ${stat.trend === 'up' ? 'sv-text-safe-green' : 'sv-text-alert-red'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400 mb-3">{stat.title}</div>
                <Progress value={stat.progress} className="h-2 sv-bg-dark" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Real-time Events Feed */}
        {realtimeEvents.length > 0 && (
          <Card className="sv-bg-card border-sv-border-custom mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5 sv-text-electric-blue" />
                <span>Real-time Events</span>
                <Badge variant="secondary" className="sv-text-electric-blue">Live</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {realtimeEvents.slice(0, 5).map((event, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 sv-bg-dark rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${
                      event.type === 'violation' ? 'sv-text-alert-red' : 
                      event.type === 'alert' ? 'sv-text-electric-blue' : 'sv-text-safe-green'
                    }`}></div>
                    <div className="flex-1">
                      <div className="text-sm text-white">
                        {event.type === 'violation' && `New violation detected: ${event.data.type}`}
                        {event.type === 'alert' && `Alert: ${event.data.message}`}
                        {event.type === 'status_update' && `Status updated: ${event.data.compliance}% compliance`}
                      </div>
                      <div className="text-xs text-gray-400">{new Date(event.timestamp).toLocaleTimeString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Violations */}
          <div className="lg:col-span-2">
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 sv-text-alert-red" />
                  <span>Recent Violations</span>
                  <Badge variant="secondary" className="sv-text-alert-red">Live</Badge>
                </CardTitle>
                <CardDescription>Latest PPE violations detected by the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentViolations.map((violation) => (
                    <div key={violation.id} className="flex items-center justify-between p-4 sv-bg-dark rounded-lg border border-sv-border-custom">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-sv-alert-red/20 flex items-center justify-center">
                          <AlertTriangle className="w-5 h-5 sv-text-alert-red" />
                        </div>
                        <div>
                          <div className="font-medium text-white">{violation.worker}</div>
                          <div className="text-sm text-gray-400">{violation.type.replace(/_/g, ' ')}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-400">{violation.time}</div>
                        <div className="flex items-center space-x-2 mt-1">
                          <MapPin className="w-3 h-3 text-gray-500" />
                          <span className="text-xs text-gray-400">{violation.camera}</span>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getSeverityColor(violation.severity)}`}
                          >
                            {violation.severity}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Alerts */}
          <div>
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 sv-text-electric-blue" />
                  <span>Active Alerts</span>
                  <Badge variant="secondary" className="sv-text-alert-red">3 New</Badge>
                </CardTitle>
                <CardDescription>Real-time notifications and system alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {alerts.map((alert) => (
                    <div key={alert.id} className={`p-3 rounded-lg border ${
                      alert.read ? 'sv-bg-dark border-sv-border-custom' : 'sv-bg-alert-red/10 border-sv-alert-red/30'
                    }`}>
                      <div className="flex items-start justify-between mb-2">
                        <div className={`font-medium ${getAlertColor(alert.type)}`}>
                          {alert.type}
                        </div>
                        <Clock className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="text-sm text-gray-300 mb-2">{alert.message}</div>
                      <div className="text-xs text-gray-400">{alert.time}</div>
                      {!alert.read && (
                        <div className="mt-2">
                          <Button size="sm" className="text-xs">View Details</Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card className="sv-bg-card border-sv-border-custom">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button className="sv-bg-dark hover:bg-sv-dark-bg border-sv-border-custom">
                  <Camera className="w-4 h-4 mr-2" />
                  View Cameras
                </Button>
                <Button className="sv-bg-dark hover:bg-sv-dark-bg border-sv-border-custom">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
                <Button className="sv-bg-dark hover:bg-sv-dark-bg border-sv-border-custom">
                  <Users className="w-4 h-4 mr-2" />
                  Manage Workers
                </Button>
                <Button className="sv-bg-dark hover:bg-sv-dark-bg border-sv-border-custom">
                  <Settings className="w-4 h-4 mr-2" />
                  System Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}