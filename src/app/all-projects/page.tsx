"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Search, Filter, Plus, Calendar, Users, Clock, CheckCircle2, AlertCircle, MoreHorizontal } from "lucide-react"
import { useStorage } from "@/contexts/StorageContext"
import CreateProjectModal from "@/components/CreateProjectModal"
import ProtectedRoute from "@/components/ProtectedRoute"

export default function AllProjectsPage() {
  const { projects, teams, employees } = useStorage()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("")
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const getStatusColor = (status: string) => {
    return "text-gray-700 bg-white border border-gray-200 shadow-sm"
  }

  const getPriorityColor = (priority: string) => {
    return "text-gray-700 bg-white border border-gray-200 shadow-sm"
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus ? project.status === selectedStatus : true
    return matchesSearch && matchesStatus
  })

  // Helper to get team members initials for display
  const getProjectTeamMembers = (teamId: string) => {
    const team = teams.find(t => t.id === teamId)
    if (!team) return []
    // Mock: return members of the assigned team
    const memberIds = team.members || []
    return employees.filter(e => memberIds.includes(e.id)).map(e => e.initials)
  }

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-white overflow-hidden">
        <Sidebar />
        <CreateProjectModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />

        <main className="flex-1 p-4 md:p-8 overflow-y-auto h-full scrollbar-hide">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">All Projects</h1>
                <p className="text-gray-600">Comprehensive view of all parliamentary projects</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                  <span className="text-gray-700">Home</span>
                  <span className="mx-2">/</span>
                  <span className="text-green-600 font-medium">Projects</span>
                </div>
                <button
                  onClick={() => setIsCreateModalOpen(true)}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 flex items-center"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  New Project
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="p-4 md:p-6 border-b border-gray-100 bg-white">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <div className="relative w-full sm:w-auto">
                      <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search projects..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-12 pr-4 py-3 border border-green-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-80"
                      />
                    </div>
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="px-4 py-3 border border-green-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-auto"
                    >
                      <option value="">All Status</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="Planning">Planning</option>
                      <option value="Overdue">Overdue</option>
                    </select>
                  </div>
                  <button className="flex items-center px-6 py-3 border border-green-200 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200 bg-white/70 backdrop-blur-sm">
                    <Filter className="w-5 h-5 mr-2 text-gray-600" />
                    <span className="font-medium text-gray-700">Filter</span>
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="grid gap-6">
                  {filteredProjects.map((project) => {
                    const teamMembers = getProjectTeamMembers(project.teamId)
                    return (
                      <div key={project.id} className="bg-gradient-to-r from-white to-gray-50 rounded-2xl p-6 border border-green-200 hover:shadow-lg transition-all duration-200">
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
                              <span className="px-3 py-1 rounded-full text-sm font-medium text-gray-700 bg-white border border-gray-200 shadow-sm">
                                {project.category}
                              </span>
                              <div className="flex items-center text-sm text-gray-600">
                                <Calendar className="w-4 h-4 mr-1" />
                                {project.deadline}
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="flex -space-x-2">
                                  {teamMembers.slice(0, 4).map((initials, index) => (
                                    <div key={index} className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-xs border-2 border-white shadow-lg">
                                      {initials}
                                    </div>
                                  ))}
                                  {teamMembers.length > 4 && (
                                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold text-xs border-2 border-white">
                                      +{teamMembers.length - 4}
                                    </div>
                                  )}
                                </div>
                                <span className="text-sm text-gray-600">{teamMembers.length} members</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="text-sm font-medium text-gray-700">{project.progress}%</div>
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${project.progress}%` }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  {filteredProjects.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-gray-500 text-lg">No projects found matching your criteria.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
