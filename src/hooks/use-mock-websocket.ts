'use client'

import { useEffect, useRef, useState } from 'react'

interface WebSocketData {
  violationCount: number
  alertCount: number
  complianceScore: number
  timestamp: string
}

interface RealtimeEvent {
  type: 'violation' | 'alert' | 'status_update'
  data: any
  timestamp: string
}

export const useMockWebSocket = () => {
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<WebSocketData | null>(null)
  const [realtimeEvents, setRealtimeEvents] = useState<RealtimeEvent[]>([])

  // Simulate WebSocket connection
  useEffect(() => {
    // Simulate connection delay
    const connectionTimer = setTimeout(() => {
      setIsConnected(true)
      setLastUpdate({
        violationCount: 87,
        alertCount: 3,
        complianceScore: 94,
        timestamp: new Date().toISOString()
      })
    }, 1000)

    // Generate mock real-time events
    const eventInterval = setInterval(() => {
      if (isConnected) {
        const events: RealtimeEvent[] = [
          {
            type: 'violation',
            data: {
              id: `V${Date.now()}`,
              worker: `Worker ${Math.floor(Math.random() * 100)}`,
              type: ['HELMET_MISSING', 'NO_SAFETY_VEST', 'UNSAFE_BEHAVIOR'][Math.floor(Math.random() * 3)],
              zone: ['Zone A', 'Zone B', 'Zone C', 'Zone D'][Math.floor(Math.random() * 4)],
              severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
              timestamp: new Date().toISOString()
            },
            timestamp: new Date().toISOString()
          },
          {
            type: 'alert',
            data: {
              id: `A${Date.now()}`,
              type: ['CRITICAL', 'WARNING', 'INFO'][Math.floor(Math.random() * 3)],
              message: ['Multiple violations detected', 'Camera offline', 'System update available'][Math.floor(Math.random() * 3)],
              zone: ['Zone A', 'Zone B', 'Zone C', 'Zone D'][Math.floor(Math.random() * 4)],
              timestamp: new Date().toISOString()
            },
            timestamp: new Date().toISOString()
          },
          {
            type: 'status_update',
            data: {
              camerasOnline: 24 + Math.floor(Math.random() * 4),
              workersActive: 140 + Math.floor(Math.random() * 20),
              compliance: 90 + Math.floor(Math.random() * 8),
              timestamp: new Date().toISOString()
            },
            timestamp: new Date().toISOString()
          }
        ]

        // Add random event
        const randomEvent = events[Math.floor(Math.random() * events.length)]
        setRealtimeEvents(prev => [randomEvent, ...prev.slice(0, 9)])
        
        // Update last data if it's a status update
        if (randomEvent.type === 'status_update') {
          setLastUpdate({
            violationCount: randomEvent.data.violationsCount || lastUpdate?.violationCount || 0,
            alertCount: randomEvent.data.alertCount || lastUpdate?.alertCount || 0,
            complianceScore: randomEvent.data.compliance || lastUpdate?.complianceScore || 0,
            timestamp: randomEvent.timestamp
          })
        }
      }
    }, 5000) // Update every 5 seconds

    return () => {
      clearTimeout(connectionTimer)
      clearInterval(eventInterval)
    }
  }, [isConnected, lastUpdate])

  const requestUpdate = (type: 'violations' | 'alerts' | 'status') => {
    // Simulate update request
    console.log(`Requesting update for: ${type}`)
  }

  const markAlertAsRead = (alertId: string) => {
    console.log('Marking alert as read:', alertId)
  }

  const resolveAlert = (alertId: string) => {
    console.log('Resolving alert:', alertId)
  }

  return {
    isConnected,
    lastUpdate,
    realtimeEvents,
    requestUpdate,
    markAlertAsRead,
    resolveAlert
  }
}