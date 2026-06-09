'use client'

import { useState } from 'react'
import Layout from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  Clock,
  MapPin,
  Shield,
  AlertTriangle,
  CheckCircle,
  Activity,
  MoreHorizontal,
  Edit,
  Trash2
} from 'lucide-react'

export default function Workers() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const workers = [
    {
      id: '1',
      name: 'John Doe',
      position: 'Welder',
      zone: 'Zone A',
      status: 'active',
      compliance: 94,
      violations: 2,
      lastActive: '2 minutes ago',
      avatar: 'JD'
    },
    {
      id: '2',
      name: 'Jane Smith',
      position: 'Electrician',
      zone: 'Zone B',
      status: 'active',
      compliance: 87,
      violations: 5,
      lastActive: '5 minutes ago',
      avatar: 'JS'
    },
    {
      id: '3',
      name: 'Mike Johnson',
      position: 'Mechanic',
      zone: 'Zone C',
      status: 'break',
      compliance: 92,
      violations: 3,
      lastActive: '15 minutes ago',
      avatar: 'MJ'
    },
    {
      id: '4',
      name: 'Sarah Wilson',
      position: 'Supervisor',
      zone: 'Zone A',
      status: 'active',
      compliance: 98,
      violations: 1,
      lastActive: '1 minute ago',
      avatar: 'SW'
    },
    {
      id: '5',
      name: 'David Brown',
      position: 'Operator',
      zone: 'Zone D',
      status: 'offline',
      compliance: 85,
      violations: 7,
      lastActive: '1 hour ago',
      avatar: 'DB'
    }
  ]

  const zones = [
    { name: 'Zone A', workers: 45, compliance: 94, violations: 12 },
    { name: 'Zone B', workers: 38, compliance: 89, violations: 18 },
    { name: 'Zone C', workers: 42, compliance: 91, violations: 15 },
    { name: 'Zone D', workers: 31, compliance: 87, violations: 22 }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'sv-text-safe-green'
      case 'break': return 'sv-text-warning-yellow'
      case 'offline': return 'sv-text-alert-red'
      default: return 'text-gray-400'
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge variant="secondary" className="sv-text-safe-green bg-sv-safe-green/10">Active</Badge>
      case 'break': return <Badge variant="secondary" className="sv-text-warning-yellow bg-sv-warning-yellow/10">On Break</Badge>
      case 'offline': return <Badge variant="secondary" className="sv-text-alert-red bg-sv-alert-red/10">Offline</Badge>
      default: return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getComplianceColor = (compliance: number) => {
    if (compliance >= 90) return 'sv-text-safe-green'
    if (compliance >= 80) return 'sv-text-warning-yellow'
    return 'sv-text-alert-red'
  }

  const filteredWorkers = workers.filter(worker => {
    const matchesSearch = worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         worker.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         worker.zone.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === 'all' || worker.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Workers Management</h1>
            <p className="text-gray-400">Monitor and manage worker compliance and safety</p>
          </div>
          <Button className="sv-bg-electric-blue hover:bg-sv-electric-blue/90">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Worker
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-8 h-8 sv-text-electric-blue" />
                <Activity className="w-4 h-4 sv-text-safe-green" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">156</div>
              <div className="text-sm text-gray-400">Total Workers</div>
            </CardContent>
          </Card>
          
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CheckCircle className="w-8 h-8 sv-text-safe-green" />
                <Activity className="w-4 h-4 sv-text-safe-green" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">142</div>
              <div className="text-sm text-gray-400">Active Now</div>
            </CardContent>
          </Card>
          
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Shield className="w-8 h-8 sv-text-electric-blue" />
                <Activity className="w-4 h-4 sv-text-safe-green" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">94%</div>
              <div className="text-sm text-gray-400">Avg Compliance</div>
            </CardContent>
          </Card>
          
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <AlertTriangle className="w-8 h-8 sv-text-alert-red" />
                <Activity className="w-4 h-4 sv-text-alert-red" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">14</div>
              <div className="text-sm text-gray-400">Violations Today</div>
            </CardContent>
          </Card>
        </div>

        {/* Zones Overview */}
        <Card className="sv-bg-card border-sv-border-custom mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 sv-text-electric-blue" />
              <span>Zone Overview</span>
            </CardTitle>
            <CardDescription>Worker distribution and compliance by zone</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {zones.map((zone, index) => (
                <div key={index} className="p-4 sv-bg-dark rounded-lg border border-sv-border-custom">
                  <div className="text-lg font-semibold text-white mb-2">{zone.name}</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Workers:</span>
                      <span className="text-white">{zone.workers}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Compliance:</span>
                      <span className={`text-sm font-medium ${getComplianceColor(zone.compliance)}`}>
                        {zone.compliance}%
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Violations:</span>
                      <span className="text-white">{zone.violations}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Workers List */}
        <Card className="sv-bg-card border-sv-border-custom">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5 sv-text-electric-blue" />
                  <span>Workers List</span>
                </CardTitle>
                <CardDescription>Monitor worker status and compliance in real-time</CardDescription>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search workers..."
                    className="pl-10 pr-4 py-2 bg-sv-dark border border-sv-border-custom rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-sv-electric-blue"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <select
                    className="bg-sv-dark border border-sv-border-custom rounded-lg px-3 py-2 text-white focus:outline-none focus:border-sv-electric-blue"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="break">On Break</option>
                    <option value="offline">Offline</option>
                  </select>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredWorkers.map((worker) => (
                <div key={worker.id} className="flex items-center justify-between p-4 sv-bg-dark rounded-lg border border-sv-border-custom">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-sv-electric-blue/20 flex items-center justify-center">
                      <span className="text-sm font-semibold text-white">{worker.avatar}</span>
                    </div>
                    <div>
                      <div className="flex items-center space-x-3">
                        <h3 className="font-medium text-white">{worker.name}</h3>
                        {getStatusBadge(worker.status)}
                      </div>
                      <div className="text-sm text-gray-400">{worker.position}</div>
                      <div className="flex items-center space-x-2 text-xs">
                        <MapPin className="w-3 h-3 text-gray-500" />
                        <span className="text-gray-400">{worker.zone}</span>
                        <Clock className="w-3 h-3 text-gray-500" />
                        <span className="text-gray-400">{worker.lastActive}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <div className="text-sm text-gray-400 mb-1">Compliance</div>
                      <div className={`text-lg font-bold ${getComplianceColor(worker.compliance)}`}>
                        {worker.compliance}%
                      </div>
                      <Progress value={worker.compliance} className="w-20 h-2 sv-bg-dark mt-1" />
                    </div>
                    
                    <div className="text-center">
                      <div className="text-sm text-gray-400 mb-1">Violations</div>
                      <div className="text-lg font-bold text-white">{worker.violations}</div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="ghost" className="p-2">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="p-2">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}