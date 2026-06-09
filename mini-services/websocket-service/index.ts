import { createServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'
import express from 'express'
import cors from 'cors'

const app = express()
const httpServer = createServer(app)

// Enable CORS for all routes
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST']
}))

const io = new SocketIOServer(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
})

// Store connected clients
const connectedClients = new Set()

// Mock real-time data generators
let violationCount = 87
let alertCount = 3
let complianceScore = 94

// Simulate real-time events
const generateRandomEvent = () => {
  const events = [
    {
      type: 'violation',
      data: {
        id: `V${Date.now()}`,
        worker: `Worker ${Math.floor(Math.random() * 100)}`,
        type: ['HELMET_MISSING', 'NO_SAFETY_VEST', 'UNSAFE_BEHAVIOR'][Math.floor(Math.random() * 3)],
        zone: ['Zone A', 'Zone B', 'Zone C', 'Zone D'][Math.floor(Math.random() * 4)],
        severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
        timestamp: new Date().toISOString()
      }
    },
    {
      type: 'alert',
      data: {
        id: `A${Date.now()}`,
        type: ['CRITICAL', 'WARNING', 'INFO'][Math.floor(Math.random() * 3)],
        message: ['Multiple violations detected', 'Camera offline', 'System update available'][Math.floor(Math.random() * 3)],
        zone: ['Zone A', 'Zone B', 'Zone C', 'Zone D'][Math.floor(Math.random() * 4)],
        timestamp: new Date().toISOString()
      }
    },
    {
      type: 'status_update',
      data: {
        camerasOnline: 24 + Math.floor(Math.random() * 4),
        workersActive: 140 + Math.floor(Math.random() * 20),
        compliance: 90 + Math.floor(Math.random() * 8),
        timestamp: new Date().toISOString()
      }
    }
  ]

  return events[Math.floor(Math.random() * events.length)]
}

// Send periodic updates to all connected clients
setInterval(() => {
  const event = generateRandomEvent()
  
  // Update counters
  if (event.type === 'violation') {
    violationCount++
  } else if (event.type === 'alert') {
    alertCount++
  } else if (event.type === 'status_update') {
    complianceScore = event.data.compliance
  }

  // Add timestamp
  event.timestamp = new Date().toISOString()

  // Broadcast to all clients
  io.emit('realtime_update', event)

  console.log(`Broadcasting ${event.type} update to ${connectedClients.size} clients`)
}, 5000) // Send update every 5 seconds

// Handle WebSocket connections
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`)
  connectedClients.add(socket.id)

  // Send initial data to new client
  socket.emit('initial_data', {
    violationCount,
    alertCount,
    complianceScore,
    timestamp: new Date().toISOString()
  })

  // Send connection confirmation
  socket.emit('connected', {
    message: 'Connected to SafeVision AI Real-time Service',
    clientId: socket.id,
    timestamp: new Date().toISOString()
  })

  // Handle client disconnect
  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`)
    connectedClients.delete(socket.id)
  })

  // Handle client requests for specific data
  socket.on('request_update', (data) => {
    console.log(`Received update request from ${socket.id}:`, data)
    
    switch (data.type) {
      case 'violations':
        socket.emit('violation_update', {
          count: violationCount,
          recent: generateRandomEvent()
        })
        break
      case 'alerts':
        socket.emit('alert_update', {
          count: alertCount,
          recent: generateRandomEvent()
        })
        break
      case 'status':
        socket.emit('status_update', {
          compliance: complianceScore,
          camerasOnline: 24 + Math.floor(Math.random() * 4),
          workersActive: 140 + Math.floor(Math.random() * 20)
        })
        break
    }
  })
})

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    connectedClients: connectedClients.size,
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
})

// Get current stats endpoint
app.get('/stats', (req, res) => {
  res.json({
    connectedClients: connectedClients.size,
    violationCount,
    alertCount,
    complianceScore,
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
})

const PORT = 3003

httpServer.listen(PORT, () => {
  console.log(`🚀 SafeVision AI WebSocket Service running on port ${PORT}`)
  console.log(`📡 Real-time updates will be sent to connected clients every 5 seconds`)
  console.log(`🔗 Health check available at: http://localhost:${PORT}/health`)
  console.log(`📊 Stats available at: http://localhost:${PORT}/stats`)
})