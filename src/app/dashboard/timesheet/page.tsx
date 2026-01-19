"use client"
import React, { useState } from "react"
import Sidebar from "@/components/Sidebar"
import Link from "next/link"
import Image from "next/image"
import { Clock, Users, CheckCircle, Calendar, Search, Filter, ChevronDown, XCircle, ChevronLeft, ChevronRight, Download, LayoutList, CalendarDays, PieChart, Eye, Pencil } from "lucide-react"
import { employees, getAttendanceStats, Employee } from "@/lib/data"
import EditStatusModal from "@/components/EditStatusModal"

export default function TimesheetPage() {
  const [selectedDepartment, setSelectedDepartment] = useState("Department")
  const [selectedStatus, setSelectedStatus] = useState("Status")
  const [searchTerm, setSearchTerm] = useState("")
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const attendanceStats = getAttendanceStats()

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = selectedDepartment === "Department" || employee.department === selectedDepartment
    const matchesStatus = selectedStatus === "Status" || employee.status === selectedStatus
    return matchesSearch && matchesDepartment && matchesStatus
  })

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentEmployees = filteredEmployees.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage)

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }

  const stats = [
    {
      img: "/assets/timesheet page/available.png",
      value: "58",
      label: "Available",
      bgColor: "bg-[#E6F9F3]",
      valueColor: "text-[#10B981]",
      type: "crescent"
    },
    {
      img: "/assets/timesheet page/unavailable.png",
      value: "10",
      label: "Unavailable",
      bgColor: "bg-[#FF0000]/10",
      valueColor: "text-[#EF4444]",
      type: "circle"
    },
    {
      img: "/assets/timesheet page/cominglate.png",
      value: "22",
      label: "Coming late",
      bgColor: "bg-[#F59E0B]/10",
      valueColor: "text-[#F59E0B]",
      type: "circle"
    },
    {
      img: "/assets/timesheet page/outofoffice.png",
      value: "5",
      label: "Out-of-office",
      bgColor: "bg-[#E5E7EB]",
      valueColor: "text-[#6B7280]",
      type: "circle"
    }
  ]

  const handleEmployeeClick = (employee: Employee) => {
    setSelectedEmployee(employee)
    setShowEditModal(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'text-green-600'
      case 'Unavailable': return 'text-red-500'
      case 'Coming late': return 'text-yellow-500'
      case 'Out-of-office': return 'text-gray-500'
      default: return 'text-gray-700'
    }
  }

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-500'
      case 'Unavailable': return 'bg-red-500'
      case 'Coming late': return 'bg-yellow-500'
      case 'Out-of-office': return 'bg-gray-400'
      default: return 'bg-gray-400'
    }
  }

  return (
    <div className="flex h-screen bg-[#F9FAFB] overflow-hidden">
      <Sidebar />

      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-full scrollbar-hide">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Attendance Management
            </h1>
            <p className="text-gray-500 text-sm">
              Track and manage user attendance
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center space-x-10 mt-10 mb-8">
            <button className="flex items-center space-x-2 pb-3 border-b-2 border-green-600 text-green-600 font-bold text-sm">
              <LayoutList className="w-5 h-5" />
              <span>Timesheet</span>
            </button>
            <Link href="/dashboard/time-off-requests" className="flex items-center space-x-2 pb-3 border-b-2 border-transparent text-gray-400 font-bold text-sm hover:text-gray-600 transition-colors">
              <CalendarDays className="w-5 h-5" />
              <span>Time Off Requests</span>
              <span className="bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded-full">1</span>
            </Link>
            <Link href="/dashboard/reports" className="flex items-center space-x-2 pb-3 border-b-2 border-transparent text-gray-400 font-bold text-sm hover:text-gray-600 transition-colors">
              <PieChart className="w-5 h-5" />
              <span>Reports</span>
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              {/* Stats Cards - Compact Width & Crescent Style */}
              <div className="flex flex-wrap gap-4 mb-8">
                {stats.map((stat: any, index: number) => (
                  <div
                    key={index}
                    className="bg-white rounded-[16px] flex items-center h-[82px] w-full sm:w-[210px] shadow-sm border border-gray-100 overflow-hidden relative group hover:shadow-md transition-shadow duration-300"
                  >
                    {/* Background Shape Logic */}
                    {stat.type === "crescent" ? (
                      <div
                        className={`absolute left-0 top-0 h-full w-[38%] ${stat.bgColor} opacity-100`}
                        style={{
                          clipPath: 'path("M0 0 H50 Q20 41 50 82 H0 Z")'
                        }}
                      ></div>
                    ) : (
                      <div className="flex items-center justify-center w-[40%] h-full shrink-0 relative">
                        <div className={`w-14 h-14 rounded-full ${stat.bgColor} flex items-center justify-center opacity-100`}>
                          <Image
                            src={stat.img}
                            alt={stat.label}
                            width={28}
                            height={28}
                            className="object-contain"
                          />
                        </div>
                      </div>
                    )}

                    <div className={`relative z-10 flex items-center w-full ${stat.type === 'crescent' ? 'pl-5' : ''} flex-1`}>
                      {stat.type === "crescent" && (
                        <div className="w-8 h-8 flex items-center justify-center shrink-0">
                          <Image
                            src={stat.img}
                            alt={stat.label}
                            width={30}
                            height={30}
                            className="object-contain"
                          />
                        </div>
                      )}

                      {/* Text Content */}
                      <div className={`${stat.type === 'crescent' ? 'ml-4' : 'ml-0'} flex-1`}>
                        <p className={`text-xl font-black ${stat.valueColor} leading-none mb-0.5`}>
                          {stat.value}
                        </p>
                        <p className="text-[10px] font-bold text-gray-400 tracking-tight uppercase whitespace-nowrap">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 overflow-hidden">
                {/* Search and Filter Row */}
                <div className="p-5 border-b border-gray-50 bg-white">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                      <div className="relative w-full sm:w-72">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Employee name"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-2 bg-[#F9FAFB] border border-gray-200 rounded-full focus:outline-none focus:ring-1 focus:ring-green-500 text-sm w-full"
                        />
                      </div>
                      <div className="relative w-full sm:w-36">
                        <select
                          value={selectedDepartment}
                          onChange={(e) => setSelectedDepartment(e.target.value)}
                          className="appearance-none pl-4 pr-10 py-2 bg-[#F9FAFB] border border-gray-200 rounded-full focus:outline-none focus:ring-1 focus:ring-green-500 text-sm w-full cursor-pointer"
                        >
                          <option>Department</option>
                          <option>Budget</option>
                          <option>Finance</option>
                          <option>Legal</option>
                        </select>
                        <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </div>
                      <div className="relative w-full sm:w-32">
                        <select
                          value={selectedStatus}
                          onChange={(e) => setSelectedStatus(e.target.value)}
                          className="appearance-none pl-4 pr-10 py-2 bg-[#F9FAFB] border border-gray-200 rounded-full focus:outline-none focus:ring-1 focus:ring-green-500 text-sm w-full cursor-pointer"
                        >
                          <option>Status</option>
                          <option>Available</option>
                          <option>Unavailable</option>
                          <option>Coming late</option>
                          <option>Out-of-office</option>
                        </select>
                        <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    <button className="flex items-center px-4 py-2 border border-gray-100 rounded-xl hover:bg-gray-50 transition-all font-medium text-xs bg-[#F9FAFB]">
                      <div className="relative flex items-center">
                        <Image
                          src="/assets/timesheet page/filter.png"
                          alt="Filter"
                          width={18}
                          height={18}
                          className="object-contain"
                        />
                        <span className="absolute -top-2 -right-2 bg-gray-200 text-gray-700 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">1</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto px-5 pb-6">
                  <table className="w-full border-separate border-spacing-y-0">
                    <thead>
                      <tr className="bg-transparent">
                        <th className="bg-[#DCEBFF] rounded-l-[20px] px-8 py-3 text-left text-[13px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Name</th>
                        <th className="bg-[#DCEBFF] px-8 py-3 text-left text-[13px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Email</th>
                        <th className="bg-[#DCEBFF] px-8 py-3 text-left text-[13px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Department</th>
                        <th className="bg-[#DCEBFF] px-8 py-3 text-left text-[13px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Role</th>
                        <th className="bg-[#DCEBFF] rounded-r-[20px] px-8 py-3 text-left text-[13px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {currentEmployees.map((employee, index) => (
                        <tr
                          key={index}
                          className="hover:bg-gray-50 group transition-all duration-200 cursor-pointer"
                          onClick={() => handleEmployeeClick(employee)}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-8 h-8 rounded-full bg-[#FEF3C7] flex items-center justify-center text-[#92400E] font-bold text-xs mr-3">
                                {employee.initials}
                              </div>
                              <span className="text-sm font-medium text-gray-900">{employee.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{employee.email}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 bg-[#D1FAE5] text-[#065F46] rounded-md text-[11px] font-bold">
                              {employee.department}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{employee.role}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <div className={`w-1.5 h-1.5 rounded-full ${getStatusDot(employee.status)}`}></div>
                                <span className={`text-xs font-semibold ${getStatusColor(employee.status)}`}>
                                  {employee.status}
                                </span>
                              </div>
                              <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Eye className="w-4 h-4 text-gray-400 hover:text-green-600" />
                                <Pencil className="w-4 h-4 text-yellow-600 hover:text-yellow-700" />
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="px-6 py-4 flex items-center justify-between bg-white border-t border-gray-50">
                  <span className="text-xs font-medium text-gray-500">
                    Showing <span className="text-gray-900 font-bold">20</span> of <span className="text-gray-900 font-bold">{filteredEmployees.length}</span>
                  </span>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-xs text-gray-500 font-medium">
                      Show
                      <select className="mx-2 bg-transparent border-none focus:ring-0 text-gray-900 font-bold cursor-pointer">
                        <option>20</option>
                        <option>50</option>
                      </select>
                      records per page
                    </div>
                    <div className="flex space-x-1">
                      <button onClick={handlePrevPage} className="p-1 rounded-md hover:bg-gray-100 text-gray-400">
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button onClick={handlePrevPage} className="p-1 rounded-md hover:bg-gray-100 text-gray-600">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel - Arrivals */}
            <div className="w-full lg:w-[320px]">
              <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-6 flex flex-col items-center">
                <div className="text-center mb-6 w-full flex flex-col items-center">
                  <h3 className="text-lg font-bold text-gray-800 mb-0.5">Arrival Times</h3>
                  <p className="text-[10px] font-medium text-gray-400 capitalize mb-1.5">For available employees</p>
                  <div className="w-10 h-[3px] bg-[#008037] rounded-full"></div>
                </div>

                {/* Donut Gauge */}
                <div className="relative flex items-center justify-center mb-8 w-full">
                  <div className="w-40 h-40">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      {/* Grey background circle */}
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#F3F4F6" strokeWidth="16" />
                      {/* Green Segment (Left side) */}
                      <circle
                        cx="50" cy="50" r="40" fill="none"
                        stroke="#008037" strokeWidth="16"
                        strokeDasharray="140 251.2"
                        strokeDashoffset="-120"
                        strokeLinecap="round"
                      />
                      {/* Yellow Segment (Top Right) */}
                      <circle
                        cx="50" cy="50" r="40" fill="none"
                        stroke="#D4B62C" strokeWidth="16"
                        strokeDasharray="60 251.2"
                        strokeDashoffset="-10"
                        strokeLinecap="round"
                      />
                      {/* Red Segment (Bottom Right) */}
                      <circle
                        cx="50" cy="50" r="40" fill="none"
                        stroke="#B91C1C" strokeWidth="16"
                        strokeDasharray="30 251.2"
                        strokeDashoffset="-80"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pt-1.5">
                      <span className="text-2xl font-bold text-gray-800 leading-none">58/95</span>
                      <span className="text-[10px] font-medium text-gray-400 capitalize mt-1">available</span>
                    </div>
                  </div>
                </div>

                {/* Benchmarks */}
                <div className="w-full space-y-4 mb-8 px-2">
                  <div className="flex items-center">
                    <div className="w-1.5 h-8 bg-[#4BAE71] rounded-full mr-4"></div>
                    <p className="text-[14px] font-medium text-[#1F2937]">
                      <span className="text-[#008037] font-bold text-lg mr-2">40</span> arrived by 9 AM
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-1.5 h-8 bg-[#E8D45A] rounded-full mr-4"></div>
                    <p className="text-[14px] font-medium text-[#1F2937]">
                      <span className="text-[#D4B62C] font-bold text-lg mr-2">15</span> arrived by 11 AM
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-1.5 h-8 bg-[#E57373] rounded-full mr-4"></div>
                    <p className="text-[14px] font-medium text-[#1F2937]">
                      <span className="text-[#B91C1C] font-bold text-lg mr-2">3</span> arrived by 1 PM
                    </p>
                  </div>
                </div>

                {/* Average Time Box */}
                <div className="w-full text-center pt-4 flex flex-col items-center border-t border-gray-50">
                  <p className="text-[12px] font-medium text-gray-400 mb-3 tracking-tight">Average Arrival Time</p>
                  <div className="w-full py-3 border border-gray-900 rounded-[12px] flex items-center justify-center">
                    <span className="text-xl font-bold text-gray-900 tracking-tight">8:35 AM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <EditStatusModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          employee={selectedEmployee}
        />
      </main>
    </div>
  )
}
