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
import { 
  AlertTriangle, 
  Search, 
  Filter, 
  Download, 
  Eye,
  CheckCircle,
  Clock,
  Camera,
  User,
  Calendar,
  MapPin,
  TrendingUp,
  BarChart3
} from 'lucide-react'

interface Violation {
  id: string
  workerName: string
  workerId: string
  department: string
  violationType: string
  camera: string
  location: string
  timestamp: string
  severity: 'low' | 'medium' | 'high'
  confidence: number
  status: 'open' | 'resolved' | 'appealed'
  resolvedAt?: string
  notes?: string
  snapshotUrl?: string
}

interface ViolationStats {
  totalViolations: number
  resolvedViolations: number
  pendingViolations: number
  criticalViolations: number
  avgConfidence: number
  violationsByType: Record<string, number>
  violationsByDay: Record<string, number>
}

export default function Violations() {
  const [violations, setViolations] = useState<Violation[]>([
    {
      id: '1',
      workerName: 'John Doe',
      workerId: 'W001',
      department: 'Production',
      violationType: 'HELMET_MISSING',
      camera: 'Camera-01',
      location: 'Main Entrance - Zone A',
      timestamp: '2024-01-15 14:32:15',
      severity: 'high',
      confidence: 0.95,
      status: 'open'
    },
    {
      id: '2',
      workerName: 'Jane Smith',
      workerId: 'W002',
      department: 'Quality Control',
      violationType: 'NO_SAFETY_VEST',
      camera: 'Camera-03',
      location: 'Loading Dock - Zone C',
      timestamp: '2024-01-15 14:28:42',
      severity: 'medium',
      confidence: 0.88,
      status: 'open'
    },
    {
      id: '3',
      workerName: 'Mike Johnson',
      workerId: 'W003',
      department: 'Maintenance',
      violationType: 'UNSAFE_BEHAVIOR',
      camera: 'Camera-07',
      location: 'Maintenance Area - Zone E',
      timestamp: '2024-01-15 13:45:33',
      severity: 'low',
      confidence: 0.92,
      status: 'resolved',
      resolvedAt: '2024-01-15 14:00:00',
      notes: 'Worker educated on safety protocols'
    },
    {
      id: '4',
      workerName: 'Sarah Wilson',
      workerId: 'W004',
      department: 'Production',
      violationType: 'NO_HARD_HAT',
      camera: 'Camera-02',
      location: 'Production Line - Zone B',
      timestamp: '2024-01-15 13:22:18',
      severity: 'high',
      confidence: 0.97,
      status: 'open'
    },
    {
      id: '5',
      workerName: 'Tom Brown',
      workerId: 'W005',
      department: 'Warehouse',
      violationType: 'NO_SAFETY_GLASSES',
      camera: 'Camera-04',
      location: 'Warehouse - Zone D',
      timestamp: '2024-01-15 12:15:47',
      severity: 'medium',
      confidence: 0.85,
      status: 'appealed',
      notes: 'Worker claims glasses were fogged'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [severityFilter, setSeverityFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [selectedViolation, setSelectedViolation] = useState<Violation | null>(null)

  const stats: ViolationStats = {
    totalViolations: violations.length,
    resolvedViolations: violations.filter(v => v.status === 'resolved').length,
    pendingViolations: violations.filter(v => v.status === 'open').length,
    criticalViolations: violations.filter(v => v.severity === 'high').length,
    avgConfidence: violations.reduce((sum, v) => sum + v.confidence, 0) / violations.length,
    violationsByType: {
      'HELMET_MISSING': 2,
      'NO_SAFETY_VEST': 1,
      'UNSAFE_BEHAVIOR': 1,
      'NO_HARD_HAT': 1,
      'NO_SAFETY_GLASSES': 1
    },
    violationsByDay: {
      '2024-01-15': 5,
      '2024-01-14': 3,
      '2024-01-13': 7
    }
  }

  const filteredViolations = violations.filter(violation => {
    const matchesSearch = violation.workerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         violation.workerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         violation.violationType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         violation.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || violation.status === statusFilter
    const matchesSeverity = severityFilter === 'all' || violation.severity === severityFilter
    const matchesType = typeFilter === 'all' || violation.violationType === typeFilter

    return matchesSearch && matchesStatus && matchesSeverity && matchesType
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'sv-text-alert-red'
      case 'medium': return 'sv-text-electric-blue'
      case 'low': return 'sv-text-safe-green'
      default: return 'text-gray-400'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'sv-text-alert-red'
      case 'resolved': return 'sv-text-safe-green'
      case 'appealed': return 'sv-text-electric-blue'
      default: return 'text-gray-400'
    }
  }

  const getViolationTypeDisplay = (type: string) => {
    return type.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())
  }

  const resolveViolation = (id: string) => {
    setViolations(violations.map(v => 
      v.id === id ? { 
        ...v, 
        status: 'resolved' as const, 
        resolvedAt: new Date().toISOString(),
        notes: v.notes || 'Violation resolved'
      } : v
    ))
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Violations Management</h1>
          <p className="text-gray-400">Track, manage, and resolve PPE violations</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <AlertTriangle className="w-8 h-8 sv-text-alert-red" />
                <div className="text-2xl font-bold text-white">{stats.totalViolations}</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Total Violations</div>
              <div className="text-sm text-gray-400">All time</div>
            </CardContent>
          </Card>

          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Clock className="w-8 h-8 sv-text-electric-blue" />
                <div className="text-2xl font-bold text-white">{stats.pendingViolations}</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Pending</div>
              <div className="text-sm text-gray-400">Require attention</div>
            </CardContent>
          </Card>

          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CheckCircle className="w-8 h-8 sv-text-safe-green" />
                <div className="text-2xl font-bold text-white">{stats.resolvedViolations}</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Resolved</div>
              <div className="text-sm text-gray-400">This week</div>
            </CardContent>
          </Card>

          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <BarChart3 className="w-8 h-8 sv-text-electric-blue" />
                <div className="text-2xl font-bold text-white">{Math.round(stats.avgConfidence * 100)}%</div>
              </div>
              <div className="text-lg font-bold text-white mb-1">Avg Confidence</div>
              <div className="text-sm text-gray-400">Detection accuracy</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="list" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="list">Violation List</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
          </TabsList>

          {/* Violation List */}
          <TabsContent value="list" className="space-y-6">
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
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search violations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 sv-bg-dark border-sv-border-custom"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="sv-bg-dark border-sv-border-custom">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="appealed">Appealed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={severityFilter} onValueChange={setSeverityFilter}>
                    <SelectTrigger className="sv-bg-dark border-sv-border-custom">
                      <SelectValue placeholder="Severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severity</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="sv-bg-dark border-sv-border-custom">
                      <SelectValue placeholder="Violation Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="HELMET_MISSING">Helmet Missing</SelectItem>
                      <SelectItem value="NO_SAFETY_VEST">No Safety Vest</SelectItem>
                      <SelectItem value="NO_HARD_HAT">No Hard Hat</SelectItem>
                      <SelectItem value="NO_SAFETY_GLASSES">No Safety Glasses</SelectItem>
                      <SelectItem value="NO_HARNESS">No Harness</SelectItem>
                      <SelectItem value="UNSAFE_BEHAVIOR">Unsafe Behavior</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Violations Table */}
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Violations ({filteredViolations.length})</span>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export CSV
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>Recent PPE violations detected by the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Worker</TableHead>
                        <TableHead>Violation Type</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead>Confidence</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredViolations.map((violation) => (
                        <TableRow key={violation.id} className="border-sv-border-custom">
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <User className="w-4 h-4 text-gray-400" />
                              <div>
                                <div className="font-medium text-white">{violation.workerName}</div>
                                <div className="text-xs text-gray-400">{violation.workerId}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">{getViolationTypeDisplay(violation.violationType)}</div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-3 h-3 text-gray-400" />
                              <span className="text-sm text-gray-400">{violation.location}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${getSeverityColor(violation.severity)}`}
                            >
                              {violation.severity}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <div className="text-sm text-white">{Math.round(violation.confidence * 100)}%</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${getStatusColor(violation.status)}`}
                            >
                              {violation.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-3 h-3 text-gray-400" />
                              <span className="text-xs text-gray-400">
                                {new Date(violation.timestamp).toLocaleDateString()}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => setSelectedViolation(violation)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              {violation.status === 'open' && (
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => resolveViolation(violation.id)}
                                >
                                  <CheckCircle className="w-4 h-4 sv-text-safe-green" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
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
                    <BarChart3 className="w-5 h-5 sv-text-electric-blue" />
                    <span>Violations by Type</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(stats.violationsByType).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between">
                        <div className="text-sm text-gray-400">{getViolationTypeDisplay(type)}</div>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 bg-sv-dark rounded-full h-2">
                            <div 
                              className="h-2 rounded-full sv-glow-electric-blue"
                              style={{ width: `${(count / stats.totalViolations) * 100}%` }}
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
                    <TrendingUp className="w-5 h-5 sv-text-electric-blue" />
                    <span>Violations by Day</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(stats.violationsByDay).map(([day, count]) => (
                      <div key={day} className="flex items-center justify-between">
                        <div className="text-sm text-gray-400">{new Date(day).toLocaleDateString()}</div>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 bg-sv-dark rounded-full h-2">
                            <div 
                              className="h-2 rounded-full sv-glow-alert-red"
                              style={{ width: `${(count / Math.max(...Object.values(stats.violationsByDay))) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm text-white font-medium">{count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Trends */}
          <TabsContent value="trends" className="space-y-6">
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle>Violation Trends</CardTitle>
                <CardDescription>Historical violation patterns and compliance trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-400">
                  <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Advanced analytics charts will be displayed here</p>
                  <p className="text-sm mt-2">Integration with charting library pending</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}