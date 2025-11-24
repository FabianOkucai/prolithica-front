"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Search, Filter, Users, UserPlus, Shield, Activity, MoreHorizontal, Edit, Trash2 } from "lucide-react"
import { employees, getAttendanceStats } from "@/lib/data"

export default function UserManagementPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRole, setSelectedRole] = useState("")
  
  const attendanceStats = getAttendanceStats()
  const activeUsers = employees.filter(emp => emp.status !== 'Out-of-office').length
  const adminUsers = employees.filter(emp => emp.role.includes('Chair') || emp.role.includes('Manager')).length

  const stats = [
    { icon: <Users className="w-6 h-6 text-gray-700" />, value: employees.length, label: "Total Users", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <UserPlus className="w-6 h-6 text-gray-700" />, value: 2, label: "New This Month", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <Shield className="w-6 h-6 text-gray-700" />, value: adminUsers, label: "Administrators", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <Activity className="w-6 h-6 text-gray-700" />, value: activeUsers, label: "Active Users", color: "bg-white", bgColor: "bg-gray-50" }
  ]

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Administrator": return "text-red-800 bg-red-100 border border-red-200"
      case "Manager": return "text-blue-800 bg-blue-100 border border-blue-200"
      case "Staff": return "text-green-800 bg-green-100 border border-green-200"
      default: return "text-gray-800 bg-gray-100 border border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "text-green-800 bg-green-100 border border-green-200"
      case "Inactive": return "text-red-800 bg-red-100 border border-red-200"
      case "Pending": return "text-yellow-800 bg-yellow-100 border border-yellow-200"
      default: return "text-gray-800 bg-gray-100 border border-gray-200"
    }
  }

  const getDepartmentColor = (department: string) => {
    switch (department) {
      case "Budget": return "text-blue-800 bg-blue-100 border border-blue-200"
      case "Finance": return "text-green-800 bg-green-100 border border-green-200"
      case "Legal": return "text-purple-800 bg-purple-100 border border-purple-200"
      case "Admin": return "text-orange-800 bg-orange-100 border border-orange-200"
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
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">User Management</h1>
              <p className="text-gray-600">Manage user accounts and permissions</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-green-600 text-white px-6 py-3 rounded-3xl font-medium hover:bg-green-700 hover:shadow-lg transition-all duration-200 flex items-center">
                <UserPlus className="w-5 h-5 mr-2" />
                Add User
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
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 pr-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-80"
                    />
                  </div>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-auto"
                  >
                    <option value="">All Roles</option>
                    <option value="Administrator">Administrator</option>
                    <option value="Manager">Manager</option>
                    <option value="Staff">Staff</option>
                  </select>
                </div>
                <button className="flex items-center px-6 py-3 border border-gray-200 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200 bg-white/70 backdrop-blur-sm">
                  <Filter className="w-5 h-5 mr-2 text-gray-600" />
                  <span className="font-medium text-gray-700">Filter</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
                  <tr>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">User</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Role</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Department</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Status</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Last Login</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Join Date</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {employees.map((user) => (
                    <tr key={user.id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200">
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm mr-4 shadow-lg">
                            {user.initials}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-600">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(user.role)}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDepartmentColor(user.department)}`}>
                          {user.department}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(user.status === 'Available' ? 'Active' : 'Inactive')}`}>
                          {user.status === 'Available' ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-gray-600 font-medium">2 hours ago</td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-gray-600 font-medium">{new Date(user.joinDate).toLocaleDateString()}</td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          <button className="p-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button className="p-2 bg-gray-200 text-gray-600 rounded-2xl hover:bg-gray-300 transition-all duration-200">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
