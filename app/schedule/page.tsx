'use client'

import StaffScheduler from '../../components/StaffScheduler'

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                🍽️ Restaurant AI - Staff Schedule
              </h1>
              <p className="text-gray-600 mt-1">AI-optimized staff scheduling and labor management</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                AI Optimized
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StaffScheduler />
      </main>
    </div>
  )
}
