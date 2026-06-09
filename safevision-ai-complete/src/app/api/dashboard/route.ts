import { NextResponse } from 'next/server'

// Mock data for dashboard API
const mockDashboardData = {
  complianceStats: [
    {
      title: 'Overall Compliance',
      value: '94%',
      change: '+2.5%',
      trend: 'up',
      progress: 94,
      icon: 'CheckCircle'
    },
    {
      title: 'Active Workers',
      value: '156',
      change: '+12',
      trend: 'up',
      progress: 78,
      icon: 'Users'
    },
    {
      title: 'Cameras Online',
      value: '24/28',
      change: '4 offline',
      trend: 'down',
      progress: 86,
      icon: 'Camera'
    },
    {
      title: 'Violations Today',
      value: '8',
      change: '-3',
      trend: 'down',
      progress: 25,
      icon: 'AlertTriangle'
    }
  ],
  recentViolations: [
    {
      id: '1',
      worker: 'John Doe',
      type: 'HELMET_MISSING',
      camera: 'Camera-01',
      time: '2 minutes ago',
      severity: 'high',
      zone: 'Zone A',
      timestamp: new Date().toISOString()
    },
    {
      id: '2',
      worker: 'Jane Smith',
      type: 'NO_SAFETY_VEST',
      camera: 'Camera-03',
      time: '5 minutes ago',
      severity: 'medium',
      zone: 'Zone B',
      timestamp: new Date().toISOString()
    },
    {
      id: '3',
      worker: 'Mike Johnson',
      type: 'UNSAFE_BEHAVIOR',
      camera: 'Camera-07',
      time: '12 minutes ago',
      severity: 'low',
      zone: 'Zone C',
      timestamp: new Date().toISOString()
    }
  ],
  alerts: [
    {
      id: '1',
      type: 'CRITICAL',
      message: 'Multiple violations detected in Zone A',
      time: '1 minute ago',
      read: false,
      timestamp: new Date().toISOString()
    },
    {
      id: '2',
      type: 'WARNING',
      message: 'Camera-05 offline for 15 minutes',
      time: '8 minutes ago',
      read: false,
      timestamp: new Date().toISOString()
    },
    {
      id: '3',
      type: 'INFO',
      message: 'Daily compliance report generated',
      time: '1 hour ago',
      read: true,
      timestamp: new Date().toISOString()
    }
  ],
  summary: {
    totalWorkers: 156,
    activeWorkers: 142,
    totalViolations: 87,
    resolvedViolations: 73,
    overallCompliance: 94,
    camerasOnline: 24,
    camerasTotal: 28
  }
}

export async function GET() {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100))
    
    return NextResponse.json({
      success: true,
      data: mockDashboardData,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch dashboard data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}