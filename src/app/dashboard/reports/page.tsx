"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Search, ChevronLeft, ChevronRight, LayoutList, CalendarDays, PieChart, ChevronDown } from "lucide-react"
import Link from 'next/link'
import Image from 'next/image'
import { employees } from "@/lib/data"
import EditStatusModal from "@/components/EditStatusModal"

export default function ReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments")
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentEmployees = employees.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(employees.length / itemsPerPage)

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }

  const handleEmployeeClick = (employee: any) => {
    setSelectedEmployee(employee)
    setShowEditModal(true)
  }

  return (
    <div className="flex h-screen bg-[#F9FAFB] overflow-hidden">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-full scrollbar-hide">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Attendance Management</h1>
            <p className="text-gray-500 text-sm">Track and manage staff attendance efficiently</p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center space-x-10 mt-10 mb-8">
            <Link href="/dashboard/timesheet" className="flex items-center space-x-2 pb-3 border-b-2 border-transparent text-gray-400 font-bold text-sm hover:text-gray-600 transition-colors">
              <LayoutList className="w-5 h-5" />
              <span>Timesheet</span>
            </Link>
            <Link href="/dashboard/time-off-requests" className="flex items-center space-x-2 pb-3 border-b-2 border-transparent text-gray-400 font-bold text-sm hover:text-gray-600 transition-colors">
              <CalendarDays className="w-5 h-5" />
              <span>Time Off Requests</span>
              <span className="bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded-full">4</span>
            </Link>
            <button className="flex items-center space-x-2 pb-3 border-b-2 border-green-600 text-green-600 font-bold text-sm">
              <PieChart className="w-5 h-5" />
              <span>Reports</span>
            </button>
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
                      placeholder="Search employee name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 bg-[#F9FAFB] border border-gray-200 rounded-full focus:outline-none focus:ring-1 focus:ring-green-500 text-sm w-full"
                    />
                  </div>
                  <div className="relative w-full sm:w-44">
                    <select
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      className="appearance-none pl-4 pr-10 py-2 bg-[#F9FAFB] border border-gray-200 rounded-full focus:outline-none focus:ring-1 focus:ring-green-500 text-sm w-full cursor-pointer"
                    >
                      <option>All Departments</option>
                      <option>Budget</option>
                      <option>Finance</option>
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
            <div className="overflow-x-auto px-5 pb-6 pt-5">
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
                    <tr key={index} className="hover:bg-gray-50 group transition-all duration-200 cursor-pointer" onClick={() => handleEmployeeClick(employee)}>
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
                        <span className={`px-3 py-1 bg-gray-100 text-gray-600 rounded-md text-[11px] font-bold`}>
                          {employee.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 flex items-center justify-between bg-white border-t border-gray-50">
              <span className="text-xs font-medium text-gray-500">
                Showing <span className="text-gray-900 font-bold">{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, employees.length)}</span> of <span className="text-gray-900 font-bold">{employees.length}</span> employees
              </span>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-xs text-gray-500 font-medium">
                  Show {itemsPerPage} records per page
                </div>
                <div className="flex space-x-1">
                  <button onClick={handlePrevPage} disabled={currentPage === 1} className={`p-1 rounded-md transition-colors ${currentPage === 1 ? 'text-gray-300' : 'text-gray-400 hover:bg-gray-100'}`}>
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={handleNextPage} disabled={currentPage === totalPages} className={`p-1 rounded-md transition-colors ${currentPage === totalPages ? 'text-gray-300' : 'text-gray-400 hover:bg-gray-100'}`}>
                    <ChevronRight className="w-5 h-5" />
                  </button>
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
