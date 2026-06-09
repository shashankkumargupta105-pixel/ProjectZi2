'use client'

import { useState } from 'react'
import Layout from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  FileText, 
  Download, 
  Calendar, 
  BarChart3, 
  PieChart, 
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  Users
} from 'lucide-react'

export default function Reports() {
  const [isLoading, setIsLoading] = useState(false)
  const [selectedReport, setSelectedReport] = useState('weekly')

  const complianceReports = [
    {
      id: '1',
      title: 'Weekly Compliance Report',
      period: 'Dec 18-24, 2024',
      generated: '2 hours ago',
      compliance: 94,
      violations: 12,
      workers: 156,
      status: 'completed'
    },
    {
      id: '2',
      title: 'Monthly Safety Analysis',
      period: 'December 2024',
      generated: '1 day ago',
      compliance: 91,
      violations: 45,
      workers: 162,
      status: 'completed'
    },
    {
      id: '3',
      title: 'Zone A Safety Report',
      period: 'Dec 18-24, 2024',
      generated: '3 hours ago',
      compliance: 88,
      violations: 18,
      workers: 45,
      status: 'processing'
    }
  ]

  const violationTrends = [
    { day: 'Mon', violations: 8, compliance: 92 },
    { day: 'Tue', violations: 12, compliance: 89 },
    { day: 'Wed', violations: 6, compliance: 94 },
    { day: 'Thu', violations: 15, compliance: 87 },
    { day: 'Fri', violations: 9, compliance: 91 },
    { day: 'Sat', violations: 4, compliance: 96 },
    { day: 'Sun', violations: 2, compliance: 98 }
  ]

  const violationTypes = [
    { type: 'HELMET_MISSING', count: 45, percentage: 35, color: 'sv-text-alert-red' },
    { type: 'NO_SAFETY_VEST', count: 32, percentage: 25, color: 'sv-text-electric-blue' },
    { type: 'UNSAFE_BEHAVIOR', count: 28, percentage: 22, color: 'sv-text-warning-yellow' },
    { type: 'PROXIMITY_WARNING', count: 22, percentage: 18, color: 'sv-text-safe-green' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'sv-text-safe-green'
      case 'processing': return 'sv-text-electric-blue'
      case 'failed': return 'sv-text-alert-red'
      default: return 'text-gray-400'
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return <Badge variant="secondary" className="sv-text-safe-green bg-sv-safe-green/10">Completed</Badge>
      case 'processing': return <Badge variant="secondary" className="sv-text-electric-blue bg-sv-electric-blue/10">Processing</Badge>
      case 'failed': return <Badge variant="secondary" className="sv-text-alert-red bg-sv-alert-red/10">Failed</Badge>
      default: return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Reports & Analytics</h1>
          <p className="text-gray-400">Comprehensive safety reports and performance analytics</p>
        </div>

        {/* Report Filters */}
        <div className="flex items-center space-x-4 mb-8">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-gray-400" />
            <span className="text-gray-300">Period:</span>
            <div className="flex space-x-2">
              <Button 
                variant={selectedReport === 'daily' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedReport('daily')}
                className={selectedReport === 'daily' ? 'sv-bg-electric-blue' : 'border-sv-border-custom'}
              >
                Daily
              </Button>
              <Button 
                variant={selectedReport === 'weekly' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedReport('weekly')}
                className={selectedReport === 'weekly' ? 'sv-bg-electric-blue' : 'border-sv-border-custom'}
              >
                Weekly
              </Button>
              <Button 
                variant={selectedReport === 'monthly' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedReport('monthly')}
                className={selectedReport === 'monthly' ? 'sv-bg-electric-blue' : 'border-sv-border-custom'}
              >
                Monthly
              </Button>
            </div>
          </div>
          <Button className="sv-bg-dark hover:bg-sv-dark-bg border-sv-border-custom">
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CheckCircle className="w-8 h-8 sv-text-safe-green" />
                <TrendingUp className="w-4 h-4 sv-text-safe-green" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">94%</div>
              <div className="text-sm text-gray-400">Overall Compliance</div>
            </CardContent>
          </Card>
          
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <AlertTriangle className="w-8 h-8 sv-text-alert-red" />
                <TrendingUp className="w-4 h-4 sv-text-alert-red" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">87</div>
              <div className="text-sm text-gray-400">Total Violations</div>
            </CardContent>
          </Card>
          
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-8 h-8 sv-text-electric-blue" />
                <TrendingUp className="w-4 h-4 sv-text-safe-green" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">156</div>
              <div className="text-sm text-gray-400">Active Workers</div>
            </CardContent>
          </Card>
          
          <Card className="sv-bg-card border-sv-border-custom">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <BarChart3 className="w-8 h-8 sv-text-warning-yellow" />
                <TrendingUp className="w-4 h-4 sv-text-safe-green" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">+12%</div>
              <div className="text-sm text-gray-400">Improvement Rate</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Reports */}
          <div className="lg:col-span-2">
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 sv-text-electric-blue" />
                  <span>Recent Reports</span>
                </CardTitle>
                <CardDescription>Latest generated compliance and safety reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {complianceReports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-4 sv-bg-dark rounded-lg border border-sv-border-custom">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-medium text-white">{report.title}</h3>
                          {getStatusBadge(report.status)}
                        </div>
                        <div className="text-sm text-gray-400 mb-2">{report.period}</div>
                        <div className="flex items-center space-x-4 text-xs">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3 text-gray-500" />
                            <span>{report.generated}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <CheckCircle className="w-3 h-3 sv-text-safe-green" />
                            <span>{report.compliance}% compliance</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <AlertTriangle className="w-3 h-3 sv-text-alert-red" />
                            <span>{report.violations} violations</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3 sv-text-electric-blue" />
                            <span>{report.workers} workers</span>
                          </div>
                        </div>
                      </div>
                      <div className="ml-4">
                        <Button size="sm" className="sv-bg-dark hover:bg-sv-dark-bg border-sv-border-custom">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Violation Trends */}
          <div>
            <Card className="sv-bg-card border-sv-border-custom mb-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 sv-text-electric-blue" />
                  <span>7-Day Trend</span>
                </CardTitle>
                <CardDescription>Daily violation and compliance trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {violationTrends.map((day, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-300">{day.day}</span>
                        <span className="text-white">{day.violations} violations</span>
                      </div>
                      <Progress value={day.compliance} className="h-2 sv-bg-dark" />
                      <div className="text-xs text-gray-400 text-right">{day.compliance}%</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Violation Types */}
            <Card className="sv-bg-card border-sv-border-custom">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <PieChart className="w-5 h-5 sv-text-electric-blue" />
                  <span>Violation Types</span>
                </CardTitle>
                <CardDescription>Distribution of safety violations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {violationTypes.map((violation, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-300">{violation.type.replace(/_/g, ' ')}</span>
                        <span className="text-sm font-medium text-white">{violation.count}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Progress value={violation.percentage} className="flex-1 h-2 sv-bg-dark" />
                        <span className={`text-xs font-medium ${violation.color}`}>{violation.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  )
}