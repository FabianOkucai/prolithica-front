"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Search, Filter, Users, UserPlus, Crown, Star, MoreHorizontal, Plus } from "lucide-react"
import { getAttendanceStats } from "@/lib/data"
import { useStorage } from "@/contexts/StorageContext"
import CreateTeamModal from "@/components/CreateTeamModal"
import ProtectedRoute from "@/components/ProtectedRoute"

export default function TeamManagementPage() {
  const { teams, employees } = useStorage()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("")
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const attendanceStats = getAttendanceStats()
  const stats = [
    { icon: <Users className="w-6 h-6 text-green-600" />, value: teams.length, label: "Total Teams", color: "bg-green-50", bgColor: "bg-white" },
    { icon: <UserPlus className="w-6 h-6 text-green-600" />, value: employees.length, label: "Team Members", color: "bg-green-50", bgColor: "bg-white" },
    { icon: <Crown className="w-6 h-6 text-green-600" />, value: teams.filter(t => t.status === 'Active').length, label: "Active Teams", color: "bg-green-50", bgColor: "bg-white" },
    { icon: <Star className="w-6 h-6 text-green-600" />, value: teams.reduce((sum, team) => sum + (team.projects || 0), 0), label: "Active Projects", color: "bg-green-50", bgColor: "bg-white" }
  ]

  const getDepartmentColor = (department: string) => {
    return "text-gray-700 bg-white border border-gray-200 shadow-sm"
  }

  const getStatusColor = (status: string) => {
    return "text-gray-700 bg-white border border-gray-200 shadow-sm"
  }

  const filteredTeams = teams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      team.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = selectedDepartment ? team.department === selectedDepartment : true
    return matchesSearch && matchesDepartment
  })

  // Helper to get members for a team (mock implementation based on storage)
  const getTeamMembers = (teamId: string) => {
    // In a real app, we'd filter employees by teamId. 
    // Here we'll just mock it by picking a few employees based on the team ID hash or similar,
    // or if we had a teamId field in employees. 
    // For this demo, let's just return the leader + 2 randoms if not specified in our simple data model
    // But wait, our StorageContext 'Team' interface has 'members' array of IDs.
    if (teamId && teams.find(t => t.id === teamId)?.members) {
      const memberIds = teams.find(t => t.id === teamId)?.members || []
      return employees.filter(e => memberIds.includes(e.id))
    }
    return []
  }

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-white overflow-hidden">
        <Sidebar />
        <CreateTeamModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />

        <main className="flex-1 p-4 md:p-8 overflow-y-auto h-full scrollbar-hide">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Team Management</h1>
                <p className="text-gray-600">Organize and manage parliamentary teams</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                  <span className="text-gray-700">Home</span>
                  <span className="mx-2">/</span>
                  <span className="text-green-600 font-medium">Team Management</span>
                </div>
                <button
                  onClick={() => setIsCreateModalOpen(true)}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 flex items-center"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Create Team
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
                        placeholder="Search teams..."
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
                      <option value="">All Departments</option>
                      <option value="Budget">Budget</option>
                      <option value="Finance">Finance</option>
                      <option value="Legal">Legal</option>
                      <option value="Admin">Admin</option>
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
                  {filteredTeams.map((team) => {
                    const teamMembers = getTeamMembers(team.id)
                    return (
                      <div key={team.id} className="bg-gradient-to-r from-white to-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-200">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{team.name}</h3>
                                <p className="text-gray-600 mb-3">{team.description}</p>
                              </div>
                              <button className="text-gray-400 hover:text-gray-600">
                                <MoreHorizontal className="w-5 h-5" />
                              </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 mb-4">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDepartmentColor(team.department)}`}>
                                {team.department}
                              </span>
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(team.status)}`}>
                                {team.status}
                              </span>
                              <div className="flex items-center text-sm text-gray-600">
                                <Crown className="w-4 h-4 mr-1" />
                                {team.leader}
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <Star className="w-4 h-4 mr-1" />
                                {team.projects} projects
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="flex -space-x-2">
                                  {teamMembers.slice(0, 6).map((member, index) => (
                                    <div key={index} className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-xs border-2 border-white shadow-lg" title={member?.name}>
                                      {member?.initials}
                                    </div>
                                  ))}
                                  {teamMembers.length > 6 && (
                                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold text-xs border-2 border-white">
                                      +{teamMembers.length - 6}
                                    </div>
                                  )}
                                </div>
                                <span className="text-sm text-gray-600">{teamMembers.length} members</span>
                              </div>
                              <div className="flex space-x-2">
                                <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl font-medium hover:shadow-lg transition-all duration-200 text-sm">
                                  View Team
                                </button>
                                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-2xl font-medium hover:bg-gray-300 transition-all duration-200 text-sm">
                                  Edit
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  {filteredTeams.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-gray-500 text-lg">No teams found matching your criteria.</p>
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
