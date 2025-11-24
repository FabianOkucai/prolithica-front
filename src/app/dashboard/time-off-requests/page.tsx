"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Search, Filter, ChevronLeft, ChevronRight, XCircle, Check, X } from "lucide-react"
import Link from 'next/link'
import { employees } from "@/lib/data"

export default function TimeOffRequestsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("All")
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState(null)

  const requests = [
    { employee: employees[0], date: "15-Dec-2024", days: "5", type: "Annual Leave", reason: "Family vacation", dateRequested: "22-Nov-2024", status: "Pending" },
    { employee: employees[1], date: "20-Dec-2024", days: "3", type: "Sick Leave", reason: "Medical appointment", dateRequested: "18-Nov-2024", status: "Approved" },
    { employee: employees[2], date: "02-Jan-2025", days: "2", type: "Personal Leave", reason: "Personal matters", dateRequested: "15-Nov-2024", status: "Approved" },
    { employee: employees[3], date: "10-Jan-2025", days: "1", type: "Emergency Leave", reason: "Family emergency", dateRequested: "08-Jan-2025", status: "Pending" },
    { name: "John K. Muthui", date: "19-Oct-2025", days: "2", vacation: "Vacation", reason: "View", dateRequested: "22-Sep-2025", status: "Approved" },
    { name: "John K. Muthui", date: "20-Oct-2025", days: "1", vacation: "Vacation", reason: "View", dateRequested: "22-Sep-2025", status: "Approved" }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved": return "text-green-800 bg-green-100 border border-green-200"
      case "Pending": return "text-yellow-800 bg-yellow-100 border border-yellow-200"
      case "Rejected": return "text-red-800 bg-red-100 border border-red-200"
      default: return "text-gray-800 bg-gray-100 border border-gray-200"
    }
  }

  const handleEmployeeClick = (employee) => {
    setSelectedEmployee(employee)
    setShowEditModal(true)
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Attendance Management</h1>
              <p className="text-gray-600">Track and manage staff attendance efficiently</p>
            </div>
            <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-gray-700">Home</span>
              <span className="mx-2">/</span>
              <span className="text-green-600 font-medium">Attendance</span>
            </div>
          </div>
          
          <div className="flex border-b border-gray-200 mb-8 bg-white rounded-t-3xl shadow-sm overflow-x-auto">
            <Link 
              href="/dashboard/timesheet" 
              className="px-6 py-4 text-gray-600 hover:text-green-600 hover:bg-green-50 transition-all duration-200 rounded-tl-3xl font-medium whitespace-nowrap"
            >
              Timesheet
            </Link>
            <button className="px-6 py-4 text-green-600 border-b-2 border-green-600 font-semibold bg-green-50 whitespace-nowrap">
              Time Off Requests
            </button>
            <Link 
              href="/dashboard/reports" 
              className="px-6 py-4 text-gray-600 hover:text-green-600 hover:bg-green-50 transition-all duration-200 font-medium whitespace-nowrap"
            >
              Reports
            </Link>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="p-4 md:p-6 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-pink-50">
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
                    <option value="All">Oct 25</option>
                    <option value="Budget">Nov 25</option>
                    <option value="Finance">Dec 25</option>
                  </select>
                </div>
                <button className="flex items-center px-6 py-3 border border-gray-200 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200 bg-white/70 backdrop-blur-sm">
                  <Filter className="w-5 h-5 mr-2 text-gray-600" />
                  <span className="font-medium text-gray-700">Filter</span>
                </button>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-3 border border-purple-200 flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900">
                  4 employees currently on leave (Oct-25)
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
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Leave Date</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Days</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Vacation</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Reason</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Date Requested</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Status</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {requests.map((request, index) => (
                    <tr key={index} className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-200 cursor-pointer" onClick={() => handleEmployeeClick(request)}>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm mr-4 shadow-lg">
                            JK
                          </div>
                          <span className="font-semibold text-gray-900">{request.employee?.name || request.name}</span>
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-gray-600 font-medium">{request.date}</td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium border border-blue-200">
                          {request.days}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-gray-700 font-medium">{request.type}</td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <button className="text-blue-600 hover:text-blue-800 transition-colors duration-150 font-medium hover:underline">
                          {request.reason}
                        </button> 
                      </td>

                      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-gray-600 font-medium">{request.dateRequested}</td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          <button className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl flex items-center justify-center text-sm hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                            <Check className="w-4 h-4" />
                          </button>
                          <button className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl flex items-center justify-center text-sm hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-4 md:px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 gap-4">
              <span className="text-sm font-medium text-gray-600">Showing 20 of 122 requests</span>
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

        {/* Edit Profile Modal - True Popup Style */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black bg-opacity-10 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-4 max-w-xs w-full shadow-2xl border border-gray-300">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Edit Request</h2>
                <button onClick={() => setShowEditModal(false)} className="text-gray-400 hover:text-gray-600">
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Name</label>
                  <input type="text" defaultValue="John K. Muthui" className="w-full px-2 py-1 border border-gray-200 rounded-lg text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Leave Date</label>
                  <input type="date" className="w-full px-2 py-1 border border-gray-200 rounded-lg text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Days</label>
                  <input type="number" defaultValue="5" className="w-full px-2 py-1 border border-gray-200 rounded-lg text-xs" />
                </div>
                <div className="flex space-x-2 pt-2">
                  <button className="flex-1 bg-green-600 text-white py-1 rounded-lg text-xs">Save</button>
                  <button onClick={() => setShowEditModal(false)} className="flex-1 bg-gray-200 text-gray-700 py-1 rounded-lg text-xs">Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
