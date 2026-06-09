'use client'

import { useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'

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

export const useWebSocket = () => {
  const socketRef = useRef<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<WebSocketData | null>(null)
  const [realtimeEvents, setRealtimeEvents] = useState<RealtimeEvent[]>([])

  useEffect(() => {
    // Connect to WebSocket service
    socketRef.current = io('/?XTransformPort=3003', {
      transports: ['websocket'],
      timeout: 5000,
    })

    socketRef.current.on('connect', () => {
      console.log('Connected to WebSocket service')
      setIsConnected(true)
    })

    socketRef.current.on('initial_data', (data: WebSocketData) => {
      setLastUpdate(data)
      console.log('Initial data received:', data)
    })

    socketRef.current.on('realtime_update', (event: RealtimeEvent) => {
      setRealtimeEvents(prev => [event, ...prev.slice(0, 9)]) // Keep last 10 events
      console.log('Real-time update received:', event)
      
      // Update last data if it's a status update
      if (event.type === 'status_update') {
        setLastUpdate({
          violationCount: event.data.violationsCount || lastUpdate?.violationCount || 0,
          alertCount: event.data.alertCount || lastUpdate?.alertCount || 0,
          complianceScore: event.data.compliance || lastUpdate?.complianceScore || 0,
          timestamp: event.timestamp
        })
      }
    })

    socketRef.current.on('connected', (data: any) => {
      console.log('Connection confirmed:', data)
    })

    socketRef.current.on('disconnect', () => {
      console.log('Disconnected from WebSocket service')
      setIsConnected(false)
    })

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect()
      }
    }
  }, [])

  const requestUpdate = (type: 'violations' | 'alerts' | 'status') => {
    if (socketRef.current && isConnected) {
      socketRef.current.emit('request_update', { type })
    }
  }

  const markAlertAsRead = (alertId: string) => {
    // This would typically be sent to the backend
    console.log('Marking alert as read:', alertId)
  }

  const resolveAlert = (alertId: string) => {
    // This would typically be sent to the backend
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