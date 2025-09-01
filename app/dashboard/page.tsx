'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Package, 
  Users, 
  DollarSign, 
  AlertTriangle, 
  Lightbulb, 
  ChefHat, 
  BarChart3,
  Settings,
  Bell,
  Search,
  Calendar,
  Clock,
  Target,
  Zap
} from 'lucide-react'

interface AIInsight {
  type: 'recommendation' | 'alert' | 'insight'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  category: 'inventory' | 'staff' | 'menu' | 'financial'
  timestamp: string
}

export default function Dashboard() {
  const [selectedInsight, setSelectedInsight] = useState<AIInsight | null>(null)

  // Mock AI insights data
  const mockInsights: AIInsight[] = [
    {
      type: 'recommendation',
      title: 'Optimize Marinara Sauce Inventory',
      description: 'Reduce reorder point from 10 to 8 bottles based on consumption patterns. Expected savings: $120/month.',
      impact: 'high',
      category: 'inventory',
      timestamp: '2 hours ago'
    },
    {
      type: 'alert',
      title: 'Fresh Basil Running Low',
      description: 'Current stock: 5 bunches. Reorder recommended within 24 hours to prevent menu disruptions.',
      impact: 'high',
      category: 'inventory',
      timestamp: '1 hour ago'
    },
    {
      type: 'insight',
      title: 'Peak Dinner Hours Analysis',
      description: 'Friday 6-8 PM shows 40% higher demand. Consider adding 2 staff members during peak hours.',
      impact: 'medium',
      category: 'staff',
      timestamp: '3 hours ago'
    },
    {
      type: 'recommendation',
      title: 'Menu Price Optimization',
      description: 'Margherita Pizza shows 15% higher profit margin. Consider $2 price increase.',
      impact: 'medium',
      category: 'menu',
      timestamp: '4 hours ago'
    },
    {
      type: 'alert',
      title: 'Staff Overtime Alert',
      description: '3 employees exceeded 40 hours this week. Consider redistributing shifts to avoid overtime costs.',
      impact: 'medium',
      category: 'staff',
      timestamp: '5 hours ago'
    },
    {
      type: 'insight',
      title: 'Customer Loyalty Opportunity',
      description: 'Repeat customers spend 35% more. Implement loyalty program to increase retention.',
      impact: 'low',
      category: 'financial',
      timestamp: '6 hours ago'
    }
  ]

  const metrics = [
    {
      title: 'Daily Revenue',
      value: '$2,847',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Active Orders',
      value: '24',
      change: '+8.3%',
      changeType: 'positive',
      icon: Package,
      color: 'text-blue-600'
    },
    {
      title: 'Staff on Duty',
      value: '8',
      change: '-2',
      changeType: 'negative',
      icon: Users,
      color: 'text-purple-600'
    },
    {
      title: 'Inventory Items',
      value: '156',
      change: '3 low',
      changeType: 'warning',
      icon: AlertTriangle,
      color: 'text-orange-600'
    }
  ]

  const quickActions = [
    {
      title: 'Inventory Management',
      description: 'AI-powered stock management',
      icon: Package,
      color: 'from-orange-500 to-red-500',
      href: '/inventory',
      features: ['Smart reordering', 'Waste reduction', 'Demand prediction']
    },
    {
      title: 'Staff Scheduling',
      description: 'AI-optimized scheduling',
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      href: '/schedule',
      features: ['Labor optimization', 'Cost reduction', 'Peak hour analysis']
    },
    {
      title: 'Menu Analytics',
      description: 'AI-driven menu insights',
      icon: ChefHat,
      color: 'from-purple-500 to-pink-500',
      href: '/menu',
      features: ['Price optimization', 'Popularity analysis', 'Profit margins']
    },
    {
      title: 'Performance Analytics',
      description: 'Deep performance insights',
      icon: BarChart3,
      color: 'from-green-500 to-emerald-500',
      href: '/analytics',
      features: ['Revenue tracking', 'Customer insights', 'Trend analysis']
    }
  ]

  return (
    <div className="min-h-screen bg-black">
              {/* Header */}
        <header className="bg-gray-900 shadow-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Bionoryx Dashboard
                </h1>
                <p className="text-gray-400 mt-1">AI-Powered Restaurant Management & Insights</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                <Zap className="w-4 h-4" />
                AI Active
              </div>
              <button className="bg-gradient-primary text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Generate Insights
              </button>
              <button className="p-2 text-gray-400 hover:text-white">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-white">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Metrics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-400">{metric.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">{metric.value}</p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      metric.changeType === 'positive' ? 'text-green-600' : 
                      metric.changeType === 'negative' ? 'text-red-600' : 'text-orange-600'
                    }`}>
                      {metric.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs yesterday</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg bg-gray-700 ${metric.color}`}>
                  <metric.icon className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Insights Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  AI Insights
                </h2>
                <span className="text-sm text-gray-400">Last 24 hours</span>
              </div>
              
              <div className="space-y-4">
                {mockInsights.slice(0, 4).map((insight, index) => (
                  <motion.div
                    key={insight.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="border border-gray-700 rounded-lg p-4 hover:shadow-md transition-all duration-200 cursor-pointer bg-gray-750"
                    onClick={() => setSelectedInsight(insight)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          {insight.category === 'inventory' && <Package className="w-5 h-5 text-orange-500" />}
                          {insight.category === 'staff' && <Users className="w-5 h-5 text-blue-500" />}
                          {insight.category === 'menu' && <ChefHat className="w-5 h-5 text-red-500" />}
                          {insight.category === 'financial' && <DollarSign className="w-5 h-5 text-green-500" />}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-white">{insight.title}</h3>
                          <p className="text-sm text-gray-300 mt-1">{insight.description}</p>
                          <div className="flex items-center mt-2 space-x-4">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              insight.impact === 'high' ? 'bg-red-100 text-red-800' :
                              insight.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {insight.impact.toUpperCase()} IMPACT
                            </span>
                            <span className="text-xs text-gray-500">{insight.timestamp}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Stats</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Target className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Monthly Goal</p>
                    <p className="text-sm text-gray-500">Revenue target</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">$45,200</p>
                  <p className="text-sm text-green-600">+18.5%</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Clock className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Avg. Order Time</p>
                    <p className="text-sm text-gray-500">Kitchen efficiency</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">12.5 min</p>
                  <p className="text-sm text-green-600">-2.3 min</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Calendar className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Staff Efficiency</p>
                    <p className="text-sm text-gray-500">Labor optimization</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">94%</p>
                  <p className="text-sm text-green-600">+3.2%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Restaurant Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <motion.a
                key={action.title}
                href={action.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {action.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="text-sm text-gray-600 flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-sm font-medium text-blue-600 group-hover:text-blue-700 transition-colors">
                  → Access {action.title} →
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </main>

      {/* AI Insight Modal */}
      {selectedInsight && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  {selectedInsight.category === 'inventory' && <Package className="w-6 h-6 text-orange-500" />}
                  {selectedInsight.category === 'staff' && <Users className="w-6 h-6 text-blue-500" />}
                  {selectedInsight.category === 'menu' && <ChefHat className="w-6 h-6 text-red-500" />}
                  {selectedInsight.category === 'financial' && <DollarSign className="w-6 h-6 text-green-500" />}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedInsight.title}
                  </h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    selectedInsight.impact === 'high' ? 'bg-red-100 text-red-800' :
                    selectedInsight.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {selectedInsight.impact.toUpperCase()} IMPACT
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedInsight(null)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                ✕
              </button>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed">{selectedInsight.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>Category: <span className="capitalize font-medium">{selectedInsight.category}</span></span>
                <span>•</span>
                <span>AI Generated</span>
                <span>•</span>
                <span>{selectedInsight.timestamp}</span>
              </div>
              <div className="flex space-x-3">
                <button className="bg-gradient-primary text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200">
                  Apply Recommendation
                </button>
                <button 
                  className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-all duration-200"
                  onClick={() => setSelectedInsight(null)}
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
