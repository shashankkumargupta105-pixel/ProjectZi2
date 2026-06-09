import { NextResponse } from 'next/server'

// Mock data for alerts
const mockAlerts = [
  {
    id: 'A001',
    type: 'CRITICAL',
    severity: 'high',
    message: 'Multiple violations detected in Zone A',
    description: '5 safety violations detected in Zone A within the last 10 minutes requiring immediate attention',
    timestamp: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
    read: false,
    resolved: false,
    zone: 'Zone A',
    camera: 'Camera-01',
    actions: [
      { type: 'notification', sent: true },
      { type: 'email', sent: true },
      { type: 'sms', sent: false }
    ]
  },
  {
    id: 'A002',
    type: 'WARNING',
    severity: 'medium',
    message: 'Camera-05 offline for 15 minutes',
    description: 'Camera-05 has been offline for 15 minutes. Please check camera connectivity.',
    timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    read: false,
    resolved: false,
    zone: 'Zone B',
    camera: 'Camera-05',
    actions: [
      { type: 'notification', sent: true },
      { type: 'email', sent: true }
    ]
  },
  {
    id: 'A003',
    type: 'INFO',
    severity: 'low',
    message: 'Daily compliance report generated',
    description: 'Daily compliance report has been successfully generated and is available for download.',
    timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    read: true,
    resolved: true,
    zone: 'System',
    camera: 'System',
    actions: [
      { type: 'notification', sent: true },
      { type: 'email', sent: true }
    ]
  },
  {
    id: 'A004',
    type: 'CRITICAL',
    severity: 'high',
    message: 'Worker down in Zone C',
    description: 'Worker appears to be down/unconscious in Zone C. Emergency response required.',
    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    read: false,
    resolved: false,
    zone: 'Zone C',
    camera: 'Camera-08',
    actions: [
      { type: 'notification', sent: true },
      { type: 'email', sent: true },
      { type: 'sms', sent: true },
      { type: 'emergency', triggered: true }
    ]
  }
]

const alertStats = {
  total: 156,
  critical: 12,
  warning: 45,
  info: 99,
  unread: 8,
  resolved: 148,
  byType: {
    VIOLATION: 89,
    CAMERA_OFFLINE: 34,
    SYSTEM: 23,
    EMERGENCY: 10
  },
  byZone: {
    'Zone A': 42,
    'Zone B': 38,
    'Zone C': 35,
    'Zone D': 41
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const type = searchParams.get('type') || 'all'
    const severity = searchParams.get('severity') || 'all'
    const status = searchParams.get('status') || 'all'
    const zone = searchParams.get('zone') || 'all'

    // Filter alerts based on query parameters
    let filteredAlerts = mockAlerts

    if (type !== 'all') {
      filteredAlerts = filteredAlerts.filter(a => a.type === type)
    }

    if (severity !== 'all') {
      filteredAlerts = filteredAlerts.filter(a => a.severity === severity)
    }

    if (status !== 'all') {
      if (status === 'unread') {
        filteredAlerts = filteredAlerts.filter(a => !a.read)
      } else if (status === 'resolved') {
        filteredAlerts = filteredAlerts.filter(a => a.resolved)
      }
    }

    if (zone !== 'all') {
      filteredAlerts = filteredAlerts.filter(a => a.zone === zone)
    }

    // Sort by timestamp (newest first)
    filteredAlerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedAlerts = filteredAlerts.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: {
        alerts: paginatedAlerts,
        pagination: {
          current: page,
          total: Math.ceil(filteredAlerts.length / limit),
          count: filteredAlerts.length,
          limit: limit
        },
        filters: { type, severity, status, zone }
      },
      stats: alertStats,
      summary: {
        totalAlerts: mockAlerts.length,
        unreadAlerts: mockAlerts.filter(a => !a.read).length,
        resolvedAlerts: mockAlerts.filter(a => a.resolved).length,
        criticalAlerts: mockAlerts.filter(a => a.type === 'CRITICAL').length
      },
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch alerts data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Create new alert
    const newAlert = {
      id: `A${String(mockAlerts.length + 1).padStart(3, '0')}`,
      type: body.type,
      severity: body.severity,
      message: body.message,
      description: body.description,
      timestamp: new Date().toISOString(),
      read: false,
      resolved: false,
      zone: body.zone || 'System',
      camera: body.camera || 'System',
      actions: body.actions || []
    }

    mockAlerts.unshift(newAlert)

    return NextResponse.json({
      success: true,
      data: newAlert,
      message: 'Alert created successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create alert',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { alertId, action } = body

    const alert = mockAlerts.find(a => a.id === alertId)
    if (!alert) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Alert not found',
          message: `Alert with ID ${alertId} not found`
        },
        { status: 404 }
      )
    }

    if (action === 'mark_read') {
      alert.read = true
    } else if (action === 'resolve') {
      alert.resolved = true
      alert.read = true
    } else if (action === 'reopen') {
      alert.resolved = false
    }

    return NextResponse.json({
      success: true,
      data: alert,
      message: `Alert ${action} successfully`
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update alert',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}