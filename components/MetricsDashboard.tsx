import { TrendingUp, TrendingDown, DollarSign, Package, Users, BarChart3, ChefHat, AlertTriangle } from 'lucide-react'

interface MetricData {
  title: string
  value: string | number
  change: number
  changeType: 'increase' | 'decrease' | 'neutral'
  icon: React.ReactNode
  color: string
  bgColor: string
}

interface MetricsDashboardProps {
  data?: {
    totalRevenue: number
    totalOrders: number
    averageOrderValue: number
    inventoryValue: number
    staffCount: number
    menuItems: number
    alertsCount: number
  }
}

export default function MetricsDashboard({ data }: MetricsDashboardProps) {
  const defaultData = {
    totalRevenue: 45280,
    totalOrders: 1247,
    averageOrderValue: 36.32,
    inventoryValue: 8750,
    staffCount: 12,
    menuItems: 45,
    alertsCount: 3,
  }

  const metricsData: MetricData[] = [
    {
      title: "Total Revenue",
      value: `$${(data?.totalRevenue || defaultData.totalRevenue).toLocaleString()}`,
      change: 12.5,
      changeType: "increase",
      icon: <DollarSign className="w-6 h-6" />,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Total Orders",
      value: (data?.totalOrders || defaultData.totalOrders).toLocaleString(),
      change: 8.2,
      changeType: "increase",
      icon: <BarChart3 className="w-6 h-6" />,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Avg Order Value",
      value: `$${data?.averageOrderValue || defaultData.averageOrderValue}`,
      change: -2.1,
      changeType: "decrease",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Inventory Value",
      value: `$${(data?.inventoryValue || defaultData.inventoryValue).toLocaleString()}`,
      change: 0,
      changeType: "neutral",
      icon: <Package className="w-6 h-6" />,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Active Staff",
      value: data?.staffCount || defaultData.staffCount,
      change: 5.0,
      changeType: "increase",
      icon: <Users className="w-6 h-6" />,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100",
    },
    {
      title: "Menu Items",
      value: data?.menuItems || defaultData.menuItems,
      change: 0,
      changeType: "neutral",
      icon: <ChefHat className="w-6 h-6" />,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
  ]

  const alertsCount = data?.alertsCount || defaultData.alertsCount

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
          <p className="text-gray-600 mt-1">Key performance metrics and insights</p>
        </div>
        <div className="flex items-center space-x-4">
          {alertsCount > 0 && (
            <div className="flex items-center space-x-2 bg-red-50 text-red-700 px-3 py-2 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm font-medium">{alertsCount} alerts</span>
            </div>
          )}
          <select className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>Today</option>
          </select>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {metricsData.map((metric, index) => (
          <div key={index} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                <div className={metric.color}>
                  {metric.icon}
                </div>
              </div>
              {metric.change !== 0 && (
                <div className={`flex items-center space-x-1 text-sm ${
                  metric.changeType === 'increase' ? 'text-green-600' :
                  metric.changeType === 'decrease' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {metric.changeType === 'increase' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : metric.changeType === 'decrease' ? (
                    <TrendingDown className="w-4 h-4" />
                  ) : null}
                  <span className="font-medium">
                    {metric.change > 0 ? '+' : ''}{metric.change}%
                  </span>
                </div>
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">{metric.title}</p>
              <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
              {metric.change !== 0 && (
                <p className="text-xs text-gray-500 mt-1">
                  {metric.changeType === 'increase' ? 'vs last period' :
                   metric.changeType === 'decrease' ? 'vs last period' : 'stable'}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-800">Profit Margin</p>
              <p className="text-2xl font-bold text-green-900">23.4%</p>
              <p className="text-xs text-green-700 mt-1">+2.1% from last month</p>
            </div>
            <div className="bg-green-200 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-700" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-800">Customer Satisfaction</p>
              <p className="text-2xl font-bold text-blue-900">4.7/5</p>
              <p className="text-xs text-blue-700 mt-1">Based on 342 reviews</p>
            </div>
            <div className="bg-blue-200 p-3 rounded-lg">
              <Users className="w-6 h-6 text-blue-700" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-6 border border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-800">AI Insights Generated</p>
              <p className="text-2xl font-bold text-orange-900">127</p>
              <p className="text-xs text-orange-700 mt-1">This month</p>
            </div>
            <div className="bg-orange-200 p-3 rounded-lg">
              <BarChart3 className="w-6 h-6 text-orange-700" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
