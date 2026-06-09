'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Camera, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Play, 
  Pause,
  Settings,
  MapPin,
  Clock,
  Users,
  Zap,
  Eye,
  Monitor
} from 'lucide-react'

interface CameraFeed {
  id: string
  name: string
  location: string
  status: 'online' | 'offline' | 'maintenance'
  isActive: boolean
  lastUpdate: string
  violations: number
  workersDetected: number
  ppeCompliance: number
}

interface DetectionStatus {
  cameraId: string
  timestamp: string
  workers: Array<{
    id: string
    name: string
    ppeStatus: {
      helmet: boolean
      vest: boolean
      glasses: boolean
      harness: boolean
    }
    confidence: number
  }>
}

export default function Monitoring() {
  const [cameras, setCameras] = useState<CameraFeed[]>([
    {
      id: '1',
      name: 'Camera-01',
      location: 'Main Entrance - Zone A',
      status: 'online',
      isActive: true,
      lastUpdate: '2 minutes ago',
      violations: 2,
      workersDetected: 5,
      ppeCompliance: 80
    },
    {
      id: '2',
      name: 'Camera-02',
      location: 'Production Line - Zone B',
      status: 'online',
      isActive: true,
      lastUpdate: '1 minute ago',
      violations: 0,
      workersDetected: 8,
      ppeCompliance: 100
    },
    {
      id: '3',
      name: 'Camera-03',
      location: 'Loading Dock - Zone C',
      status: 'online',
      isActive: true,
      lastUpdate: '3 minutes ago',
      violations: 1,
      workersDetected: 3,
      ppeCompliance: 67
    },
    {
      id: '4',
      name: 'Camera-04',
      location: 'Warehouse - Zone D',
      status: 'offline',
      isActive: false,
      lastUpdate: '15 minutes ago',
      violations: 0,
      workersDetected: 0,
      ppeCompliance: 0
    },
    {
      id: '5',
      name: 'Camera-05',
      location: 'Maintenance Area - Zone E',
      status: 'maintenance',
      isActive: false,
      lastUpdate: '1 hour ago',
      violations: 0,
      workersDetected: 0,
      ppeCompliance: 0
    },
    {
      id: '6',
      name: 'Camera-06',
      location: 'Quality Control - Zone F',
      status: 'online',
      isActive: true,
      lastUpdate: '30 seconds ago',
      violations: 0,
      workersDetected: 4,
      ppeCompliance: 100
    }
  ])

  const [selectedCamera, setSelectedCamera] = useState<string>('1')
  const [isPlaying, setIsPlaying] = useState(true)
  const [detectionData, setDetectionData] = useState<DetectionStatus[]>([])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'sv-text-safe-green'
      case 'offline': return 'sv-text-alert-red'
      case 'maintenance': return 'sv-text-electric-blue'
      default: return 'text-gray-400'
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'online': return <Badge className="sv-text-safe-green bg-sv-safe-green/20">Online</Badge>
      case 'offline': return <Badge className="sv-text-alert-red bg-sv-alert-red/20">Offline</Badge>
      case 'maintenance': return <Badge className="sv-text-electric-blue bg-sv-electric-blue/20">Maintenance</Badge>
      default: return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getOverallStats = () => {
    const totalCameras = cameras.length
    const onlineCameras = cameras.filter(c => c.status === 'online').length
    const totalWorkers = cameras.reduce((sum, c) => sum + c.workersDetected, 0)
    const totalViolations = cameras.reduce((sum, c) => sum + c.violations, 0)
    const avgCompliance = cameras
      .filter(c => c.status === 'online')
      .reduce((sum, c) => sum + c.ppeCompliance, 0) / onlineCameras || 0

    return {
      totalCameras,
      onlineCameras,
      totalWorkers,
      totalViolations,
      avgCompliance: Math.round(avgCompliance)
    }
  }

  const stats = getOverallStats()

  useEffect(() => {
    // Simulate real-time detection data
    const interval = setInterval(() => {
      if (isPlaying) {
        // Update detection data with mock data
        const mockData: DetectionStatus = {
          cameraId: selectedCamera,
          timestamp: new Date().toLocaleTimeString(),
          workers: [
            {
              id: '1',
              name: 'John Doe',
              ppeStatus: { helmet: true, vest: true, glasses: false, harness: true },
              confidence: 0.95
            },
            {
              id: '2',
              name: 'Jane Smith',
              ppeStatus: { helmet: false, vest: true, glasses: true, harness: false },
              confidence: 0.88
            }
          ]
        }
        setDetectionData([mockData])
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [selectedCamera, isPlaying])

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Real-time Monitoring</h1>
          <p className="text-gray-400">Live camera feeds and PPE detection status</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Monitor className="w-8 h-8 sv-text-electric-blue" />
                <Badge variant="secondary">{stats.onlineCameras}/{stats.totalCameras}</Badge>
              </div>
              <div className="text-2xl font-bold text-white mb-1">Cameras</div>
              <div className="text-sm text-gray-400">Online</div>
              <Progress value={(stats.onlineCameras / stats.totalCameras) * 100} className="h-2 sv-bg-dark mt-3" />
            </CardContent>
          </Card>

          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-8 h-8 sv-text-safe-green" />
                <div className="text-2xl font-bold text-white">{stats.totalWorkers}</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Workers</div>
              <div className="text-sm text-gray-400">Detected</div>
            </CardContent>
          </Card>

          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <AlertTriangle className="w-8 h-8 sv-text-alert-red" />
                <div className="text-2xl font-bold text-white">{stats.totalViolations}</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Violations</div>
              <div className="text-sm text-gray-400">Today</div>
            </CardContent>
          </Card>

          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CheckCircle className="w-8 h-8 sv-text-safe-green" />
                <div className="text-2xl font-bold text-white">{stats.avgCompliance}%</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Compliance</div>
              <div className="text-sm text-gray-400">Average</div>
              <Progress value={stats.avgCompliance} className="h-2 sv-bg-dark mt-3" />
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="cameras" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="cameras">Camera Feeds</TabsTrigger>
            <TabsTrigger value="detection">Detection Status</TabsTrigger>
            <TabsTrigger value="analytics">Live Analytics</TabsTrigger>
          </TabsList>

          {/* Camera Feeds */}
          <TabsContent value="cameras" className="space-y-6">
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <Camera className="w-5 h-5 sv-text-electric-blue" />
                    <span>Camera Feeds</span>
                  </span>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                      {isPlaying ? 'Pause All' : 'Play All'}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>Live camera monitoring with PPE detection</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cameras.map((camera) => (
                    <div 
                      key={camera.id} 
                      className={`rounded-lg border overflow-hidden cursor-pointer transition-all duration-200 ${
                        camera.status === 'online' 
                          ? 'border-sv-border-custom hover:border-sv-electric-blue/50' 
                          : 'border-sv-border-custom opacity-75'
                      } ${selectedCamera === camera.id ? 'ring-2 ring-sv-electric-blue/50' : ''}`}
                      onClick={() => camera.status === 'online' && setSelectedCamera(camera.id)}
                    >
                      {/* Camera Feed */}
                      <div className="relative bg-sv-dark aspect-video flex items-center justify-center">
                        {camera.status === 'online' ? (
                          <div className="text-center">
                            <div className="w-16 h-16 mx-auto mb-2 sv-glow-electric-blue rounded-full flex items-center justify-center">
                              <Camera className="w-8 h-8 sv-text-electric-blue" />
                            </div>
                            <div className="text-sm text-gray-400">Live Feed</div>
                            <div className="text-xs text-sv-text-electric-blue mt-1">{camera.lastUpdate}</div>
                          </div>
                        ) : (
                          <div className="text-center text-gray-500">
                            <Camera className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            <div className="text-sm">{camera.status === 'offline' ? 'Offline' : 'Maintenance'}</div>
                          </div>
                        )}
                        
                        {/* Status overlay */}
                        <div className="absolute top-2 right-2">
                          {getStatusBadge(camera.status)}
                        </div>

                        {/* Violation indicator */}
                        {camera.violations > 0 && (
                          <div className="absolute top-2 left-2">
                            <Badge className="sv-text-alert-red bg-sv-alert-red/20">
                              {camera.violations} violation{camera.violations > 1 ? 's' : ''}
                            </Badge>
                          </div>
                        )}

                        {/* Worker count */}
                        {camera.workersDetected > 0 && (
                          <div className="absolute bottom-2 left-2">
                            <div className="flex items-center space-x-1 bg-sv-dark/80 px-2 py-1 rounded">
                              <Users className="w-3 h-3 sv-text-safe-green" />
                              <span className="text-xs text-white">{camera.workersDetected}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Camera Info */}
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium text-white">{camera.name}</h3>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3 text-gray-400" />
                            <span className="text-xs text-gray-400">{camera.location.split(' - ')[0]}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{camera.lastUpdate}</span>
                          </div>
                          {camera.status === 'online' && (
                            <div className="flex items-center space-x-2">
                              <div className="text-xs">PPE Compliance</div>
                              <Progress value={camera.ppeCompliance} className="h-1 w-16 sv-bg-dark" />
                              <span className="text-xs text-white">{camera.ppeCompliance}%</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Detection Status */}
          <TabsContent value="detection" className="space-y-6">
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="w-5 h-5 sv-text-electric-blue" />
                  <span>Real-time Detection</span>
                  <Badge variant="secondary" className="sv-text-electric-blue">Live</Badge>
                </CardTitle>
                <CardDescription>Current PPE detection status for selected camera</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {detectionData.map((detection) => (
                    <div key={detection.cameraId} className="sv-bg-dark rounded-lg p-4 border border-sv-border-custom">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-medium text-white">Camera {detection.cameraId}</h3>
                          <p className="text-sm text-gray-400">Last updated: {detection.timestamp}</p>
                        </div>
                        <Badge className="sv-text-safe-green bg-sv-safe-green/20">Active</Badge>
                      </div>

                      <div className="space-y-3">
                        {detection.workers.map((worker) => (
                          <div key={worker.id} className="flex items-center justify-between p-3 sv-bg-card rounded border border-sv-border-custom">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 rounded-full bg-sv-electric-blue/20 flex items-center justify-center">
                                <Users className="w-5 h-5 sv-text-electric-blue" />
                              </div>
                              <div>
                                <div className="font-medium text-white">{worker.name}</div>
                                <div className="text-xs text-gray-400">Confidence: {Math.round(worker.confidence * 100)}%</div>
                              </div>
                            </div>

                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2 text-xs">
                                <div className={`w-2 h-2 rounded-full ${worker.ppeStatus.helmet ? 'sv-text-safe-green' : 'sv-text-alert-red'}`} />
                                <span>Helmet</span>
                              </div>
                              <div className="flex items-center space-x-2 text-xs">
                                <div className={`w-2 h-2 rounded-full ${worker.ppeStatus.vest ? 'sv-text-safe-green' : 'sv-text-alert-red'}`} />
                                <span>Vest</span>
                              </div>
                              <div className="flex items-center space-x-2 text-xs">
                                <div className={`w-2 h-2 rounded-full ${worker.ppeStatus.glasses ? 'sv-text-safe-green' : 'sv-text-alert-red'}`} />
                                <span>Glasses</span>
                              </div>
                              <div className="flex items-center space-x-2 text-xs">
                                <div className={`w-2 h-2 rounded-full ${worker.ppeStatus.harness ? 'sv-text-safe-green' : 'sv-text-alert-red'}`} />
                                <span>Harness</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Live Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 sv-text-electric-blue" />
                  <span>Live Analytics</span>
                  <Badge variant="secondary" className="sv-text-electric-blue">Real-time</Badge>
                </CardTitle>
                <CardDescription>Real-time analytics and detection metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="sv-bg-dark rounded-lg p-4 border border-sv-border-custom">
                    <h3 className="font-medium text-white mb-4">Detection Summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Total Detections</span>
                        <span className="text-white font-medium">1,247</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Violations Detected</span>
                        <span className="sv-text-alert-red font-medium">23</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Compliance Rate</span>
                        <span className="sv-text-safe-green font-medium">98.2%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Avg. Confidence</span>
                        <span className="text-white font-medium">94.7%</span>
                      </div>
                    </div>
                  </div>

                  <div className="sv-bg-dark rounded-lg p-4 border border-sv-border-custom">
                    <h3 className="font-medium text-white mb-4">Alert Status</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Critical Alerts</span>
                        <span className="sv-text-alert-red font-medium">2</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Warnings</span>
                        <span className="sv-text-electric-blue font-medium">5</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Info Alerts</span>
                        <span className="sv-text-safe-green font-medium">12</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Processed Today</span>
                        <span className="text-white font-medium">342</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}