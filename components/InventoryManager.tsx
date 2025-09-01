'use client'

import { useState, useEffect } from 'react'
import { Package, AlertTriangle, TrendingUp, Plus, Search, Filter, Download } from 'lucide-react'

interface InventoryItem {
  id: number
  name: string
  category: string
  current_stock: number
  unit: string
  reorder_point: number
  cost_per_unit: number
  predicted_demand?: number
  suggested_order_quantity?: number
  last_ai_analysis?: string
}

interface InventoryManagerProps {
  restaurantId: number
}

export default function InventoryManager({ restaurantId }: InventoryManagerProps) {
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [analyzing, setAnalyzing] = useState(false)

  // Mock data for demonstration
  useEffect(() => {
    const mockInventory: InventoryItem[] = [
      {
        id: 1,
        name: "Marinara Sauce",
        category: "sauces",
        current_stock: 25,
        unit: "bottles",
        reorder_point: 10,
        cost_per_unit: 3.50,
        predicted_demand: 8,
        suggested_order_quantity: 20,
        last_ai_analysis: "2024-01-15T10:00:00Z"
      },
      {
        id: 2,
        name: "Fresh Basil",
        category: "produce",
        current_stock: 5,
        unit: "bunches",
        reorder_point: 8,
        cost_per_unit: 2.75,
        predicted_demand: 12,
        suggested_order_quantity: 15,
        last_ai_analysis: "2024-01-15T10:00:00Z"
      },
      {
        id: 3,
        name: "Mozzarella Cheese",
        category: "dairy",
        current_stock: 50,
        unit: "lbs",
        reorder_point: 20,
        cost_per_unit: 4.25,
        predicted_demand: 15,
        suggested_order_quantity: 25,
        last_ai_analysis: "2024-01-15T10:00:00Z"
      },
      {
        id: 4,
        name: "Ground Beef",
        category: "meat",
        current_stock: 100,
        unit: "lbs",
        reorder_point: 30,
        cost_per_unit: 5.50,
        predicted_demand: 25,
        suggested_order_quantity: 30,
        last_ai_analysis: "2024-01-15T10:00:00Z"
      }
    ]

    setTimeout(() => {
      setInventory(mockInventory)
      setLoading(false)
    }, 1000)
  }, [restaurantId])

  const categories = ['all', ...Array.from(new Set(inventory.map(item => item.category)))]

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const lowStockItems = inventory.filter(item => item.current_stock <= item.reorder_point)
  const totalValue = inventory.reduce((sum, item) => sum + (item.current_stock * item.cost_per_unit), 0)

  const runAIAnalysis = async () => {
    setAnalyzing(true)
    // Simulate AI analysis
    setTimeout(() => {
      setAnalyzing(false)
      // In real implementation, this would call the API
      console.log('AI analysis completed')
    }, 3000)
  }

  const getStockStatus = (current: number, reorder: number) => {
    if (current <= reorder) return { status: 'low', color: 'text-red-600 bg-red-50', icon: <AlertTriangle className="w-4 h-4" /> }
    if (current <= reorder * 1.5) return { status: 'warning', color: 'text-yellow-600 bg-yellow-50', icon: <AlertTriangle className="w-4 h-4" /> }
    return { status: 'good', color: 'text-green-600 bg-green-50', icon: <TrendingUp className="w-4 h-4" /> }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-3 text-gray-600">Loading inventory...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <Package className="w-6 h-6 text-orange-500 mr-2" />
            Inventory Management
          </h2>
          <p className="text-gray-600 mt-1">Track stock levels and optimize ordering</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm text-gray-600">Total Value</p>
            <p className="text-xl font-bold text-gray-900">${totalValue.toLocaleString()}</p>
          </div>
          <button
            onClick={runAIAnalysis}
            disabled={analyzing}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {analyzing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Analyzing...
              </>
            ) : (
              <>
                <TrendingUp className="w-4 h-4 mr-2" />
                AI Analysis
              </>
            )}
          </button>
        </div>
      </div>

      {/* Alerts */}
      {lowStockItems.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-500 mr-3" />
            <div>
              <h3 className="text-sm font-semibold text-red-800">
                {lowStockItems.length} items need attention
              </h3>
              <p className="text-sm text-red-700 mt-1">
                {lowStockItems.map(item => item.name).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg border border-gray-200">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
          <button className="btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            Add Item
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Item
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cost
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  AI Insights
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredInventory.map((item) => {
                const stockStatus = getStockStatus(item.current_stock, item.reorder_point)
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-500 capitalize">{item.category}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {item.current_stock} {item.unit}
                      </div>
                      <div className="text-xs text-gray-500">
                        Reorder: {item.reorder_point} {item.unit}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        ${item.cost_per_unit}/{item.unit}
                      </div>
                      <div className="text-xs text-gray-500">
                        Total: ${(item.current_stock * item.cost_per_unit).toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {item.predicted_demand && (
                        <div className="text-sm text-gray-900">
                          <div>Predicted: {item.predicted_demand} {item.unit}</div>
                          <div className="text-xs text-gray-500">
                            Suggest: {item.suggested_order_quantity} {item.unit}
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stockStatus.color}`}>
                        {stockStatus.icon}
                        <span className="ml-1 capitalize">{stockStatus.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-primary-600 hover:text-primary-900 mr-3">
                        Edit
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredInventory.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No inventory items found</p>
            <p className="text-sm text-gray-400 mt-1">
              {searchTerm || selectedCategory !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Add your first inventory item to get started'
              }
            </p>
          </div>
        )}
      </div>

      {/* AI Insights Summary */}
      {inventory.some(item => item.predicted_demand) && (
        <div className="bg-gradient-to-r from-primary-50 to-blue-50 border border-primary-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <TrendingUp className="w-5 h-5 text-primary-600 mr-2" />
                AI-Powered Insights
              </h3>
              <p className="text-sm text-gray-700 mt-1">
                Based on your sales patterns and seasonality
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Last updated</p>
              <p className="text-sm font-medium text-gray-900">2 minutes ago</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 border border-primary-200">
              <h4 className="font-medium text-gray-900">Reorder Recommendations</h4>
              <p className="text-2xl font-bold text-primary-600 mt-1">
                {inventory.filter(item => item.suggested_order_quantity).length}
              </p>
              <p className="text-xs text-gray-600 mt-1">Items need reordering</p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-primary-200">
              <h4 className="font-medium text-gray-900">Predicted Savings</h4>
              <p className="text-2xl font-bold text-green-600 mt-1">$2,450</p>
              <p className="text-xs text-gray-600 mt-1">This month</p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-primary-200">
              <h4 className="font-medium text-gray-900">Accuracy Rate</h4>
              <p className="text-2xl font-bold text-blue-600 mt-1">94%</p>
              <p className="text-xs text-gray-600 mt-1">Prediction accuracy</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
