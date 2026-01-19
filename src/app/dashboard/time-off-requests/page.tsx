"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Search, ChevronLeft, ChevronRight, XCircle, Check, X, LayoutList, CalendarDays, PieChart, ChevronDown } from "lucide-react"
import Link from 'next/link'
import Image from 'next/image'
import { employees } from "@/lib/data"
import EditStatusModal from "@/components/EditStatusModal"

export default function TimeOffRequestsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("Oct 25")
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const requests = [
    { employee: employees[0], date: "15-Dec-2024", days: "5", type: "Annual Leave", reason: "Family vacation", dateRequested: "22-Nov-2024", status: "Pending" },
    { employee: employees[1], date: "20-Dec-2024", days: "3", type: "Sick Leave", reason: "Medical appointment", dateRequested: "18-Nov-2024", status: "Approved" },
    { employee: employees[2], date: "02-Jan-2025", days: "2", type: "Personal Leave", reason: "Personal matters", dateRequested: "15-Nov-2024", status: "Approved" },
    { employee: employees[3], date: "10-Jan-2025", days: "1", type: "Emergency Leave", reason: "Family emergency", dateRequested: "08-Jan-2025", status: "Pending" },
    {
      employee: { id: 'temp1', name: "John K. Muthui", initials: "JK", status: "Available", email: "j.muthui@parliament.go.ke", department: "Budget", role: "Committee Chair", joinDate: "2020-01-01" },
      date: "19-Oct-2025", days: "2", type: "Vacation", reason: "View", dateRequested: "22-Sep-2025", status: "Approved"
    },
    {
      employee: { id: 'temp2', name: "John K. Muthui", initials: "JK", status: "Available", email: "j.muthui@parliament.go.ke", department: "Budget", role: "Committee Chair", joinDate: "2020-01-01" },
      date: "20-Oct-2025", days: "1", type: "Vacation", reason: "View", dateRequested: "22-Sep-2025", status: "Approved"
    }
  ]

  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentRequests = requests.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(requests.length / itemsPerPage)

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }

  const handleEmployeeClick = (request: any) => {
    setSelectedEmployee(request.employee)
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
            <button className="flex items-center space-x-2 pb-3 border-b-2 border-green-600 text-green-600 font-bold text-sm">
              <CalendarDays className="w-5 h-5" />
              <span>Time Off Requests</span>
              <span className="bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded-full">4</span>
            </button>
            <Link href="/dashboard/reports" className="flex items-center space-x-2 pb-3 border-b-2 border-transparent text-gray-400 font-bold text-sm hover:text-gray-600 transition-colors">
              <PieChart className="w-5 h-5" />
              <span>Reports</span>
            </Link>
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
                  <div className="relative w-full sm:w-36">
                    <select
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      className="appearance-none pl-4 pr-10 py-2 bg-[#F9FAFB] border border-gray-200 rounded-full focus:outline-none focus:ring-1 focus:ring-green-500 text-sm w-full cursor-pointer"
                    >
                      <option>Oct 25</option>
                      <option>Nov 25</option>
                      <option>Dec 25</option>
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

            {/* Status Bar */}
            <div className="px-6 py-3 bg-[#EBF4FF]/30 flex items-center justify-between border-b border-gray-50">
              <p className="text-sm font-medium text-[#1E40AF]">
                4 employees currently on leave (Oct-25)
              </p>
              <button className="text-[#1E40AF] hover:underline font-bold text-xs uppercase tracking-wider">
                View All
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto px-5 pb-6 pt-4">
              <table className="w-full border-separate border-spacing-y-0">
                <thead>
                  <tr className="bg-transparent">
                    <th className="bg-[#DCEBFF] rounded-l-[20px] px-4 py-3 text-left text-[12px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Name</th>
                    <th className="bg-[#DCEBFF] px-4 py-3 text-left text-[12px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Date</th>
                    <th className="bg-[#DCEBFF] px-4 py-3 text-left text-[12px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Days</th>
                    <th className="bg-[#DCEBFF] px-4 py-3 text-left text-[12px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Type</th>
                    <th className="bg-[#DCEBFF] px-4 py-3 text-left text-[12px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Reason</th>
                    <th className="bg-[#DCEBFF] px-4 py-3 text-left text-[12px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Requested</th>
                    <th className="bg-[#DCEBFF] px-4 py-3 text-left text-[12px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Status</th>
                    <th className="bg-[#DCEBFF] rounded-r-[20px] px-4 py-3 text-left text-[12px] font-black text-[#1E40AF] uppercase tracking-widest whitespace-nowrap">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {currentRequests.map((request, index) => (
                    <tr key={index} className="hover:bg-gray-50 group transition-all duration-200 cursor-pointer" onClick={() => handleEmployeeClick(request)}>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-[#FEF3C7] flex items-center justify-center text-[#92400E] font-bold text-xs mr-3">
                            {request.employee.initials}
                          </div>
                          <span className="text-sm font-medium text-gray-900">{request.employee.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">{request.date}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-[#065F46]">{request.days}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">{request.type}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-green-600 hover:underline">{request.reason}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">{request.dateRequested}</td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 bg-gray-100 text-gray-600 rounded-md text-[11px] font-bold`}>
                          {request.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          <button className="w-7 h-7 bg-green-500 text-white rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors shadow-sm">
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button className="w-7 h-7 bg-red-500 text-white rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors shadow-sm">
                            <X className="w-3.5 h-3.5" />
                          </button>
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
                Showing <span className="text-gray-900 font-bold">{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, requests.length)}</span> of <span className="text-gray-900 font-bold">{requests.length}</span> requests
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
