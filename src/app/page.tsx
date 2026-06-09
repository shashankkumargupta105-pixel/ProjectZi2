'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, Users, Camera, Zap, AlertTriangle, CheckCircle } from 'lucide-react'

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)

  const features = [
    {
      icon: Camera,
      title: 'Real-time Monitoring',
      description: 'AI-powered PPE detection with 99% accuracy and <200ms latency'
    },
    {
      icon: Shield,
      title: 'Worker Safety',
      description: 'Helmet detection, safety vest monitoring, and safety compliance tracking'
    },
    {
      icon: Users,
      title: 'Attendance Tracking',
      description: 'Automated worker check-in/check-out with presence heatmap'
    },
    {
      icon: Zap,
      title: 'Instant Alerts',
      description: 'Email and SMS notifications for safety violations and emergencies'
    },
    {
      icon: AlertTriangle,
      title: 'Violation Detection',
      description: 'Real-time violation logging with configurable thresholds'
    },
    {
      icon: CheckCircle,
      title: 'Compliance Reports',
      description: 'Daily, weekly, and monthly compliance score analytics'
    }
  ]

  const stats = [
    { label: 'Detection Accuracy', value: '99%', icon: CheckCircle },
    { label: 'Processing Latency', value: '<200ms', icon: Zap },
    { label: '24/7 Monitoring', value: 'Active', icon: Shield },
    { label: 'Cameras Supported', value: 'Unlimited', icon: Camera }
  ]

  const handleGetStarted = () => {
    setIsLoading(true)
    // Simulate navigation delay
    setTimeout(() => {
      setIsLoading(false)
      // Navigation will be handled by Next.js router
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sv-navy via-sv-dark-bg to-sv-navy">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            SafeVision <span className="sv-text-electric-blue">AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
            Edge-Based Industrial Worker Safety Monitoring System
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto">
            AI-powered computer vision detects PPE violations in real-time, ensuring workplace safety and regulatory compliance
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              onClick={handleGetStarted}
              className="bg-sv-electric-blue hover:bg-blue-600 text-black font-bold text-lg px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 sv-glow-electric-blue"
              disabled={isLoading}
            >
              {isLoading ? 'Loading...' : 'Get Started'}
            </Button>
            <Button 
              variant="outline" 
              className="border-sv-electric-blue text-sv-electric-blue hover:bg-sv-electric-blue/10 font-bold text-lg px-8 py-3 rounded-lg transition-all duration-300"
            >
              View Demo
            </Button>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="sv-bg-card border-sv-border-custom sv-glow-electric-blue/20">
              <CardContent className="p-6 text-center">
                <stat.icon className="w-12 h-12 mx-auto mb-4 sv-text-electric-blue" />
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Powerful Safety Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="sv-bg-card border-sv-border-custom hover:border-sv-electric-blue/50 transition-all duration-300">
                <CardContent className="p-6">
                  <feature.icon className="w-12 h-12 mb-4 sv-text-electric-blue" />
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-white mb-12">
            Built for Industrial Excellence
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="sv-bg-card border-sv-border-custom px-6 py-3 rounded-lg">
              <span className="text-sv-electric-blue font-bold">YOLOv8</span>
              <span className="text-gray-400 ml-2">AI Detection</span>
            </div>
            <div className="sv-bg-card border-sv-border-custom px-6 py-3 rounded-lg">
              <span className="text-sv-electric-blue font-bold">Edge Computing</span>
              <span className="text-gray-400 ml-2">Real-time Processing</span>
            </div>
            <div className="sv-bg-card border-sv-border-custom px-6 py-3 rounded-lg">
              <span className="text-sv-electric-blue font-bold">WebSocket</span>
              <span className="text-gray-400 ml-2">Live Updates</span>
            </div>
            <div className="sv-bg-card border-sv-border-custom px-6 py-3 rounded-lg">
              <span className="text-sv-electric-blue font-bold">Prisma</span>
              <span className="text-gray-400 ml-2">Database ORM</span>
            </div>
            <div className="sv-bg-card border-sv-border-custom px-6 py-3 rounded-lg">
              <span className="text-sv-electric-blue font-bold">Next.js</span>
              <span className="text-gray-400 ml-2">Full-stack Framework</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Safety Monitoring?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join hundreds of industrial facilities using SafeVision AI to prevent accidents and ensure compliance
          </p>
          <Button 
            onClick={handleGetStarted}
            className="bg-sv-electric-blue hover:bg-blue-600 text-black font-bold text-xl px-12 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 sv-glow-electric-blue"
            disabled={isLoading}
          >
            Start Your Free Trial
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="sv-bg-navy border-t border-sv-border-custom py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 SafeVision AI. All rights reserved. | Industrial Safety Monitoring System
          </p>
        </div>
      </footer>
    </div>
  )
}