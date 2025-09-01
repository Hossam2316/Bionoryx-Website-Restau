'use client'

import { useState, useEffect } from 'react'
import { Calendar, Clock, Users, TrendingUp, AlertTriangle, Plus, Edit, Trash2, Save } from 'lucide-react'

interface StaffMember {
  id: number
  name: string
  role: string
  hourlyRate: number
  availability: {
    monday: string[]
    tuesday: string[]
    wednesday: string[]
    thursday: string[]
    friday: string[]
    saturday: string[]
    sunday: string[]
  }
  skills: string[]
}

interface Shift {
  id: number
  staffId: number
  day: string
  startTime: string
  endTime: string
  role: string
}

interface ScheduleOptimization {
  totalCost: number
  laborEfficiency: number
  coverageScore: number
  recommendations: string[]
}

export default function StaffScheduler() {
  const [staff, setStaff] = useState<StaffMember[]>([])
  const [shifts, setShifts] = useState<Shift[]>([])
  const [selectedWeek, setSelectedWeek] = useState(new Date())
  const [optimization, setOptimization] = useState<ScheduleOptimization | null>(null)
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [view, setView] = useState<'calendar' | 'list'>('calendar')

  // Mock data
  useEffect(() => {
    const mockStaff: StaffMember[] = [
      {
        id: 1,
        name: "Maria Rodriguez",
        role: "Server",
        hourlyRate: 15.50,
        availability: {
          monday: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
          tuesday: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
          wednesday: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
          thursday: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
          friday: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"],
          saturday: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"],
          sunday: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"]
        },
        skills: ["Customer Service", "POS Systems", "Wine Knowledge"]
      },
      {
        id: 2,
        name: "Carlos Mendez",
        role: "Chef",
        hourlyRate: 22.00,
        availability: {
          monday: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
          tuesday: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
          wednesday: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
          thursday: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
          friday: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"],
          saturday: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"],
          sunday: ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"]
        },
        skills: ["Italian Cuisine", "Menu Development", "Cost Control"]
      },
      {
        id: 3,
        name: "Sarah Johnson",
        role: "Bartender",
        hourlyRate: 18.00,
        availability: {
          monday: ["15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"],
          tuesday: ["15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"],
          wednesday: ["15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"],
          thursday: ["15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"],
          friday: ["15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00", "24:00"],
          saturday: ["15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00", "24:00"],
          sunday: ["15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"]
        },
        skills: ["Mixology", "Wine Service", "Customer Service"]
      }
    ]

    const mockShifts: Shift[] = [
      { id: 1, staffId: 1, day: 'monday', startTime: '11:00', endTime: '19:00', role: 'Server' },
      { id: 2, staffId: 2, day: 'monday', startTime: '10:00', endTime: '22:00', role: 'Chef' },
      { id: 3, staffId: 3, day: 'monday', startTime: '17:00', endTime: '23:00', role: 'Bartender' },
      { id: 4, staffId: 1, day: 'friday', startTime: '17:00', endTime: '23:00', role: 'Server' },
      { id: 5, staffId: 2, day: 'friday', startTime: '16:00', endTime: '24:00', role: 'Chef' },
      { id: 6, staffId: 3, day: 'friday', startTime: '17:00', endTime: '24:00', role: 'Bartender' }
    ]

    setStaff(mockStaff)
    setShifts(mockShifts)
  }, [])

  const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
  const timeSlots = Array.from({ length: 16 }, (_, i) => {
    const hour = Math.floor(i / 2) + 6
    const minute = (i % 2) * 30
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
  })

  const runAIOptimization = async () => {
    setIsOptimizing(true)

    // Simulate AI optimization
    setTimeout(() => {
      const mockOptimization: ScheduleOptimization = {
        totalCost: 2847.50,
        laborEfficiency: 87,
        coverageScore: 92,
        recommendations: [
          "Add 1 more server for Friday dinner rush (6-9 PM)",
          "Reduce kitchen staff on Tuesday by 1 person",
          "Consider cross-training Maria as bartender for weekend coverage",
          "Optimize break times to reduce overlap during peak hours"
        ]
      }
      setOptimization(mockOptimization)
      setIsOptimizing(false)
    }, 3000)
  }

  const getShiftForDayTime = (day: string, time: string) => {
    return shifts.find(shift =>
      shift.day === day &&
      shift.startTime <= time &&
      shift.endTime > time
    )
  }

  const getTotalHours = (staffId: number) => {
    return shifts
      .filter(shift => shift.staffId === staffId)
      .reduce((total, shift) => {
        const start = new Date(`1970-01-01T${shift.startTime}:00`)
        const end = new Date(`1970-01-01T${shift.endTime}:00`)
        const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60)
        return total + hours
      }, 0)
  }

  const getTotalCost = () => {
    return shifts.reduce((total, shift) => {
      const staffMember = staff.find(s => s.id === shift.staffId)
      if (staffMember) {
        const start = new Date(`1970-01-01T${shift.startTime}:00`)
        const end = new Date(`1970-01-01T${shift.endTime}:00`)
        const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60)
        return total + (hours * staffMember.hourlyRate)
      }
      return total
    }, 0)
  }

  if (view === 'calendar') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <Calendar className="w-6 h-6 text-blue-500 mr-2" />
              Staff Scheduling
            </h2>
            <p className="text-gray-600 mt-1">AI-powered staff scheduling and labor optimization</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm text-gray-600">Weekly Cost</p>
              <p className="text-xl font-bold text-gray-900">${getTotalCost().toFixed(2)}</p>
            </div>
            <button
              onClick={runAIOptimization}
              disabled={isOptimizing}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isOptimizing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Optimizing...
                </>
              ) : (
                <>
                  <TrendingUp className="w-4 h-4 mr-2" />
                  AI Optimize
                </>
              )}
            </button>
            <button
              onClick={() => setView('list')}
              className="btn-secondary"
            >
              List View
            </button>
          </div>
        </div>

        {/* AI Optimization Results */}
        {optimization && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">AI Optimization Results</h3>
              <div className="flex items-center space-x-4 text-sm">
                <span>Cost: <strong>${optimization.totalCost.toFixed(2)}</strong></span>
                <span>Efficiency: <strong>{optimization.laborEfficiency}%</strong></span>
                <span>Coverage: <strong>{optimization.coverageScore}%</strong></span>
              </div>
            </div>
            <div className="space-y-2">
              {optimization.recommendations.map((rec, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-gray-700">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Calendar View */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time
                  </th>
                  {daysOfWeek.map(day => (
                    <th key={day} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {day.charAt(0).toUpperCase() + day.slice(1)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {timeSlots.map(time => (
                  <tr key={time} className="hover:bg-gray-50">
                    <td className="px-4 py-2 text-sm text-gray-900 font-medium">
                      {time}
                    </td>
                    {daysOfWeek.map(day => {
                      const shift = getShiftForDayTime(day, time)
                      return (
                        <td key={`${day}-${time}`} className="px-4 py-2">
                          {shift ? (
                            <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                              {staff.find(s => s.id === shift.staffId)?.name.split(' ')[0]}
                            </div>
                          ) : (
                            <div className="h-6"></div>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Staff Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {staff.map(member => (
            <div key={member.id} className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-gray-900">{member.name}</h4>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Hours</p>
                  <p className="text-lg font-bold text-gray-900">{getTotalHours(member.id).toFixed(1)}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Rate: ${member.hourlyRate}/hr</span>
                <span className="font-medium">${(getTotalHours(member.id) * member.hourlyRate).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // List View
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <Users className="w-6 h-6 text-blue-500 mr-2" />
            Staff Schedule
          </h2>
          <p className="text-gray-600 mt-1">Weekly schedule overview</p>
        </div>
        <button
          onClick={() => setView('calendar')}
          className="btn-secondary"
        >
          Calendar View
        </button>
      </div>

      <div className="space-y-4">
        {staff.map(member => (
          <div key={member.id} className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                <p className="text-gray-600">{member.role} • ${member.hourlyRate}/hr</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Hours</p>
                <p className="text-xl font-bold text-gray-900">{getTotalHours(member.id).toFixed(1)}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-7 gap-2">
              {daysOfWeek.map(day => {
                const dayShifts = shifts.filter(shift =>
                  shift.staffId === member.id && shift.day === day
                )
                return (
                  <div key={day} className="text-center">
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      {day.charAt(0).toUpperCase() + day.slice(1, 3)}
                    </p>
                    {dayShifts.length > 0 ? (
                      <div className="space-y-1">
                        {dayShifts.map(shift => (
                          <div key={shift.id} className="bg-blue-100 text-blue-800 px-1 py-1 rounded text-xs">
                            {shift.startTime}-{shift.endTime}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-xs text-gray-400">Off</div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
