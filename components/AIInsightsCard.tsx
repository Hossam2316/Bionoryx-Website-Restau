import { Lightbulb, AlertTriangle, TrendingUp, Package, Users, ChefHat, DollarSign } from 'lucide-react'

interface AIInsight {
  type: 'recommendation' | 'alert' | 'insight'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  category: 'inventory' | 'staff' | 'menu' | 'financial'
}

interface AIInsightsCardProps {
  insights: AIInsight[]
  onInsightClick: (insight: AIInsight) => void
}

export default function AIInsightsCard({ insights, onInsightClick }: AIInsightsCardProps) {
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200'
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'low': return 'text-green-600 bg-green-50 border-green-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'inventory': return <Package className="w-5 h-5" />
      case 'staff': return <Users className="w-5 h-5" />
      case 'menu': return <ChefHat className="w-5 h-5" />
      case 'financial': return <DollarSign className="w-5 h-5" />
      default: return <TrendingUp className="w-5 h-5" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'alert': return <AlertTriangle className="w-4 h-4 text-red-500" />
      case 'recommendation': return <Lightbulb className="w-4 h-4 text-yellow-500" />
      case 'insight': return <TrendingUp className="w-4 h-4 text-blue-500" />
      default: return <Lightbulb className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Lightbulb className="w-5 h-5 text-yellow-500 mr-2" />
            AI-Powered Insights
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Smart recommendations to optimize your restaurant
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
            Live
          </span>
          <span className="text-xs text-gray-500">
            Updated 2 min ago
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div
            key={index}
            className="border rounded-lg p-4 hover:shadow-md transition-all duration-200 cursor-pointer group"
            onClick={() => onInsightClick(insight)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <div className="flex-shrink-0 mt-1">
                  {getTypeIcon(insight.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {insight.title}
                    </h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(insight.impact)}`}>
                      {insight.impact.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mb-3">
                    {insight.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getCategoryIcon(insight.category)}
                      <span className="text-xs text-gray-500 capitalize">
                        {insight.category}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-400">AI Generated</span>
                      <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                        Apply →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {insights.length === 0 && (
        <div className="text-center py-8">
          <Lightbulb className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No AI insights available yet</p>
          <p className="text-sm text-gray-400 mt-1">Connect your POS system to get started</p>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-gray-200">
        <button className="w-full bg-primary-50 hover:bg-primary-100 text-primary-700 font-medium py-2 px-4 rounded-lg transition-colors duration-200">
          <Lightbulb className="w-4 h-4 mr-2 inline" />
          Generate New Insights
        </button>
      </div>
    </div>
  )
}
