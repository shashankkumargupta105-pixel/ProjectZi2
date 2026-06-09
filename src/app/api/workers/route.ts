import { NextResponse } from 'next/server'

// Mock data for workers
const mockWorkers = [
  {
    id: 'W001',
    name: 'John Doe',
    position: 'Welder',
    zone: 'Zone A',
    status: 'active',
    compliance: 94,
    violations: 2,
    lastActive: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    hireDate: '2023-01-15',
    certifications: ['Welding Certification', 'Safety Training'],
    avatar: 'JD',
    contact: {
      email: 'john.doe@company.com',
      phone: '+1-555-0101'
    }
  },
  {
    id: 'W002',
    name: 'Jane Smith',
    position: 'Electrician',
    zone: 'Zone B',
    status: 'active',
    compliance: 87,
    violations: 5,
    lastActive: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    hireDate: '2023-03-20',
    certifications: ['Electrical Certification', 'Safety Training'],
    avatar: 'JS',
    contact: {
      email: 'jane.smith@company.com',
      phone: '+1-555-0102'
    }
  },
  {
    id: 'W003',
    name: 'Mike Johnson',
    position: 'Mechanic',
    zone: 'Zone C',
    status: 'break',
    compliance: 92,
    violations: 3,
    lastActive: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    hireDate: '2022-11-10',
    certifications: ['Mechanical Certification', 'Safety Training', 'Forklift Operation'],
    avatar: 'MJ',
    contact: {
      email: 'mike.johnson@company.com',
      phone: '+1-555-0103'
    }
  },
  {
    id: 'W004',
    name: 'Sarah Wilson',
    position: 'Supervisor',
    zone: 'Zone A',
    status: 'active',
    compliance: 98,
    violations: 1,
    lastActive: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
    hireDate: '2021-06-05',
    certifications: ['Supervisor Certification', 'Safety Training', 'First Aid'],
    avatar: 'SW',
    contact: {
      email: 'sarah.wilson@company.com',
      phone: '+1-555-0104'
    }
  },
  {
    id: 'W005',
    name: 'David Brown',
    position: 'Operator',
    zone: 'Zone D',
    status: 'offline',
    compliance: 85,
    violations: 7,
    lastActive: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    hireDate: '2023-08-12',
    certifications: ['Equipment Operation', 'Safety Training'],
    avatar: 'DB',
    contact: {
      email: 'david.brown@company.com',
      phone: '+1-555-0105'
    }
  }
]

const zones = [
  { name: 'Zone A', workers: 45, compliance: 94, violations: 12 },
  { name: 'Zone B', workers: 38, compliance: 89, violations: 18 },
  { name: 'Zone C', workers: 42, compliance: 91, violations: 15 },
  { name: 'Zone D', workers: 31, compliance: 87, violations: 22 }
]

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status') || 'all'
    const zone = searchParams.get('zone') || 'all'
    const search = searchParams.get('search') || ''

    // Filter workers based on query parameters
    let filteredWorkers = mockWorkers

    if (status !== 'all') {
      filteredWorkers = filteredWorkers.filter(w => w.status === status)
    }

    if (zone !== 'all') {
      filteredWorkers = filteredWorkers.filter(w => w.zone === zone)
    }

    if (search) {
      filteredWorkers = filteredWorkers.filter(w => 
        w.name.toLowerCase().includes(search.toLowerCase()) ||
        w.position.toLowerCase().includes(search.toLowerCase()) ||
        w.zone.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedWorkers = filteredWorkers.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: {
        workers: paginatedWorkers,
        pagination: {
          current: page,
          total: Math.ceil(filteredWorkers.length / limit),
          count: filteredWorkers.length,
          limit: limit
        },
        filters: { status, zone, search }
      },
      zones,
      summary: {
        totalWorkers: mockWorkers.length,
        activeWorkers: mockWorkers.filter(w => w.status === 'active').length,
        avgCompliance: Math.round(mockWorkers.reduce((sum, w) => sum + w.compliance, 0) / mockWorkers.length),
        totalViolations: mockWorkers.reduce((sum, w) => sum + w.violations, 0)
      },
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch workers data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Create new worker
    const newWorker = {
      id: `W${String(mockWorkers.length + 1).padStart(3, '0')}`,
      name: body.name,
      position: body.position,
      zone: body.zone,
      status: 'active',
      compliance: 100,
      violations: 0,
      lastActive: new Date().toISOString(),
      hireDate: body.hireDate || new Date().toISOString().split('T')[0],
      certifications: body.certifications || [],
      avatar: body.name.split(' ').map(n => n[0]).join('').toUpperCase(),
      contact: {
        email: body.email || '',
        phone: body.phone || ''
      }
    }

    mockWorkers.push(newWorker)

    return NextResponse.json({
      success: true,
      data: newWorker,
      message: 'Worker created successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create worker',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}