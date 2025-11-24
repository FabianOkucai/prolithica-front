"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Search, Filter, Bell, CheckCircle, AlertTriangle, Info, Clock, User, MoreHorizontal } from "lucide-react"

export default function NotificationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("")

  const stats = [
    { icon: <Bell className="w-6 h-6 text-gray-700" />, value: 47, label: "Total Notifications", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <AlertTriangle className="w-6 h-6 text-gray-700" />, value: 12, label: "Urgent", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <Info className="w-6 h-6 text-gray-700" />, value: 23, label: "Information", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <CheckCircle className="w-6 h-6 text-gray-700" />, value: 12, label: "Read", color: "bg-white", bgColor: "bg-gray-50" }
  ]

  const notifications = [
    { 
      id: 1, 
      title: "Budget Committee Meeting Scheduled", 
      message: "The budget committee meeting has been scheduled for tomorrow at 10:00 AM in Conference Room A.",
      type: "Meeting",
      priority: "High",
      sender: "John Muthui",
      time: "2 hours ago",
      read: false
    },
    { 
      id: 2, 
      title: "Document Approval Required", 
      message: "The Parliamentary Budget Report 2024 requires your approval before publication.",
      type: "Approval",
      priority: "Urgent",
      sender: "Sarah Wanjiku",
      time: "4 hours ago",
      read: false
    },
    { 
      id: 3, 
      title: "System Maintenance Notice", 
      message: "Scheduled system maintenance will occur this weekend from 2:00 AM to 6:00 AM.",
      type: "System",
      priority: "Medium",
      sender: "IT Department",
      time: "1 day ago",
      read: true
    },
    { 
      id: 4, 
      title: "New Staff Member Added", 
      message: "David Kiprotich has been added to the Finance Department team.",
      type: "Staff",
      priority: "Low",
      sender: "HR Department",
      time: "2 days ago",
      read: true
    }
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Meeting": return <Clock className="w-5 h-5" />
      case "Approval": return <CheckCircle className="w-5 h-5" />
      case "System": return <Info className="w-5 h-5" />
      case "Staff": return <User className="w-5 h-5" />
      default: return <Bell className="w-5 h-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Meeting": return "text-blue-800 bg-blue-100 border border-blue-200"
      case "Approval": return "text-green-800 bg-green-100 border border-green-200"
      case "System": return "text-purple-800 bg-purple-100 border border-purple-200"
      case "Staff": return "text-orange-800 bg-orange-100 border border-orange-200"
      default: return "text-gray-800 bg-gray-100 border border-gray-200"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgent": return "text-red-800 bg-red-100 border border-red-200"
      case "High": return "text-orange-800 bg-orange-100 border border-orange-200"
      case "Medium": return "text-yellow-800 bg-yellow-100 border border-yellow-200"
      case "Low": return "text-green-800 bg-green-100 border border-green-200"
      default: return "text-gray-800 bg-gray-100 border border-gray-200"
    }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Notifications</h1>
              <p className="text-gray-600">Stay updated with important parliamentary activities</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                <span className="text-gray-700">Home</span>
                <span className="mx-2">/</span>
                <span className="text-blue-600 font-medium">Notifications</span>
              </div>
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                Mark All Read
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

          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="p-4 md:p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <div className="relative w-full sm:w-auto">
                    <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search notifications..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 pr-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-80"
                    />
                  </div>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-auto"
                  >
                    <option value="">All Types</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Approval">Approval</option>
                    <option value="System">System</option>
                    <option value="Staff">Staff</option>
                  </select>
                </div>
                <button className="flex items-center px-6 py-3 border border-gray-200 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200 bg-white/70 backdrop-blur-sm">
                  <Filter className="w-5 h-5 mr-2 text-gray-600" />
                  <span className="font-medium text-gray-700">Filter</span>
                </button>
              </div>
            </div>

            <div className="p-4 md:p-6">
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg ${notification.read ? 'bg-gray-50 border-gray-200' : 'bg-gradient-to-r from-blue-50 to-white border-blue-200'}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className={`p-3 rounded-2xl ${getTypeColor(notification.type)} flex items-center justify-center`}>
                          {getTypeIcon(notification.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className={`font-bold ${notification.read ? 'text-gray-700' : 'text-gray-900'}`}>
                              {notification.title}
                            </h3>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            )}
                          </div>
                          <p className={`mb-3 ${notification.read ? 'text-gray-500' : 'text-gray-700'}`}>
                            {notification.message}
                          </p>
                          <div className="flex flex-wrap items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(notification.type)}`}>
                              {notification.type}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(notification.priority)}`}>
                              {notification.priority}
                            </span>
                            <div className="flex items-center text-sm text-gray-500">
                              <User className="w-4 h-4 mr-1" />
                              {notification.sender}
                            </div>
                            <div className="flex items-center text-sm text-gray-500">
                              <Clock className="w-4 h-4 mr-1" />
                              {notification.time}
                            </div>
                          </div>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600 ml-4">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
