"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Calendar as CalendarIcon, Clock, Users, MapPin, Plus, ChevronLeft, ChevronRight, Filter } from "lucide-react"

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedView, setSelectedView] = useState("month")

  const stats = [
    { icon: <CalendarIcon className="w-6 h-6 text-gray-700" />, value: 24, label: "This Month", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <Clock className="w-6 h-6 text-gray-700" />, value: 8, label: "Today", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <Users className="w-6 h-6 text-gray-700" />, value: 156, label: "Attendees", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <MapPin className="w-6 h-6 text-gray-700" />, value: 12, label: "Venues", color: "bg-white", bgColor: "bg-gray-50" }
  ]

  const events = [
    { id: 1, title: "Budget Committee Meeting", time: "09:00 AM", duration: "2 hours", location: "Conference Room A", attendees: 12, type: "meeting", color: "bg-blue-500" },
    { id: 2, title: "Parliamentary Session", time: "02:00 PM", duration: "3 hours", location: "Main Hall", attendees: 45, type: "session", color: "bg-green-500" },
    { id: 3, title: "Finance Review", time: "04:30 PM", duration: "1 hour", location: "Room B", attendees: 8, type: "review", color: "bg-purple-500" },
    { id: 4, title: "Staff Training", time: "10:00 AM", duration: "4 hours", location: "Training Center", attendees: 25, type: "training", color: "bg-orange-500" }
  ]

  const upcomingEvents = [
    { title: "Weekly Planning", date: "Tomorrow", time: "09:00 AM", type: "planning" },
    { title: "Budget Presentation", date: "Dec 15", time: "02:00 PM", type: "presentation" },
    { title: "Committee Review", date: "Dec 16", time: "10:30 AM", type: "review" },
    { title: "Annual Meeting", date: "Dec 20", time: "09:00 AM", type: "meeting" }
  ]

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Calendar</h1>
              <p className="text-gray-600">Manage parliamentary meetings and events</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                <span className="text-gray-700">Home</span>
                <span className="mx-2">/</span>
                <span className="text-blue-600 font-medium">Calendar</span>
              </div>
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 flex items-center">
                <Plus className="w-5 h-5 mr-2" />
                New Event
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className={`${stat.bgColor} p-4 md:p-6 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-white/50`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                    <p className="text-xs md:text-sm font-medium text-gray-600">{stat.label}</p>
                  </div>
                  <div className={`p-3 md:p-4 rounded-2xl ${stat.color} text-white shadow-lg`}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendar View */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl border border-green-200 overflow-hidden">
              <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">December 2024</h3>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200">
                      <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <button className="p-2 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200">
                      <ChevronRight className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
                <div className="flex space-x-2">
                  {["Month", "Week", "Day"].map((view) => (
                    <button
                      key={view}
                      className={`px-4 py-2 rounded-2xl font-medium transition-all duration-200 ${
                        selectedView === view.toLowerCase() 
                          ? "bg-blue-500 text-white shadow-lg" 
                          : "bg-white text-gray-600 hover:bg-blue-50"
                      }`}
                      onClick={() => setSelectedView(view.toLowerCase())}
                    >
                      {view}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 35 }, (_, i) => {
                    const day = i - 6 + 1
                    const isCurrentMonth = day > 0 && day <= 31
                    const isToday = day === 12
                    const hasEvent = [5, 12, 18, 25].includes(day)
                    
                    return (
                      <div
                        key={i}
                        className={`aspect-square flex items-center justify-center text-sm rounded-2xl transition-all duration-200 cursor-pointer ${
                          isCurrentMonth
                            ? isToday
                              ? "bg-blue-500 text-white font-bold shadow-lg"
                              : hasEvent
                              ? "bg-green-100 text-green-800 font-medium hover:bg-green-200"
                              : "text-gray-700 hover:bg-gray-100"
                            : "text-gray-300"
                        }`}
                      >
                        {isCurrentMonth ? day : ""}
                        {hasEvent && isCurrentMonth && !isToday && (
                          <div className="w-1 h-1 bg-green-500 rounded-full mt-1"></div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Events Sidebar */}
            <div className="space-y-6">
              {/* Today's Events */}
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Today&apos;s Events</h3>
                <div className="space-y-3">
                  {events.map((event) => (
                    <div key={event.id} className="p-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-green-200 hover:shadow-md transition-all duration-200">
                      <div className="flex items-start space-x-3">
                        <div className={`w-3 h-3 ${event.color} rounded-full mt-2 flex-shrink-0`}></div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 text-sm">{event.title}</h4>
                          <div className="flex items-center text-xs text-gray-600 mt-1">
                            <Clock className="w-3 h-3 mr-1" />
                            {event.time} ({event.duration})
                          </div>
                          <div className="flex items-center text-xs text-gray-600 mt-1">
                            <MapPin className="w-3 h-3 mr-1" />
                            {event.location}
                          </div>
                          <div className="flex items-center text-xs text-gray-600 mt-1">
                            <Users className="w-3 h-3 mr-1" />
                            {event.attendees} attendees
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Events */}
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Upcoming</h3>
                <div className="space-y-3">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
                      <div>
                        <div className="font-medium text-gray-900 text-sm">{event.title}</div>
                        <div className="text-xs text-gray-600">{event.date} at {event.time}</div>
                      </div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
