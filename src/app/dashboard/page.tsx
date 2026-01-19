"use client"
import { useEffect, useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Users, FileText, Calendar, TrendingUp, Clock, CheckCircle, AlertTriangle, BarChart3, ArrowUpRight, Plus, ClockIcon, CheckSquare, Trash2 } from "lucide-react"
import { api } from '@/lib/api'
import LoadingState from '@/components/LoadingState'
import Link from 'next/link'
import { employees, teams, projects, getAttendanceStats } from "@/lib/data"
import ProtectedRoute from '@/components/ProtectedRoute'
import { useStorage } from "@/contexts/StorageContext"
import CreateTaskModal from "@/components/CreateTaskModal"

export default function DashboardPage() {
  const { tasks, updateTask, addTask } = useStorage()
  const [isLoading, setIsLoading] = useState(false)
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false)

  const attendanceStats = getAttendanceStats()
  const attendanceRate = Math.round((attendanceStats.available / attendanceStats.total) * 100)

  const defaultStats = [
    {
      icon: <Users className="w-6 h-6" />,
      value: employees.length,
      label: "Total Staff",
      change: "+2",
      changeType: "positive",
      color: "text-gray-900",
      bgColor: "bg-white",
      iconBg: "bg-green-50 text-green-600"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      value: 1247,
      label: "Documents",
      change: "+89",
      changeType: "positive",
      color: "text-gray-900",
      bgColor: "bg-white",
      iconBg: "bg-green-50 text-green-600"
    },
    {
      icon: <CheckSquare className="w-6 h-6" />,
      value: tasks.filter(t => t.status === 'Pending' || t.status === 'In Progress').length,
      label: "Active Tasks",
      change: "+5",
      changeType: "positive",
      color: "text-gray-900",
      bgColor: "bg-white",
      iconBg: "bg-green-50 text-green-600"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      value: `${attendanceRate}%`,
      label: "Attendance Rate",
      change: "+2%",
      changeType: "positive",
      color: "text-gray-900",
      bgColor: "bg-white",
      iconBg: "bg-green-50 text-green-600"
    }
  ]

  const [stats, setStats] = useState(defaultStats)

  // Update stats when tasks change
  useEffect(() => {
    setStats(prev => prev.map(stat => {
      if (stat.label === "Active Tasks") {
        return { ...stat, value: tasks.filter(t => t.status === 'Pending' || t.status === 'In Progress').length }
      }
      return stat
    }))
  }, [tasks])

  const quickActions = [
    {
      title: "Manage Attendance",
      description: "View and manage staff attendance records",
      href: "/dashboard/timesheet",
      icon: <Clock className="w-8 h-8 text-green-600" />,
      color: "bg-white border-gray-200 hover:border-green-300 hover:shadow-md"
    },
    {
      title: "Review Time-off Requests",
      description: "Approve or reject leave requests",
      href: "/dashboard/time-off-requests",
      icon: <Calendar className="w-8 h-8 text-green-600" />,
      color: "bg-white border-gray-200 hover:border-green-300 hover:shadow-md"
    },
    {
      title: "Generate Reports",
      description: "Create attendance and performance reports",
      href: "/dashboard/reports",
      icon: <BarChart3 className="w-8 h-8 text-green-600" />,
      color: "bg-white border-gray-200 hover:border-green-300 hover:shadow-md"
    },
    {
      title: "Schedule Meeting",
      description: "Plan parliamentary sessions and meetings",
      href: "/calendar",
      icon: <Calendar className="w-8 h-8 text-green-600" />,
      color: "bg-white border-gray-200 hover:border-green-300 hover:shadow-md"
    }
  ]

  const defaultRecentActivity = [
    {
      action: `${employees[1]?.name} submitted time-off request`,
      time: "2 hours ago",
      type: "request",
      user: employees[1]?.initials || "SW",
      priority: "normal"
    },
    {
      action: `${teams[0]?.name} meeting completed`,
      time: "4 hours ago",
      type: "meeting",
      user: "BC",
      priority: "high"
    },
    {
      action: "Monthly attendance report generated",
      time: "6 hours ago",
      type: "report",
      user: "SY",
      priority: "normal"
    },
    {
      action: `${employees[2]?.name} joined ${teams[2]?.name}`,
      time: "1 day ago",
      type: "user",
      user: employees[2]?.initials || "DK",
      priority: "low"
    }
  ]

  const [recentActivity, setRecentActivity] = useState(defaultRecentActivity)

  const defaultUpcomingEvents = [
    {
      title: "Budget Review Meeting",
      time: "10:00 AM",
      attendees: 12,
      location: "Conference Room A",
      status: "confirmed"
    },
    {
      title: "Parliamentary Session",
      time: "2:00 PM",
      attendees: 45,
      location: "Main Hall",
      status: "confirmed"
    },
    {
      title: "Committee Planning",
      time: "4:30 PM",
      attendees: 8,
      location: "Room B",
      status: "pending"
    }
  ]

  const [upcomingEvents, setUpcomingEvents] = useState(defaultUpcomingEvents)

  useEffect(() => {
    let mounted = true

    const fetchDashboard = async () => {
      setIsLoading(true)
      try {
        const [statsRes, activitiesRes, eventsRes] = await Promise.allSettled([
          api.get('/dashboard/stats'),
          api.get('/activities'),
          api.get('/events')
        ])

        if (!mounted) return

        if (statsRes.status === 'fulfilled' && statsRes.value?.data) {
          // expect array of stats similar to defaultStats
          setStats(statsRes.value.data)
        }

        if (activitiesRes.status === 'fulfilled' && activitiesRes.value?.data) {
          setRecentActivity(activitiesRes.value.data)
        }

        if (eventsRes.status === 'fulfilled' && eventsRes.value?.data) {
          setUpcomingEvents(eventsRes.value.data)
        }
      } catch (err) {
        // silently fallback to defaults
        console.error('Dashboard fetch error', err)
      } finally {
        if (mounted) setIsLoading(false)
      }
    }

    fetchDashboard()

    return () => { mounted = false }
  }, [])

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'request': return <FileText className="w-5 h-5 text-gray-700" />
      case 'meeting': return <Users className="w-5 h-5 text-gray-700" />
      case 'report': return <BarChart3 className="w-5 h-5 text-gray-700" />
      case 'user': return <Users className="w-5 h-5 text-gray-700" />
      default: return <FileText className="w-5 h-5 text-gray-700" />
    }
  }

  const getPriorityColor = (priority: string) => {
    return 'bg-white border border-gray-200 text-gray-700 shadow-sm'
  }

  const handleToggleTask = (taskId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'Completed' ? 'Pending' : 'Completed'
    updateTask(taskId, { status: newStatus as any })
  }

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-white overflow-hidden">
        <Sidebar />
        <CreateTaskModal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} />

        <main className="flex-1 lg:ml-0 overflow-y-auto h-full scrollbar-hide">
          {isLoading ? (
            <LoadingState />
          ) : (
            <div className="p-4 lg:p-8 max-w-7xl mx-auto">
              {/* Header */}
              <div className="mb-8 animate-fade-in">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                  <div>
                    <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2 tracking-tight">
                      Dashboard Overview
                    </h1>
                    <p className="text-gray-600 text-lg">
                      Welcome back! Here's what's happening in parliament today.
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Button
                      onClick={() => setIsTaskModalOpen(true)}
                      size="sm"
                      className="gap-2 bg-green-600 hover:bg-green-700 rounded-3xl"
                    >
                      <Plus className="w-4 h-4" />
                      New Task
                    </Button>
                  </div>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <Card
                    key={index}
                    className={`${stat.bgColor} border-0 animate-slide-up`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-apple-lg ${stat.iconBg} shadow-inner-apple`}>
                          <div className="text-gray-700">
                            {stat.icon}
                          </div>
                        </div>
                        <Badge
                          variant={stat.changeType === 'positive' ? 'success' : 'error'}
                          size="sm"
                          className="font-semibold"
                        >
                          {stat.change}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-gray-900 mb-1 tracking-tight">
                          {stat.value.toLocaleString()}
                        </p>
                        <p className="text-sm font-medium text-gray-600">
                          {stat.label}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* My Tasks Section */}
              <div className="mb-8 animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 tracking-tight">My Tasks</h2>
                  <Button variant="ghost" size="sm" className="text-green-600 hover:text-gray-700">
                    View All
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {tasks.slice(0, 3).map((task) => (
                    <Card key={task.id} className="border-2 hover:border-green-200 transition-all duration-200">
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <Badge className={getPriorityColor(task.priority)}>
                            {task.priority}
                          </Badge>
                          <span className="text-xs text-gray-500 flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {task.dueDate}
                          </span>
                        </div>
                        <h3 className={`text-lg font-semibold mb-2 ${task.status === 'Completed' ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                          {task.title}
                        </h3>
                        <div className="flex items-center justify-between mt-4">
                          <span className={`text-sm px-2 py-1 rounded-full ${task.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                            {task.status}
                          </span>
                          <button
                            onClick={() => handleToggleTask(task.id, task.status)}
                            className={`p-2 rounded-full transition-colors ${task.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400 hover:bg-green-50 hover:text-green-500'}`}
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {tasks.length === 0 && (
                    <div className="col-span-3 p-8 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                      <CheckSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500">No tasks yet. Create one to get started!</p>
                      <Button
                        onClick={() => setIsTaskModalOpen(true)}
                        variant="outline"
                        className="mt-4"
                      >
                        Create Task
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mb-8 animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Quick Actions</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {quickActions.map((action, index) => (
                    <Link key={index} href={action.href}>
                      <Card className={`${action.color} border-2 transition-all duration-300 hover:scale-105 active:scale-95`}>
                        <CardContent className="p-6">
                          <div className="mb-4">
                            {action.icon}
                          </div>
                          <CardTitle className="text-lg mb-2">{action.title}</CardTitle>
                          <CardDescription className="text-gray-600">
                            {action.description}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Activity */}
                <Card className="animate-slide-up">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">Recent Activity</CardTitle>
                      <Link href="/notifications">
                        <Button variant="ghost" size="sm" className="text-green-600 hover:text-gray-700">
                          View All
                          <ArrowUpRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <div
                          key={index}
                          className="flex items-start space-x-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all duration-200 cursor-pointer group border border-green-200"
                        >
                          <div className="flex-shrink-0 w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-200">
                            {getActivityIcon(activity.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 mb-1">
                              {activity.action}
                            </p>
                            <div className="flex items-center gap-2">
                              <p className="text-xs text-gray-500">{activity.time}</p>
                              <Badge
                                variant={activity.priority === 'high' ? 'error' : activity.priority === 'normal' ? 'info' : 'default'}
                                size="sm"
                              >
                                {activity.priority}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-white text-xs font-medium">{activity.user}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Upcoming Events */}
                <Card className="animate-slide-up" style={{ animationDelay: '200ms' }}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">Today's Schedule</CardTitle>
                      <Link href="/calendar">
                        <Button variant="ghost" size="sm" className="text-green-600 hover:text-gray-700">
                          View Calendar
                          <ArrowUpRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {upcomingEvents.map((event, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-apple-lg hover:bg-gray-100 transition-all duration-200 cursor-pointer group"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                                {event.title}
                              </h4>
                              <Badge
                                variant={event.status === 'confirmed' ? 'success' : 'warning'}
                                size="sm"
                              >
                                {event.status}
                              </Badge>
                            </div>
                            <div className="flex items-center text-sm text-gray-600 gap-4">
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {event.time}
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                {event.attendees} attendees
                              </span>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">{event.location}</p>
                          </div>
                          <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                            Join
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  )
}

