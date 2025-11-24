"use client"
import React, { useState } from "react"
import Sidebar from "@/components/Sidebar"
import Link from "next/link"
import { Clock, Users, CheckCircle, Calendar, Search, Filter, ChevronDown, XCircle, ChevronLeft, ChevronRight } from "lucide-react"
import { employees, getAttendanceStats } from "@/lib/data"

export default function TimesheetPage() {
  const [selectedDepartment, setSelectedDepartment] = useState("Department")
  const [selectedStatus, setSelectedStatus] = useState("Status")
  const [searchTerm, setSearchTerm] = useState("")
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState(null)

  const attendanceStats = getAttendanceStats()
  const stats = [
    { 
      icon: <CheckCircle className="w-6 h-6 text-gray-700" />, 
      value: attendanceStats.available, 
      label: "Available", 
      bgColor: "bg-green-50",
      iconBg: "bg-green-100"
    },
    { 
      icon: <Clock className="w-6 h-6 text-gray-700" />, 
      value: attendanceStats.unavailable, 
      label: "Unavailable", 
      bgColor: "bg-red-50",
      iconBg: "bg-red-100"
    },
    { 
      icon: <Calendar className="w-6 h-6 text-gray-700" />, 
      value: attendanceStats.comingLate, 
      label: "Coming late", 
      bgColor: "bg-yellow-50",
      iconBg: "bg-yellow-100"
    },
    { 
      icon: <Users className="w-6 h-6 text-gray-700" />, 
      value: attendanceStats.outOfOffice, 
      label: "Out-of-office", 
      bgColor: "bg-gray-50",
      iconBg: "bg-gray-100"
    }
  ]

  const handleEmployeeClick = (employee) => {
    setSelectedEmployee(employee)
    setShowEditModal(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available": return "text-green-600"
      case "Unavailable": return "text-red-600"
      case "Coming late": return "text-yellow-600"
      case "Out-of-office": return "text-gray-600"
      default: return "text-gray-600"
    }
  }

  const getStatusDot = (status: string) => {
    switch (status) {
      case "Available": return "bg-green-500"
      case "Unavailable": return "bg-red-500"
      case "Coming late": return "bg-yellow-500"
      case "Out-of-office": return "bg-gray-500"
      default: return "bg-gray-500"
    }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />
      
      <main className="flex-1 p-4 md:p-8">
        <div className="mb-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Attendance Management
              </h1>
              <p className="text-gray-600">
                Track and manage staff attendance efficiently
              </p>
            </div>
            <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-gray-700">Home</span>
              <span className="mx-2">/</span>
              <span className="text-green-600 font-medium">Attendance</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-8 bg-white rounded-t-3xl shadow-sm overflow-x-auto">
            <button className="px-6 py-4 text-green-600 border-b-2 border-green-600 font-semibold bg-green-50 whitespace-nowrap rounded-tl-3xl">
              Timesheet
            </button>
            <Link href="/dashboard/time-off-requests" className="px-6 py-4 text-gray-600 hover:text-green-600 hover:bg-green-50 transition-all duration-200 font-medium whitespace-nowrap">
              Time Off Requests
              <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full ml-2">1</span>
            </Link>
            <Link href="/dashboard/reports" className="px-6 py-4 text-gray-600 hover:text-green-600 hover:bg-green-50 transition-all duration-200 font-medium whitespace-nowrap">
              Reports
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className={`${stat.bgColor} p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-200`}>
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-2xl ${stat.iconBg} shadow-md`}>
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-8">
            {/* Main Content */}
            <div className="flex-1">
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                      <div className="relative w-full sm:w-auto">
                        <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search employee name..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-12 pr-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-80"
                        />
                      </div>
                      
                      <select 
                        value={selectedDepartment}
                        onChange={(e) => setSelectedDepartment(e.target.value)}
                        className="px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-auto"
                      >
                        <option>Department</option>
                        <option>Budget</option>
                        <option>Finance</option>
                        <option>Legal</option>
                      </select>

                      <select 
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-auto"
                      >
                        <option>Status</option>
                        <option>Available</option>
                        <option>Unavailable</option>
                        <option>Coming late</option>
                        <option>Out-of-office</option>
                      </select>
                    </div>

                    <button className="flex items-center px-6 py-3 border border-gray-200 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200 bg-white/70 backdrop-blur-sm">
                      <Filter className="w-5 h-5 mr-2 text-gray-600" />
                      <span className="font-medium text-gray-700">Filter</span>
                    </button>
                  </div>
                  <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-3 border border-green-200 flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">
                      {attendanceStats.available} employees currently available
                    </p>
                    <button className="text-green-600 hover:text-green-700 font-medium text-sm">
                      View All
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
                      <tr>
                        <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Name</th>
                        <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Email</th>
                        <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Department</th>
                        <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Role</th>
                        <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                      {employees.map((employee, index) => (
                        <tr key={index} className="hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 transition-all duration-200 cursor-pointer" onClick={() => handleEmployeeClick(employee)}>
                          <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm mr-4 shadow-lg cursor-pointer hover:scale-105 transition-transform duration-200">
                                {employee.initials}
                              </div>
                              <span className="font-semibold text-gray-900">{employee.name}</span>
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-4 whitespace-nowrap text-gray-600 font-medium">{employee.email}</td>
                          <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 bg-gradient-to-r from-green-100 to-green-200 text-green-800 rounded-full text-sm font-medium border border-green-300">
                              {employee.department}
                            </span>
                          </td>
                          <td className="px-4 md:px-6 py-4 whitespace-nowrap text-gray-700 font-medium">{employee.role}</td>
                          <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-2">
                              <div className={`w-2 h-2 rounded-full ${getStatusDot(employee.status)}`}></div>
                              <span className={`font-medium ${getStatusColor(employee.status)}`}>
                                {employee.status}
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Pagination */}
                <div className="px-4 md:px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 gap-4">
                  <span className="text-sm font-medium text-gray-600">
                    Showing <span className="font-bold">{employees.length}</span> of <span className="font-bold">{employees.length}</span> employees
                  </span>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm font-medium text-gray-600">Show 20 records per page</span>
                    <div className="flex space-x-2">
                      <button className="p-2 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200 border border-gray-200">
                        <ChevronLeft className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200 border border-gray-200">
                        <ChevronRight className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Stats - Enlarged */}
            <div className="w-96">
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
                <h3 className="font-bold text-xl text-gray-900 mb-2">Arrival Times</h3>
                <p className="text-sm text-gray-500 mb-8">for available employees</p>
                
                {/* Perfect Circle Chart */}
                <div className="flex items-center justify-center mb-8">
                  <div className="relative w-48 h-48">
                    <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 42 42">
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="3"
                      />
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="3"
                        strokeDasharray="65 100"
                        strokeDashoffset="0"
                      />
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="3"
                        strokeDasharray="20 100"
                        strokeDashoffset="-65"
                      />
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="3"
                        strokeDasharray="15 100"
                        strokeDashoffset="-85"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-gray-900">{attendanceStats.available}/{attendanceStats.total}</div>
                        <div className="text-sm text-gray-500 font-medium">available</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrival Stats */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-2xl border border-green-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full shadow-sm"></div>
                      <span className="text-sm font-medium text-gray-700">40 arrived by 9 AM</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-2xl border border-yellow-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-yellow-500 rounded-full shadow-sm"></div>
                      <span className="text-sm font-medium text-gray-700">15 arrived by 11 AM</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-red-50 rounded-2xl border border-red-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-red-500 rounded-full shadow-sm"></div>
                      <span className="text-sm font-medium text-gray-700">3 arrived by 1 PM</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600 mb-3">Average Arrival Time</p>
                    <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl px-6 py-4 inline-block border border-green-200 shadow-sm">
                      <span className="font-bold text-xl text-gray-900">8:35 AM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Centered Edit Profile Popup with Semi-transparent Overlay */}
        {showEditModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Semi-transparent overlay - timesheet visible but dimmed */}
            <div className="absolute inset-0 bg-gray-500 bg-opacity-30"></div>
            
            {/* Centered popup */}
            <div className="relative bg-white rounded-2xl p-6 w-96 shadow-2xl border border-gray-300 animate-scale-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">Change Status</h3>
                <button onClick={() => setShowEditModal(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3 shadow-lg">
                  {selectedEmployee?.initials || 'JK'}
                </div>
                <h4 className="text-lg font-semibold text-gray-900">{selectedEmployee?.name || 'John Kamau Mutua'}</h4>
                <p className="text-sm text-gray-500">Currently <span className="font-medium">{selectedEmployee?.status || 'out-of-office'}</span></p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <button className="px-4 py-3 bg-green-100 text-green-800 rounded-xl text-sm font-medium hover:bg-green-200 border border-green-300 transition-colors">
                  Available
                </button>
                <button className="px-4 py-3 bg-red-100 text-red-800 rounded-xl text-sm font-medium hover:bg-red-200 border border-red-300 transition-colors">
                  Unavailable
                </button>
                <button className="px-4 py-3 bg-gray-100 text-gray-800 rounded-xl text-sm font-medium hover:bg-gray-200 border border-gray-300 transition-colors">
                  Out-of-office
                </button>
                <button className="px-4 py-3 bg-yellow-100 text-yellow-800 rounded-xl text-sm font-medium hover:bg-yellow-200 border border-yellow-300 transition-colors">
                  Coming late
                </button>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason for change</label>
                <textarea 
                  placeholder="Please provide the reason for the status change"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm h-20 resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="flex space-x-3">
                <button onClick={() => setShowEditModal(false)} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl text-sm font-medium hover:bg-gray-300 transition-colors">
                  Cancel
                </button>
                <button className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl text-sm font-medium hover:shadow-lg transition-all">
                  Update Status
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
