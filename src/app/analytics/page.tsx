"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { TrendingUp, Users, FileText, Calendar, BarChart3, PieChart, Activity, Download } from "lucide-react"
import { employees, teams, projects, getAttendanceStats } from "@/lib/data"

export default function AnalyticsPage() {
  const attendanceStats = getAttendanceStats()
  const attendanceRate = Math.round((attendanceStats.available / attendanceStats.total) * 100)

  const stats = [
    { icon: <Users className="w-6 h-6 text-green-600" />, value: employees.length.toString(), label: "Total Users", change: "+2%", color: "bg-green-50", bgColor: "bg-white" },
    { icon: <FileText className="w-6 h-6 text-green-600" />, value: "1,247", label: "Documents", change: "+8%", color: "bg-green-50", bgColor: "bg-white" },
    { icon: <Calendar className="w-6 h-6 text-green-600" />, value: projects.length.toString(), label: "Active Projects", change: "+23%", color: "bg-green-50", bgColor: "bg-white" },
    { icon: <Activity className="w-6 h-6 text-green-600" />, value: `${attendanceRate}%`, label: "Attendance Rate", change: "+5%", color: "bg-green-50", bgColor: "bg-white" }
  ]

  const chartData = [
    { month: "Jan", users: 8, documents: 890, meetings: 120 },
    { month: "Feb", users: 9, documents: 950, meetings: 135 },
    { month: "Mar", users: 9, documents: 1020, meetings: 142 },
    { month: "Apr", users: 10, documents: 1100, meetings: 148 },
    { month: "May", users: 10, documents: 1180, meetings: 155 },
    { month: "Jun", users: employees.length, documents: 1247, meetings: 156 }
  ]

  const departmentStats = ['Budget', 'Finance', 'Legal', 'Admin'].map(dept => ({
    name: dept,
    count: employees.filter(emp => emp.department === dept).length,
    percentage: Math.round((employees.filter(emp => emp.department === dept).length / employees.length) * 100)
  }))

  const departmentData = [
    { name: "Budget", value: departmentStats.find(d => d.name === 'Budget')?.percentage || 0, color: "bg-green-600" },
    { name: "Finance", value: departmentStats.find(d => d.name === 'Finance')?.percentage || 0, color: "bg-green-600" },
    { name: "Legal", value: departmentStats.find(d => d.name === 'Legal')?.percentage || 0, color: "bg-green-600" },
    { name: "Admin", value: departmentStats.find(d => d.name === 'Admin')?.percentage || 0, color: "bg-gray-400" }
  ]

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-full scrollbar-hide">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Analytics & Reports</h1>
              <p className="text-gray-600">Comprehensive insights into parliamentary operations</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                <span className="text-gray-700">Home</span>
                <span className="mx-2">/</span>
                <span className="text-green-600 font-medium">Analytics</span>
              </div>
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-3xl font-medium hover:shadow-lg transition-all duration-200 flex items-center">
                <Download className="w-5 h-5 mr-2" />
                Export Report
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className={`${stat.bgColor} p-4 md:p-6 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-white/50`}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 md:p-4 rounded-2xl ${stat.color} text-white shadow-lg`}>
                    {stat.icon}
                  </div>
                  <div className="flex items-center text-green-600 text-sm font-medium">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {stat.change}
                  </div>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-xs md:text-sm font-medium text-gray-600">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Activity Chart */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Activity Overview</h3>
                  <p className="text-gray-600">Monthly activity trends</p>
                </div>
                <BarChart3 className="w-8 h-8 text-green-500" />
              </div>
              <div className="space-y-4">
                {chartData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 w-12">{data.month}</span>
                    <div className="flex-1 mx-4">
                      <div className="flex space-x-1">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${(data.users / 3000) * 100}%` }}
                          ></div>
                        </div>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${(data.documents / 1500) * 100}%` }}
                          ></div>
                        </div>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${(data.meetings / 200) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{data.users}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center space-x-6 mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600">Users</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600">Documents</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600">Meetings</span>
                </div>
              </div>
            </div>

            {/* Department Distribution */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Department Distribution</h3>
                <p className="text-gray-600">Staff allocation by department</p>
              </div>
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 42 42">
                    <circle cx="21" cy="21" r="15.915" fill="none" stroke="#f3f4f6" strokeWidth="3" />
                    {departmentData.map((dept, index) => {
                      const offset = departmentData.slice(0, index).reduce((sum, d) => sum + d.value, 0)
                      const circumference = 2 * Math.PI * 15.915
                      const strokeDasharray = `${(dept.value / 100) * circumference} ${circumference}`
                      const strokeDashoffset = -((offset / 100) * circumference)

                      return (
                        <circle
                          key={index}
                          cx="21"
                          cy="21"
                          r="15.915"
                          fill="none"
                          stroke={
                            dept.color === 'bg-green-500' ? '#10b981' :
                              dept.color === 'bg-green-500' ? '#10b981' :
                                dept.color === 'bg-green-500' ? '#8b5cf6' :
                                  dept.color === 'bg-orange-500' ? '#f97316' :
                                    '#6b7280'
                          }
                          strokeWidth="3"
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                          className="transition-all duration-500"
                        />
                      )
                    })}
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">100%</div>
                      <div className="text-sm text-gray-600">Total</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                {departmentData.map((dept, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-4 h-4 ${dept.color} rounded-full mr-3`}></div>
                      <span className="text-sm font-medium text-gray-700">{dept.name}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{dept.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Recent Activity</h3>
                <p className="text-gray-600">Latest system activities and updates</p>
              </div>
              <Activity className="w-8 h-8 text-gray-700" />
            </div>
            <div className="space-y-4">
              {[
                { action: "New document uploaded", user: "John Muthui", time: "2 hours ago", type: "upload" },
                { action: "Budget meeting completed", user: "Sarah Wanjiku", time: "4 hours ago", type: "meeting" },
                { action: "Report generated", user: "System", time: "6 hours ago", type: "report" },
                { action: "User account created", user: "David Kiprotich", time: "1 day ago", type: "user" }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-green-200">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center mr-4 bg-white text-gray-700 shadow-sm">
                      {activity.type === 'upload' ? <FileText className="w-5 h-5" /> :
                        activity.type === 'meeting' ? <Calendar className="w-5 h-5" /> :
                          activity.type === 'report' ? <BarChart3 className="w-5 h-5" /> :
                            <Users className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{activity.action}</div>
                      <div className="text-sm text-gray-600">by {activity.user}</div>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
