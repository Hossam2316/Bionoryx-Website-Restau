'use client'

import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, TrendingDown, Users, DollarSign, Clock, Star, Target, Calendar, Download } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

interface AnalyticsData {
  revenue: {
    daily: Array<{ date: string; amount: number }>
    monthly: Array<{ month: string; amount: number }>
    total: number
    growth: number
  }
  orders: {
    daily: Array<{ date: string; count: number }>
    hourly: Array<{ hour: string; count: number }>
    total: number
    growth: number
  }
  customers: {
    total: number
    new: number
    returning: number
    satisfaction: number
    segments: Array<{ name: string; count: number; percentage: number }>
  }
  menu: {
    topItems: Array<{ name: string; orders: number; revenue: number }>
    performance: Array<{ item: string; rating: number; popularity: number }>
  }
  staff: {
    efficiency: number
    costPercentage: number
    satisfaction: number
    scheduleAdherence: number
  }
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d')
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalyticsData()
  }, [timeRange])

  const fetchAnalyticsData = async () => {
    setLoading(true)

    // Mock analytics data
    const mockData: AnalyticsData = {
      revenue: {
        daily: [
          { date: '2024-01-15', amount: 1240 },
          { date: '2024-01-16', amount: 1380 },
          { date: '2024-01-17', amount: 1150 },
          { date: '2024-01-18', amount: 1420 },
          { date: '2024-01-19', amount: 1680 },
          { date: '2024-01-20', amount: 1520 },
          { date: '2024-01-21', amount: 1890 }
        ],
        monthly: [
          { month: 'Aug', amount: 28500 },
          { month: 'Sep', amount: 31200 },
          { month: 'Oct', amount: 29800 },
          { month: 'Nov', amount: 34500 },
          { month: 'Dec', amount: 41200 },
          { month: 'Jan', amount: 45280 }
        ],
        total: 45280,
        growth: 12.5
      },
      orders: {
        daily: [
          { date: '2024-01-15', count: 34 },
          { date: '2024-01-16', count: 38 },
          { date: '2024-01-17', count: 32 },
          { date: '2024-01-18', count: 39 },
          { date: '2024-01-19', count: 46 },
          { date: '2024-01-20', count: 42 },
          { date: '2024-01-21', count: 52 }
        ],
        hourly: [
          { hour: '11', count: 12 },
          { hour: '12', count: 28 },
          { hour: '13', count: 22 },
          { hour: '14', count: 18 },
          { hour: '15', count: 15 },
          { hour: '16', count: 8 },
          { hour: '17', count: 14 },
          { hour: '18', count: 32 },
          { hour: '19', count: 45 },
          { hour: '20', count: 38 },
          { hour: '21', count: 28 },
          { hour: '22', count: 15 }
        ],
        total: 1247,
        growth: 8.2
      },
      customers: {
        total: 2847,
        new: 234,
        returning: 2613,
        satisfaction: 4.7,
        segments: [
          { name: 'Regulars', count: 1250, percentage: 44 },
          { name: 'Occasional', count: 987, percentage: 35 },
          { name: 'New', count: 234, percentage: 8 },
          { name: 'VIP', count: 376, percentage: 13 }
        ]
      },
      menu: {
        topItems: [
          { name: 'Margherita Pizza', orders: 234, revenue: 3510 },
          { name: 'Spaghetti Carbonara', orders: 189, revenue: 2835 },
          { name: 'Chicken Parmigiana', orders: 156, revenue: 3120 },
          { name: 'Tiramisu', orders: 134, revenue: 804 },
          { name: 'Caesar Salad', orders: 98, revenue: 686 }
        ],
        performance: [
          { item: 'Margherita Pizza', rating: 4.8, popularity: 95 },
          { item: 'Spaghetti Carbonara', rating: 4.6, popularity: 88 },
          { item: 'Chicken Parmigiana', rating: 4.7, popularity: 82 },
          { item: 'Tiramisu', rating: 4.9, popularity: 76 },
          { item: 'Caesar Salad', rating: 4.4, popularity: 65 }
        ]
      },
      staff: {
        efficiency: 87,
        costPercentage: 24.5,
        satisfaction: 4.2,
        scheduleAdherence: 94
      }
    }

    setTimeout(() => {
      setAnalyticsData(mockData)
      setLoading(false)
    }, 1000)
  }

  if (loading || !analyticsData) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-3 text-gray-600">Loading analytics...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <BarChart3 className="w-6 h-6 text-purple-500 mr-2" />
            Analytics Dashboard
          </h2>
          <p className="text-gray-600 mt-1">Comprehensive insights into your restaurant performance</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">
                ${analyticsData.revenue.total.toLocaleString()}
              </p>
              <div className="flex items-center mt-1">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+{analyticsData.revenue.growth}%</span>
              </div>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">
                {analyticsData.orders.total.toLocaleString()}
              </p>
              <div className="flex items-center mt-1">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+{analyticsData.orders.growth}%</span>
              </div>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
              <p className="text-2xl font-bold text-gray-900">
                {analyticsData.customers.satisfaction}/5
              </p>
              <div className="flex items-center mt-1">
                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                <span className="text-sm text-gray-600">Based on 2847 reviews</span>
              </div>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Staff Efficiency</p>
              <p className="text-2xl font-bold text-gray-900">
                {analyticsData.staff.efficiency}%
              </p>
              <div className="flex items-center mt-1">
                <Users className="w-4 h-4 text-indigo-500 mr-1" />
                <span className="text-sm text-gray-600">Labor cost: {analyticsData.staff.costPercentage}%</span>
              </div>
            </div>
            <div className="bg-indigo-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData.revenue.monthly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
              <Line type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Customer Segments */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Segments</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.customers.segments}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name} ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {analyticsData.customers.segments.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Daily Orders */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Orders</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.orders.daily}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Peak Hours */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Hours</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.orders.hourly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Menu Items */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Menu Items</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-4 font-medium text-gray-700">Item</th>
                <th className="text-right py-2 px-4 font-medium text-gray-700">Orders</th>
                <th className="text-right py-2 px-4 font-medium text-gray-700">Revenue</th>
                <th className="text-right py-2 px-4 font-medium text-gray-700">Avg Rating</th>
              </tr>
            </thead>
            <tbody>
              {analyticsData.menu.topItems.map((item, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-gray-900">{item.name}</td>
                  <td className="py-3 px-4 text-right text-gray-700">{item.orders}</td>
                  <td className="py-3 px-4 text-right text-gray-700">${item.revenue}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="text-gray-700">
                        {analyticsData.menu.performance.find(p => p.item === item.name)?.rating || 4.5}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Insights Summary */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">AI-Generated Insights</h3>
          <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
            Updated 5 min ago
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <h4 className="font-medium text-gray-900 mb-2">Revenue Opportunity</h4>
            <p className="text-sm text-gray-700 mb-2">
              Increasing Friday dinner prices by $2 could generate $8,400 additional monthly revenue.
            </p>
            <span className="text-xs text-purple-600 font-medium">High Impact</span>
          </div>

          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <h4 className="font-medium text-gray-900 mb-2">Customer Retention</h4>
            <p className="text-sm text-gray-700 mb-2">
              Loyalty program could increase repeat visits by 35% and boost average order value.
            </p>
            <span className="text-xs text-purple-600 font-medium">Medium Impact</span>
          </div>

          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <h4 className="font-medium text-gray-900 mb-2">Staff Optimization</h4>
            <p className="text-sm text-gray-700 mb-2">
              Reducing overlap during slow hours could save $1,200 monthly in labor costs.
            </p>
            <span className="text-xs text-purple-600 font-medium">High Impact</span>
          </div>
        </div>
      </div>
    </div>
  )
}
