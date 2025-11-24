"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Search, Filter, Plus, MoreHorizontal, CheckCircle2, AlertCircle, Clock, Users, Calendar, FolderOpen } from "lucide-react"
import { projects, teams, getEmployeesByTeam } from "@/lib/data"

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("")

  const activeProjects = projects.filter(p => p.status === 'Active').length
  const completedProjects = projects.filter(p => p.status === 'Completed').length
  const onHoldProjects = projects.filter(p => p.status === 'On Hold').length

  const stats = [
    { icon: <FolderOpen className="w-6 h-6 text-gray-700" />, value: projects.length, label: "Total Projects", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <Clock className="w-6 h-6 text-gray-700" />, value: activeProjects, label: "Active", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <CheckCircle2 className="w-6 h-6 text-gray-700" />, value: completedProjects, label: "Completed", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <AlertCircle className="w-6 h-6 text-gray-700" />, value: onHoldProjects, label: "On Hold", color: "bg-white", bgColor: "bg-gray-50" }
  ]

  const projectsWithTeams = projects.map(project => {
    const team = teams.find(t => t.id === project.teamId)
    const teamMembers = team ? getEmployeesByTeam(team.id) : []
    return {
      ...project,
      team: team?.name || 'Unassigned',
      teamMembers: teamMembers.slice(0, 3),
      totalMembers: teamMembers.length
    }
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress": return "text-yellow-800 bg-yellow-100 border border-yellow-200"
      case "Completed": return "text-green-800 bg-green-100 border border-green-200"
      case "Overdue": return "text-red-800 bg-red-100 border border-red-200"
      default: return "text-gray-800 bg-gray-100 border border-gray-200"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "text-red-800 bg-red-100 border border-red-200"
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
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Project Management</h1>
              <p className="text-gray-600">Track and manage parliamentary projects efficiently</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                <span className="text-gray-700">Home</span>
                <span className="mx-2">/</span>
                <span className="text-blue-600 font-medium">Projects</span>
              </div>
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 flex items-center">
                <Plus className="w-5 h-5 mr-2" />
                New Project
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
                      placeholder="Search projects..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 pr-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-80"
                    />
                  </div>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-auto"
                  >
                    <option value="">All Status</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
                <button className="flex items-center px-6 py-3 border border-gray-200 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200 bg-white/70 backdrop-blur-sm">
                  <Filter className="w-5 h-5 mr-2 text-gray-600" />
                  <span className="font-medium text-gray-700">Filter</span>
                </button>
              </div>
            </div>

            <div className="p-4 md:p-6">
              <div className="grid gap-6">
                {projectsWithTeams.map((project) => (
                  <div key={project.id} className="bg-gradient-to-r from-white to-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-200">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
                            <p className="text-gray-600 mb-3">{project.description}</p>
                          </div>
                          <button className="text-gray-400 hover:text-gray-600">
                            <MoreHorizontal className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                            {project.status}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(project.priority)}`}>
                            {project.priority} Priority
                          </span>
                          <div className="flex items-center text-sm text-gray-600">
                            <Calendar className="w-4 h-4 mr-1" />
                            {project.deadline}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="flex -space-x-2">
                              {project.team.map((member, index) => (
                                <div key={index} className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-xs border-2 border-white shadow-lg">
                                  {member}
                                </div>
                              ))}
                            </div>
                            <span className="text-sm text-gray-600">{project.team.length} members</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="text-sm font-medium text-gray-700">{project.progress}%</div>
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${project.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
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
