import { NextResponse } from 'next/server'

// Mock data for violations
const mockViolations = [
  {
    id: '1',
    workerId: 'W001',
    workerName: 'John Doe',
    type: 'HELMET_MISSING',
    severity: 'high',
    zone: 'Zone A',
    camera: 'Camera-01',
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    status: 'active',
    resolved: false,
    imageUrl: '/api/placeholder/300/200',
    description: 'Worker not wearing required helmet in designated work area'
  },
  {
    id: '2',
    workerId: 'W002',
    workerName: 'Jane Smith',
    type: 'NO_SAFETY_VEST',
    severity: 'medium',
    zone: 'Zone B',
    camera: 'Camera-03',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    status: 'active',
    resolved: false,
    imageUrl: '/api/placeholder/300/200',
    description: 'Missing safety vest in high-traffic area'
  },
  {
    id: '3',
    workerId: 'W003',
    workerName: 'Mike Johnson',
    type: 'UNSAFE_BEHAVIOR',
    severity: 'low',
    zone: 'Zone C',
    camera: 'Camera-07',
    timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    status: 'active',
    resolved: false,
    imageUrl: '/api/placeholder/300/200',
    description: 'Worker operating outside designated safety zone'
  },
  {
    id: '4',
    workerId: 'W004',
    workerName: 'Sarah Wilson',
    type: 'PROXIMITY_WARNING',
    severity: 'medium',
    zone: 'Zone A',
    camera: 'Camera-02',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    status: 'resolved',
    resolved: true,
    resolvedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    imageUrl: '/api/placeholder/300/200',
    description: 'Workers too close to heavy machinery'
  },
  {
    id: '5',
    workerId: 'W005',
    workerName: 'David Brown',
    type: 'FALL_PROTECTION',
    severity: 'high',
    zone: 'Zone D',
    camera: 'Camera-09',
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    status: 'active',
    resolved: false,
    imageUrl: '/api/placeholder/300/200',
    description: 'Missing fall protection equipment at height'
  }
]

const violationStats = {
  total: 156,
  active: 8,
  resolved: 148,
  byType: {
    HELMET_MISSING: 45,
    NO_SAFETY_VEST: 32,
    UNSAFE_BEHAVIOR: 28,
    PROXIMITY_WARNING: 22,
    FALL_PROTECTION: 18,
    OTHER: 11
  },
  bySeverity: {
    high: 67,
    medium: 52,
    low: 37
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
    const status = searchParams.get('status') || 'all'
    const zone = searchParams.get('zone') || 'all'
    const severity = searchParams.get('severity') || 'all'
    const type = searchParams.get('type') || 'all'

    // Filter violations based on query parameters
    let filteredViolations = mockViolations

    if (status !== 'all') {
      filteredViolations = filteredViolations.filter(v => v.status === status)
    }

    if (zone !== 'all') {
      filteredViolations = filteredViolations.filter(v => v.zone === zone)
    }

    if (severity !== 'all') {
      filteredViolations = filteredViolations.filter(v => v.severity === severity)
    }

    if (type !== 'all') {
      filteredViolations = filteredViolations.filter(v => v.type === type)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedViolations = filteredViolations.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: {
        violations: paginatedViolations,
        pagination: {
          current: page,
          total: Math.ceil(filteredViolations.length / limit),
          count: filteredViolations.length,
          limit: limit
        },
        filters: { status, zone, severity, type }
      },
      stats: violationStats,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch violations data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Create new violation
    const newViolation = {
      id: `V${Date.now()}`,
      workerId: body.workerId,
      workerName: body.workerName,
      type: body.type,
      severity: body.severity,
      zone: body.zone,
      camera: body.camera,
      timestamp: new Date().toISOString(),
      status: 'active',
      resolved: false,
      imageUrl: body.imageUrl || '/api/placeholder/300/200',
      description: body.description || ''
    }

    mockViolations.unshift(newViolation)

    return NextResponse.json({
      success: true,
      data: newViolation,
      message: 'Violation created successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create violation',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}