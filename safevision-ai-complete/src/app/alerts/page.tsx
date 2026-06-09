'use client'

import { useState } from 'react'
import Layout from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { 
  Bell, 
  Mail, 
  MessageSquare, 
  Smartphone, 
  Settings, 
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Info,
  Shield,
  Users,
  Camera,
  TrendingUp,
  Calendar,
  MapPin,
  Activity,
  Eye,
  Refresh
} from 'lucide-react'

interface Alert {
  id: string
  type: 'CRITICAL' | 'WARNING' | 'INFO'
  message: string
  channel: 'EMAIL' | 'SMS' | 'PUSH'
  status: 'PENDING' | 'SENT' | 'FAILED'
  timestamp: string
  workerName?: string
  cameraName?: string
  location?: string
  retryCount: number
  maxRetries: number
}

interface AlertConfiguration {
  id: string
  name: string
  enabled: boolean
  channels: ('EMAIL' | 'SMS' | 'PUSH')[]
  threshold: number
  severity: ('CRITICAL' | 'WARNING' | 'INFO')[]
  workers: string[]
  cameras: string[]
  schedule: {
    enabled: boolean
    startTime: string
    endTime: string
  }
}

interface AlertStats {
  totalAlerts: number
  sentAlerts: number
  failedAlerts: number
  pendingAlerts: number
  avgResponseTime: number
  alertsByType: Record<string, number>
  alertsByChannel: Record<string, number>
}

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'CRITICAL',
      message: 'Multiple PPE violations detected in Zone A',
      channel: 'PUSH',
      status: 'SENT',
      timestamp: '2 minutes ago',
      workerName: 'John Doe',
      cameraName: 'Camera-01',
      location: 'Main Entrance - Zone A',
      retryCount: 0,
      maxRetries: 3
    },
    {
      id: '2',
      type: 'WARNING',
      message: 'Camera-05 offline for 15 minutes',
      channel: 'EMAIL',
      status: 'PENDING',
      timestamp: '8 minutes ago',
      cameraName: 'Camera-05',
      location: 'Quality Control - Zone F',
      retryCount: 1,
      maxRetries: 3
    },
    {
      id: '3',
      type: 'INFO',
      message: 'Daily compliance report generated',
      channel: 'EMAIL',
      status: 'SENT',
      timestamp: '1 hour ago',
      retryCount: 0,
      maxRetries: 3
    },
    {
      id: '4',
      type: 'CRITICAL',
      message: 'Worker without safety harness detected',
      channel: 'SMS',
      status: 'FAILED',
      timestamp: '15 minutes ago',
      workerName: 'Mike Johnson',
      cameraName: 'Camera-07',
      location: 'Maintenance Area - Zone E',
      retryCount: 3,
      maxRetries: 3
    },
    {
      id: '5',
      type: 'WARNING',
      message: 'High violation rate detected in Zone B',
      channel: 'PUSH',
      status: 'SENT',
      timestamp: '25 minutes ago',
      location: 'Production Line - Zone B',
      retryCount: 0,
      maxRetries: 3
    }
  ])

  const [configurations, setConfigurations] = useState<AlertConfiguration[]>([
    {
      id: '1',
      name: 'Critical Violations',
      enabled: true,
      channels: ['PUSH', 'SMS'],
      threshold: 1,
      severity: ['CRITICAL'],
      workers: [],
      cameras: [],
      schedule: { enabled: true, startTime: '08:00', endTime: '18:00' }
    },
    {
      id: '2',
      name: 'Camera Offline Alerts',
      enabled: true,
      channels: ['EMAIL', 'PUSH'],
      threshold: 5,
      severity: ['WARNING'],
      workers: [],
      cameras: [],
      schedule: { enabled: true, startTime: '00:00', endTime: '23:59' }
    },
    {
      id: '3',
      name: 'Daily Compliance Report',
      enabled: true,
      channels: ['EMAIL'],
      threshold: 0,
      severity: ['INFO'],
      workers: [],
      cameras: [],
      schedule: { enabled: true, startTime: '17:00', endTime: '17:00' }
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [channelFilter, setChannelFilter] = useState<string>('all')

  const stats: AlertStats = {
    totalAlerts: alerts.length,
    sentAlerts: alerts.filter(a => a.status === 'SENT').length,
    failedAlerts: alerts.filter(a => a.status === 'FAILED').length,
    pendingAlerts: alerts.filter(a => a.status === 'PENDING').length,
    avgResponseTime: 2.5,
    alertsByType: {
      'CRITICAL': 2,
      'WARNING': 2,
      'INFO': 1
    },
    alertsByChannel: {
      'EMAIL': 2,
      'SMS': 1,
      'PUSH': 2
    }
  }

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.workerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.location?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = typeFilter === 'all' || alert.type === typeFilter
    const matchesStatus = statusFilter === 'all' || alert.status === statusFilter
    const matchesChannel = channelFilter === 'all' || alert.channel === channelFilter

    return matchesSearch && matchesType && matchesStatus && matchesChannel
  })

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'CRITICAL': return 'sv-text-alert-red'
      case 'WARNING': return 'sv-text-electric-blue'
      case 'INFO': return 'sv-text-safe-green'
      default: return 'text-gray-400'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'SENT': return 'sv-text-safe-green'
      case 'FAILED': return 'sv-text-alert-red'
      case 'PENDING': return 'sv-text-electric-blue'
      default: return 'text-gray-400'
    }
  }

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'EMAIL': return Mail
      case 'SMS': return MessageSquare
      case 'PUSH': return Smartphone
      default: return Bell
    }
  }

  const retryAlert = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id 
        ? { ...alert, status: 'PENDING', retryCount: alert.retryCount + 1 }
        : alert
    ))
  }

  const toggleConfiguration = (id: string) => {
    setConfigurations(configurations.map(config => 
      config.id === id 
        ? { ...config, enabled: !config.enabled }
        : config
    ))
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Alerts Management</h1>
          <p className="text-gray-400">Configure and manage real-time safety notifications</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Activity className="w-8 h-8 sv-text-electric-blue" />
                <div className="text-2xl font-bold text-white">{stats.totalAlerts}</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Total Alerts</div>
              <div className="text-sm text-gray-400">All time</div>
            </CardContent>
          </Card>

          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CheckCircle className="w-8 h-8 sv-text-safe-green" />
                <div className="text-2xl font-bold text-white">{stats.sentAlerts}</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Sent</div>
              <div className="text-sm text-gray-400">Successfully delivered</div>
            </CardContent>
          </Card>

          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Clock className="w-8 h-8 sv-text-electric-blue" />
                <div className="text-2xl font-bold text-white">{stats.avgResponseTime}m</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Avg Response</div>
              <div className="text-sm text-gray-400">Minutes</div>
            </CardContent>
          </Card>

          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <AlertTriangle className="w-8 h-8 sv-text-alert-red" />
                <div className="text-2xl font-bold text-white">{stats.failedAlerts}</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Failed</div>
              <div className="text-sm text-gray-400">Need attention</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="alerts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
            <TabsTrigger value="configurations">Configurations</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Active Alerts */}
          <TabsContent value="alerts" className="space-y-6">
            {/* Filters */}
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="w-5 h-5 sv-text-electric-blue" />
                  <span>Filters</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Bell className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search alerts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 sv-bg-dark border-sv-border-custom"
                    />
                  </div>
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="sv-bg-dark border-sv-border-custom">
                      <SelectValue placeholder="Alert Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="CRITICAL">Critical</SelectItem>
                      <SelectItem value="WARNING">Warning</SelectItem>
                      <SelectItem value="INFO">Info</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="sv-bg-dark border-sv-border-custom">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="SENT">Sent</SelectItem>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="FAILED">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={channelFilter} onValueChange={setChannelFilter}>
                    <SelectTrigger className="sv-bg-dark border-sv-border-custom">
                      <SelectValue placeholder="Channel" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Channels</SelectItem>
                      <SelectItem value="EMAIL">Email</SelectItem>
                      <SelectItem value="SMS">SMS</SelectItem>
                      <SelectItem value="PUSH">Push</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Alerts Table */}
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Alerts ({filteredAlerts.length})</span>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export CSV
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>Recent alerts and their delivery status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Type</TableHead>
                        <TableHead>Message</TableHead>
                        <TableHead>Channel</TableHead>
                        <TableHead>Worker/Camera</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAlerts.map((alert) => {
                        const ChannelIcon = getChannelIcon(alert.channel)
                        return (
                          <TableRow key={alert.id} className="border-sv-border-custom">
                            <TableCell>
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${getAlertColor(alert.type)}`}
                              >
                                {alert.type}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm text-white">{alert.message}</div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <ChannelIcon className="w-4 h-4 text-gray-400" />
                                <span className="text-sm text-gray-400">{alert.channel}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm text-gray-400">
                                {alert.workerName || alert.cameraName || 'N/A'}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-3 h-3 text-gray-400" />
                                <span className="text-sm text-gray-400">{alert.location || 'N/A'}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs ${getStatusColor(alert.status)}`}
                                >
                                  {alert.status}
                                </Badge>
                                {alert.retryCount > 0 && (
                                  <span className="text-xs text-gray-400">
                                    ({alert.retryCount}/{alert.maxRetries})
                                  </span>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-xs text-gray-400">{alert.timestamp}</div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                {alert.status === 'FAILED' && alert.retryCount < alert.maxRetries && (
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    onClick={() => retryAlert(alert.id)}
                                  >
                                    <Refresh className="w-4 h-4" />
                                  </Button>
                                )}
                                <Button variant="ghost" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Configurations */}
          <TabsContent value="configurations" className="space-y-6">
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5 sv-text-electric-blue" />
                  <span>Alert Configurations</span>
                </CardTitle>
                <CardDescription>Manage alert rules and notification settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {configurations.map((config) => (
                    <div key={config.id} className="p-4 sv-bg-dark rounded-lg border border-sv-border-custom">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-medium text-white">{config.name}</h3>
                          <p className="text-sm text-gray-400">
                            Trigger on {config.severity.join(', ')} severity
                            {config.threshold > 0 && ` after ${config.threshold} violations`}
                          </p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            {config.channels.map((channel) => {
                              const ChannelIcon = getChannelIcon(channel)
                              return (
                                <ChannelIcon key={channel} className="w-4 h-4 text-gray-400" />
                              )
                            })}
                          </div>
                          <Switch
                            checked={config.enabled}
                            onCheckedChange={() => toggleConfiguration(config.id)}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="text-gray-400">
                          <span className="text-white font-medium">Schedule:</span>{' '}
                          {config.schedule.enabled 
                            ? `${config.schedule.startTime} - ${config.schedule.endTime}`
                            : 'Always active'
                          }
                        </div>
                        <div className="text-gray-400">
                          <span className="text-white font-medium">Threshold:</span>{' '}
                          {config.threshold === 0 ? 'Immediate' : `${config.threshold} events`}
                        </div>
                        <div className="text-gray-400">
                          <span className="text-white font-medium">Workers:</span>{' '}
                          {config.workers.length > 0 ? config.workers.join(', ') : 'All'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="sv-bg-card border-sv-border-custom">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 sv-text-electric-blue" />
                    <span>Alerts by Type</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(stats.alertsByType).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between">
                        <div className="text-sm text-gray-400">{type}</div>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 bg-sv-dark rounded-full h-2">
                            <div 
                              className="h-2 rounded-full sv-glow-alert-red"
                              style={{ width: `${(count / stats.totalAlerts) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm text-white font-medium">{count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="sv-bg-card border-sv-border-custom">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="w-5 h-5 sv-text-electric-blue" />
                    <span>Alerts by Channel</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(stats.alertsByChannel).map(([channel, count]) => {
                      const ChannelIcon = getChannelIcon(channel)
                      return (
                        <div key={channel} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <ChannelIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-400">{channel}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-20 bg-sv-dark rounded-full h-2">
                              <div 
                                className="h-2 rounded-full sv-glow-electric-blue"
                                style={{ width: `${(count / stats.totalAlerts) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm text-white font-medium">{count}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle>Alert Performance</CardTitle>
                <CardDescription>Alert delivery success rates and response times</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white sv-text-safe-green">
                      {Math.round((stats.sentAlerts / stats.totalAlerts) * 100)}%
                    </div>
                    <div className="text-sm text-gray-400">Success Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{stats.avgResponseTime}m</div>
                    <div className="text-sm text-gray-400">Avg Response Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white sv-text-alert-red">
                      {stats.failedAlerts}
                    </div>
                    <div className="text-sm text-gray-400">Failed Alerts</div>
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