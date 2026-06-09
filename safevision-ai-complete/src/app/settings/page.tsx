'use client'

import { useState } from 'react'
import Layout from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Settings, 
  Bell, 
  Shield, 
  Camera, 
  Users, 
  Globe,
  Database,
  Wifi,
  Monitor,
  Save,
  AlertTriangle,
  CheckCircle,
  Activity,
  Zap
} from 'lucide-react'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general')
  const [isLoading, setIsLoading] = useState(false)

  const tabs = [
    { id: 'general', name: 'General', icon: Settings },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'cameras', name: 'Cameras', icon: Camera },
    { id: 'users', name: 'Users', icon: Users },
    { id: 'integrations', name: 'Integrations', icon: Globe },
    { id: 'advanced', name: 'Advanced', icon: Monitor }
  ]

  const notificationSettings = [
    { id: 'email', name: 'Email Alerts', description: 'Receive violation notifications via email', enabled: true },
    { id: 'sms', name: 'SMS Alerts', description: 'Receive urgent violation alerts via SMS', enabled: false },
    { id: 'push', name: 'Push Notifications', description: 'Real-time app notifications', enabled: true },
    { id: 'webhook', name: 'Webhook', description: 'Send alerts to external systems', enabled: false }
  ]

  const securitySettings = [
    { id: '2fa', name: 'Two-Factor Authentication', description: 'Add extra security to your account', enabled: false },
    { id: 'session', name: 'Session Timeout', description: 'Auto-logout after 30 minutes of inactivity', value: '30 minutes' },
    { id: 'audit', name: 'Audit Logs', description: 'Keep track of all system changes', enabled: true },
    { id: 'ip', name: 'IP Restrictions', description: 'Restrict access to specific IP addresses', enabled: false }
  ]

  const cameraSettings = [
    { id: 'detection', name: 'AI Detection', description: 'Enable real-time violation detection', enabled: true },
    { id: 'recording', name: 'Continuous Recording', description: '24/7 video recording', enabled: true },
    { id: 'storage', name: 'Storage Duration', description: 'Keep recordings for 30 days', value: '30 days' },
    { id: 'quality', name: 'Video Quality', description: 'High definition recording', value: 'HD' }
  ]

  const integrationSettings = [
    { id: 'slack', name: 'Slack Integration', description: 'Send alerts to Slack channels', connected: true },
    { id: 'teams', name: 'Microsoft Teams', description: 'Connect to Teams workspace', connected: false },
    { id: 'api', name: 'API Access', description: 'Enable REST API for external systems', enabled: true },
    { id: 'webhook', name: 'Custom Webhook', description: 'Send data to custom endpoints', enabled: false }
  ]

  const handleSave = () => {
    setIsLoading(true)
    // Simulate save operation
    setTimeout(() => {
      setIsLoading(false)
      alert('Settings saved successfully!')
    }, 1000)
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-gray-400">Configure system settings and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sv-bg-card border-sv-border-custom">
              <CardContent className="p-4">
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-sv-electric-blue/20 text-sv-electric-blue border border-sv-electric-blue/30'
                          : 'text-gray-400 hover:text-white hover:bg-sv-dark-bg'
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                      <span className="font-medium">{tab.name}</span>
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* General Settings */}
            {activeTab === 'general' && (
              <Card className="sv-bg-card border-sv-border-custom mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="w-5 h-5 sv-text-electric-blue" />
                    <span>General Settings</span>
                  </CardTitle>
                  <CardDescription>Configure basic system preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">System Name</label>
                      <input
                        type="text"
                        defaultValue="SafeVision AI"
                        className="w-full px-4 py-2 bg-sv-dark border border-sv-border-custom rounded-lg text-white focus:outline-none focus:border-sv-electric-blue"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Timezone</label>
                      <select className="w-full px-4 py-2 bg-sv-dark border border-sv-border-custom rounded-lg text-white focus:outline-none focus:border-sv-electric-blue">
                        <option>UTC-5 (Eastern Time)</option>
                        <option>UTC-6 (Central Time)</option>
                        <option>UTC-7 (Mountain Time)</option>
                        <option>UTC-8 (Pacific Time)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Language</label>
                      <select className="w-full px-4 py-2 bg-sv-dark border border-sv-border-custom rounded-lg text-white focus:outline-none focus:border-sv-electric-blue">
                        <option>English</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Date Format</label>
                      <select className="w-full px-4 py-2 bg-sv-dark border border-sv-border-custom rounded-lg text-white focus:outline-none focus:border-sv-electric-blue">
                        <option>MM/DD/YYYY</option>
                        <option>DD/MM/YYYY</option>
                        <option>YYYY-MM-DD</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <Card className="sv-bg-card border-sv-border-custom mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="w-5 h-5 sv-text-electric-blue" />
                    <span>Notification Settings</span>
                  </CardTitle>
                  <CardDescription>Configure how and when you receive alerts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {notificationSettings.map((setting) => (
                    <div key={setting.id} className="flex items-center justify-between p-4 sv-bg-dark rounded-lg border border-sv-border-custom">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="font-medium text-white">{setting.name}</h3>
                          {setting.enabled && <CheckCircle className="w-4 h-4 sv-text-safe-green" />}
                        </div>
                        <p className="text-sm text-gray-400">{setting.description}</p>
                      </div>
                      <Button
                        variant={setting.enabled ? 'default' : 'outline'}
                        size="sm"
                        className={setting.enabled ? 'sv-bg-electric-blue' : 'border-sv-border-custom'}
                      >
                        {setting.enabled ? 'Enabled' : 'Disabled'}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <Card className="sv-bg-card border-sv-border-custom mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 sv-text-electric-blue" />
                    <span>Security Settings</span>
                  </CardTitle>
                  <CardDescription>Manage security and access controls</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {securitySettings.map((setting) => (
                    <div key={setting.id} className="flex items-center justify-between p-4 sv-bg-dark rounded-lg border border-sv-border-custom">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="font-medium text-white">{setting.name}</h3>
                          {setting.enabled && <CheckCircle className="w-4 h-4 sv-text-safe-green" />}
                        </div>
                        <p className="text-sm text-gray-400">{setting.description}</p>
                        {setting.value && (
                          <p className="text-xs text-gray-500 mt-1">Current: {setting.value}</p>
                        )}
                      </div>
                      <Button
                        variant={setting.enabled ? 'default' : 'outline'}
                        size="sm"
                        className={setting.enabled ? 'sv-bg-electric-blue' : 'border-sv-border-custom'}
                      >
                        {setting.enabled ? 'Enabled' : 'Disabled'}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Camera Settings */}
            {activeTab === 'cameras' && (
              <Card className="sv-bg-card border-sv-border-custom mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Camera className="w-5 h-5 sv-text-electric-blue" />
                    <span>Camera Configuration</span>
                  </CardTitle>
                  <CardDescription>Configure camera settings and detection parameters</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cameraSettings.map((setting) => (
                    <div key={setting.id} className="flex items-center justify-between p-4 sv-bg-dark rounded-lg border border-sv-border-custom">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="font-medium text-white">{setting.name}</h3>
                          {setting.enabled && <CheckCircle className="w-4 h-4 sv-text-safe-green" />}
                        </div>
                        <p className="text-sm text-gray-400">{setting.description}</p>
                        {setting.value && (
                          <p className="text-xs text-gray-500 mt-1">Current: {setting.value}</p>
                        )}
                      </div>
                      <Button
                        variant={setting.enabled ? 'default' : 'outline'}
                        size="sm"
                        className={setting.enabled ? 'sv-bg-electric-blue' : 'border-sv-border-custom'}
                      >
                        {setting.enabled ? 'Enabled' : 'Disabled'}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Integration Settings */}
            {activeTab === 'integrations' && (
              <Card className="sv-bg-card border-sv-border-custom mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="w-5 h-5 sv-text-electric-blue" />
                    <span>Integrations</span>
                  </CardTitle>
                  <CardDescription>Connect with external services and tools</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {integrationSettings.map((setting) => (
                    <div key={setting.id} className="flex items-center justify-between p-4 sv-bg-dark rounded-lg border border-sv-border-custom">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="font-medium text-white">{setting.name}</h3>
                          {setting.connected && <CheckCircle className="w-4 h-4 sv-text-safe-green" />}
                          {setting.enabled && <CheckCircle className="w-4 h-4 sv-text-safe-green" />}
                        </div>
                        <p className="text-sm text-gray-400">{setting.description}</p>
                      </div>
                      <Button
                        variant={setting.connected || setting.enabled ? 'default' : 'outline'}
                        size="sm"
                        className={(setting.connected || setting.enabled) ? 'sv-bg-electric-blue' : 'border-sv-border-custom'}
                      >
                        {setting.connected ? 'Connected' : setting.enabled ? 'Enabled' : 'Connect'}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Save Button */}
            <div className="flex justify-end">
              <Button 
                onClick={handleSave}
                disabled={isLoading}
                className="sv-bg-electric-blue hover:bg-sv-electric-blue/90"
              >
                <Save className="w-4 h-4 mr-2" />
                {isLoading ? 'Saving...' : 'Save Settings'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}