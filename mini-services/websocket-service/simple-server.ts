import { createServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'

const httpServer = createServer()

const io = new SocketIOServer(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
})

// Store connected clients
const connectedClients = new Set()

// Handle WebSocket connections
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`)
  connectedClients.add(socket.id)

  // Send initial data to new client
  socket.emit('initial_data', {
    violationCount: 87,
    alertCount: 3,
    complianceScore: 94,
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
          count: 87,
          recent: {
            type: 'violation',
            data: {
              id: `V${Date.now()}`,
              worker: `Worker ${Math.floor(Math.random() * 100)}`,
              type: 'HELMET_MISSING',
              zone: 'Zone A',
              severity: 'medium',
              timestamp: new Date().toISOString()
            }
          }
        })
        break
      case 'alerts':
        socket.emit('alert_update', {
          count: 3,
          recent: {
            type: 'alert',
            data: {
              id: `A${Date.now()}`,
              type: 'WARNING',
              message: 'Camera offline',
              zone: 'Zone B',
              timestamp: new Date().toISOString()
            }
          }
        })
        break
      case 'status':
        socket.emit('status_update', {
          compliance: 94,
          camerasOnline: 24,
          workersActive: 156
        })
        break
    }
  })
})

// Health check endpoint
httpServer.on('request', (req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({
      status: 'healthy',
      connectedClients: connectedClients.size,
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    }))
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' })
    res.end('Not Found')
  }
})

const PORT = 3003

httpServer.listen(PORT, () => {
  console.log(`🚀 SafeVision AI WebSocket Service running on port ${PORT}`)
  console.log(`📡 Real-time updates will be sent to connected clients`)
  console.log(`🔗 Health check available at: http://localhost:${PORT}/health`)
})