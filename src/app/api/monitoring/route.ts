import { NextResponse } from 'next/server'

// Mock data for cameras
const mockCameras = [
  {
    id: 'CAM-001',
    name: 'Main Entrance',
    zone: 'Zone A',
    status: 'online',
    location: 'Main Entrance - North Side',
    lastSeen: new Date(Date.now() - 30 * 1000).toISOString(),
    resolution: '1920x1080',
    fps: 30,
    recording: true,
    violations: 3,
    health: 'excellent'
  },
  {
    id: 'CAM-002',
    name: 'Production Line A',
    zone: 'Zone A',
    status: 'online',
    location: 'Production Line A - Station 1',
    lastSeen: new Date(Date.now() - 15 * 1000).toISOString(),
    resolution: '1920x1080',
    fps: 25,
    recording: true,
    violations: 7,
    health: 'good'
  },
  {
    id: 'CAM-003',
    name: 'Welding Area',
    zone: 'Zone B',
    status: 'online',
    location: 'Welding Area - Bay 2',
    lastSeen: new Date(Date.now() - 45 * 1000).toISOString(),
    resolution: '1920x1080',
    fps: 30,
    recording: true,
    violations: 12,
    health: 'good'
  },
  {
    id: 'CAM-004',
    name: 'Loading Dock',
    zone: 'Zone B',
    status: 'offline',
    location: 'Loading Dock - East Side',
    lastSeen: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    resolution: '1920x1080',
    fps: 0,
    recording: false,
    violations: 0,
    health: 'offline',
    error: 'Network connectivity lost'
  },
  {
    id: 'CAM-005',
    name: 'Maintenance Bay',
    zone: 'Zone C',
    status: 'online',
    location: 'Maintenance Bay - North Wall',
    lastSeen: new Date(Date.now() - 20 * 1000).toISOString(),
    resolution: '1920x1080',
    fps: 30,
    recording: true,
    violations: 2,
    health: 'excellent'
  },
  {
    id: 'CAM-006',
    name: 'Storage Area',
    zone: 'Zone C',
    status: 'warning',
    location: 'Storage Area - West Wing',
    lastSeen: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    resolution: '1280x720',
    fps: 15,
    recording: true,
    violations: 4,
    health: 'warning',
    error: 'Low frame rate detected'
  },
  {
    id: 'CAM-007',
    name: 'Quality Control',
    zone: 'Zone D',
    status: 'online',
    location: 'Quality Control - Station 3',
    lastSeen: new Date(Date.now() - 10 * 1000).toISOString(),
    resolution: '1920x1080',
    fps: 30,
    recording: true,
    violations: 1,
    health: 'excellent'
  },
  {
    id: 'CAM-008',
    name: 'Emergency Exit',
    zone: 'Zone D',
    status: 'online',
    location: 'Emergency Exit - South Side',
    lastSeen: new Date(Date.now() - 25 * 1000).toISOString(),
    resolution: '1920x1080',
    fps: 30,
    recording: true,
    violations: 0,
    health: 'excellent'
  }
]

const monitoringStats = {
  totalCameras: mockCameras.length,
  onlineCameras: mockCameras.filter(c => c.status === 'online').length,
  offlineCameras: mockCameras.filter(c => c.status === 'offline').length,
  warningCameras: mockCameras.filter(c => c.status === 'warning').length,
  totalViolations: mockCameras.reduce((sum, c) => sum + c.violations, 0),
  avgHealth: 'good',
  uptime: 96.5
}

const liveFeeds = [
  {
    cameraId: 'CAM-001',
    url: '/api/monitoring/feed/CAM-001',
    thumbnailUrl: '/api/monitoring/thumbnail/CAM-001',
    isActive: true,
    viewers: 3
  },
  {
    cameraId: 'CAM-002',
    url: '/api/monitoring/feed/CAM-002',
    thumbnailUrl: '/api/monitoring/thumbnail/CAM-002',
    isActive: true,
    viewers: 5
  },
  {
    cameraId: 'CAM-003',
    url: '/api/monitoring/feed/CAM-003',
    thumbnailUrl: '/api/monitoring/thumbnail/CAM-003',
    isActive: true,
    viewers: 2
  },
  {
    cameraId: 'CAM-005',
    url: '/api/monitoring/feed/CAM-005',
    thumbnailUrl: '/api/monitoring/thumbnail/CAM-005',
    isActive: true,
    viewers: 1
  },
  {
    cameraId: 'CAM-007',
    url: '/api/monitoring/feed/CAM-007',
    thumbnailUrl: '/api/monitoring/thumbnail/CAM-007',
    isActive: true,
    viewers: 4
  },
  {
    cameraId: 'CAM-008',
    url: '/api/monitoring/feed/CAM-008',
    thumbnailUrl: '/api/monitoring/thumbnail/CAM-008',
    isActive: true,
    viewers: 2
  }
]

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const zone = searchParams.get('zone') || 'all'
    const status = searchParams.get('status') || 'all'
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')

    // Filter cameras based on query parameters
    let filteredCameras = mockCameras

    if (zone !== 'all') {
      filteredCameras = filteredCameras.filter(c => c.zone === zone)
    }

    if (status !== 'all') {
      filteredCameras = filteredCameras.filter(c => c.status === status)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedCameras = filteredCameras.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: {
        cameras: paginatedCameras,
        liveFeeds,
        pagination: {
          current: page,
          total: Math.ceil(filteredCameras.length / limit),
          count: filteredCameras.length,
          limit: limit
        },
        filters: { zone, status }
      },
      stats: monitoringStats,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch monitoring data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Create new camera
    const newCamera = {
      id: `CAM-${String(mockCameras.length + 1).padStart(3, '0')}`,
      name: body.name,
      zone: body.zone,
      status: 'online',
      location: body.location,
      lastSeen: new Date().toISOString(),
      resolution: body.resolution || '1920x1080',
      fps: body.fps || 30,
      recording: true,
      violations: 0,
      health: 'excellent'
    }

    mockCameras.push(newCamera)

    return NextResponse.json({
      success: true,
      data: newCamera,
      message: 'Camera added successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to add camera',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// Simulate real-time camera status updates
export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { cameraId, action, params } = body

    const camera = mockCameras.find(c => c.id === cameraId)
    if (!camera) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Camera not found',
          message: `Camera with ID ${cameraId} not found`
        },
        { status: 404 }
      )
    }

    if (action === 'update_status') {
      camera.status = params.status || camera.status
      camera.lastSeen = new Date().toISOString()
      if (params.error) {
        camera.error = params.error
      }
    } else if (action === 'update_recording') {
      camera.recording = params.recording
    }

    return NextResponse.json({
      success: true,
      data: camera,
      message: `Camera ${cameraId} updated successfully`
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update camera',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}