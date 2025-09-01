// API client for Restaurant AI

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export interface Restaurant {
  id: number
  name: string
  address: string
  phone?: string
  email?: string
  cuisine_type?: string
  pos_system?: string
  created_at: string
  updated_at?: string
}

export interface InventoryItem {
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

export interface AIInsight {
  type: 'recommendation' | 'alert' | 'insight'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  category: 'inventory' | 'staff' | 'menu' | 'financial'
}

export interface APIResponse<T> {
  success: boolean
  data?: T
  error?: string
  timestamp: string
}

class ApiClient {
  private baseURL: string

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<APIResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return {
        success: true,
        data,
        timestamp: new Date().toISOString(),
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
      }
    }
  }

  // Restaurant endpoints
  async getRestaurants(): Promise<APIResponse<Restaurant[]>> {
    return this.request<Restaurant[]>('/api/v1/restaurants')
  }

  async getRestaurant(id: number): Promise<APIResponse<Restaurant>> {
    return this.request<Restaurant>(`/api/v1/restaurants/${id}`)
  }

  async createRestaurant(data: Omit<Restaurant, 'id' | 'created_at' | 'updated_at'>): Promise<APIResponse<{restaurant_id: number}>> {
    return this.request<{restaurant_id: number}>('/api/v1/restaurants', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Inventory endpoints
  async getInventory(restaurantId: number): Promise<APIResponse<InventoryItem[]>> {
    return this.request<InventoryItem[]>(`/api/v1/restaurants/${restaurantId}/inventory`)
  }

  async addInventoryItem(
    restaurantId: number,
    data: Omit<InventoryItem, 'id'>
  ): Promise<APIResponse<{item_id: number}>> {
    return this.request<{item_id: number}>(`/api/v1/restaurants/${restaurantId}/inventory`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // AI Analysis endpoints
  async analyzeInventory(restaurantId: number): Promise<APIResponse<any>> {
    return this.request<any>(`/api/v1/restaurants/${restaurantId}/inventory/analyze`, {
      method: 'POST',
    })
  }

  async optimizeSchedule(restaurantId: number, data: any): Promise<APIResponse<any>> {
    return this.request<any>(`/api/v1/restaurants/${restaurantId}/schedule/optimize`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async optimizeMenu(restaurantId: number, data: any): Promise<APIResponse<any>> {
    return this.request<any>(`/api/v1/restaurants/${restaurantId}/menu/optimize`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async analyzeCustomers(restaurantId: number, data: any): Promise<APIResponse<any>> {
    return this.request<any>(`/api/v1/restaurants/${restaurantId}/customers/analyze`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Health check
  async getHealth(): Promise<APIResponse<any>> {
    return this.request<any>('/health')
  }
}

// Export singleton instance
export const apiClient = new ApiClient()

// Utility functions for common operations
export const restaurantAPI = {
  // Get all restaurants with error handling
  async getAll() {
    const response = await apiClient.getRestaurants()
    if (!response.success) {
      throw new Error(response.error || 'Failed to fetch restaurants')
    }
    return response.data || []
  },

  // Get restaurant with inventory
  async getWithInventory(id: number) {
    const [restaurantResponse, inventoryResponse] = await Promise.all([
      apiClient.getRestaurant(id),
      apiClient.getInventory(id),
    ])

    if (!restaurantResponse.success) {
      throw new Error(restaurantResponse.error || 'Failed to fetch restaurant')
    }

    if (!inventoryResponse.success) {
      throw new Error(inventoryResponse.error || 'Failed to fetch inventory')
    }

    return {
      restaurant: restaurantResponse.data,
      inventory: inventoryResponse.data || [],
    }
  },

  // Get AI insights for restaurant
  async getAIInsights(id: number) {
    const analysisResponse = await apiClient.analyzeInventory(id)
    if (!analysisResponse.success) {
      throw new Error(analysisResponse.error || 'Failed to get AI insights')
    }
    return analysisResponse.data
  },
}
