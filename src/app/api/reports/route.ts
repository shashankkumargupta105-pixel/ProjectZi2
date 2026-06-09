import { NextResponse } from 'next/server'

// Mock data for reports
const mockReports = [
  {
    id: 'R001',
    title: 'Weekly Compliance Report',
    type: 'weekly',
    period: 'Dec 18-24, 2024',
    generated: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    compliance: 94,
    violations: 12,
    workers: 156,
    status: 'completed',
    downloadUrl: '/api/reports/download/R001',
    zones: [
      { name: 'Zone A', compliance: 94, violations: 12 },
      { name: 'Zone B', compliance: 89, violations: 18 },
      { name: 'Zone C', compliance: 91, violations: 15 },
      { name: 'Zone D', compliance: 87, violations: 22 }
    ]
  },
  {
    id: 'R002',
    title: 'Monthly Safety Analysis',
    type: 'monthly',
    period: 'December 2024',
    generated: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    compliance: 91,
    violations: 45,
    workers: 162,
    status: 'completed',
    downloadUrl: '/api/reports/download/R002',
    zones: [
      { name: 'Zone A', compliance: 92, violations: 48 },
      { name: 'Zone B', compliance: 88, violations: 52 },
      { name: 'Zone C', compliance: 90, violations: 45 },
      { name: 'Zone D', compliance: 85, violations: 58 }
    ]
  },
  {
    id: 'R003',
    title: 'Zone A Safety Report',
    type: 'zone',
    period: 'Dec 18-24, 2024',
    generated: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    compliance: 88,
    violations: 18,
    workers: 45,
    status: 'processing',
    downloadUrl: '/api/reports/download/R003',
    zones: [
      { name: 'Zone A', compliance: 88, violations: 18 }
    ]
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

const complianceStats = {
  overall: 94,
  weekly: 94,
  monthly: 91,
  byZone: {
    'Zone A': 94,
    'Zone B': 89,
    'Zone C': 91,
    'Zone D': 87
  },
  trend: {
    current: 94,
    previous: 91,
    change: '+3%',
    direction: 'up'
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'all'
    const period = searchParams.get('period') || 'weekly'
    const status = searchParams.get('status') || 'all'

    // Filter reports based on query parameters
    let filteredReports = mockReports

    if (type !== 'all') {
      filteredReports = filteredReports.filter(r => r.type === type)
    }

    if (status !== 'all') {
      filteredReports = filteredReports.filter(r => r.status === status)
    }

    return NextResponse.json({
      success: true,
      data: {
        reports: filteredReports,
        filters: { type, period, status }
      },
      analytics: {
        complianceStats,
        violationTrends,
        violationTypes
      },
      summary: {
        totalReports: mockReports.length,
        completedReports: mockReports.filter(r => r.status === 'completed').length,
        processingReports: mockReports.filter(r => r.status === 'processing').length,
        avgCompliance: Math.round(mockReports.reduce((sum, r) => sum + r.compliance, 0) / mockReports.length)
      },
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch reports data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Create new report
    const newReport = {
      id: `R${String(mockReports.length + 1).padStart(3, '0')}`,
      title: body.title,
      type: body.type,
      period: body.period,
      generated: new Date().toISOString(),
      compliance: body.compliance || 0,
      violations: body.violations || 0,
      workers: body.workers || 0,
      status: 'processing',
      downloadUrl: `/api/reports/download/${String(mockReports.length + 1).padStart(3, '0')}`,
      zones: body.zones || []
    }

    mockReports.unshift(newReport)

    // Simulate report generation
    setTimeout(() => {
      newReport.status = 'completed'
      newReport.downloadUrl = `/api/reports/download/${newReport.id}`
    }, 5000)

    return NextResponse.json({
      success: true,
      data: newReport,
      message: 'Report generation started'
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to generate report',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}