"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Search, Filter, Upload, Download, FileText, Folder, Calendar, User, MoreHorizontal } from "lucide-react"

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const stats = [
    { icon: <FileText className="w-6 h-6 text-gray-700" />, value: 1247, label: "Total Documents", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <Folder className="w-6 h-6 text-gray-700" />, value: 24, label: "Categories", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <Upload className="w-6 h-6 text-gray-700" />, value: 156, label: "This Month", color: "bg-white", bgColor: "bg-gray-50" },
    { icon: <Download className="w-6 h-6 text-gray-700" />, value: 892, label: "Downloads", color: "bg-white", bgColor: "bg-gray-50" }
  ]

  const documents = [
    { 
      id: 1, 
      name: "Budget Allocation Report 2024", 
      type: "PDF",
      size: "2.4 MB",
      category: "Budget",
      uploadedBy: "John Muthui",
      uploadDate: "Dec 10, 2024",
      downloads: 45
    },
    { 
      id: 2, 
      name: "Parliamentary Session Minutes", 
      type: "DOCX",
      size: "1.8 MB",
      category: "Minutes",
      uploadedBy: "Sarah Wanjiku",
      uploadDate: "Dec 9, 2024",
      downloads: 23
    },
    { 
      id: 3, 
      name: "Committee Guidelines", 
      type: "PDF",
      size: "956 KB",
      category: "Guidelines",
      uploadedBy: "David Kiprotich",
      uploadDate: "Dec 8, 2024",
      downloads: 67
    },
    { 
      id: 4, 
      name: "Financial Audit Report", 
      type: "XLSX",
      size: "3.2 MB",
      category: "Finance",
      uploadedBy: "Mary Njeri",
      uploadDate: "Dec 7, 2024",
      downloads: 89
    }
  ]

  const getFileIcon = (type: string) => {
    switch (type) {
      case "PDF": return <FileText className="w-5 h-5 text-red-600" />
      case "DOCX": return <FileText className="w-5 h-5 text-blue-600" />
      case "XLSX": return <FileText className="w-5 h-5 text-green-600" />
      default: return <FileText className="w-5 h-5 text-gray-600" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Budget": return "text-blue-800 bg-blue-100 border border-blue-200"
      case "Minutes": return "text-green-800 bg-green-100 border border-green-200"
      case "Guidelines": return "text-purple-800 bg-purple-100 border border-purple-200"
      case "Finance": return "text-orange-800 bg-orange-100 border border-orange-200"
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
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Document Management</h1>
              <p className="text-gray-600">Centralized document repository and management system</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                <span className="text-gray-700">Home</span>
                <span className="mx-2">/</span>
                <span className="text-blue-600 font-medium">Documents</span>
              </div>
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 flex items-center">
                <Upload className="w-5 h-5 mr-2" />
                Upload Document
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
                      placeholder="Search documents..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 pr-4 py-3 border border-green-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-80"
                    />
                  </div>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-4 py-3 border border-green-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm w-full sm:w-auto"
                  >
                    <option value="">All Categories</option>
                    <option value="Budget">Budget</option>
                    <option value="Minutes">Minutes</option>
                    <option value="Guidelines">Guidelines</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>
                <button className="flex items-center px-6 py-3 border border-green-200 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200 bg-white/70 backdrop-blur-sm">
                  <Filter className="w-5 h-5 mr-2 text-gray-600" />
                  <span className="font-medium text-gray-700">Filter</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
                  <tr>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Document</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Category</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Size</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Uploaded By</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Date</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Downloads</th>
                    <th className="px-4 md:px-6 py-4 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {documents.map((doc) => (
                    <tr key={doc.id} className="hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 transition-all duration-200">
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center text-lg mr-4 shadow-sm">
                            {getFileIcon(doc.type)}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">{doc.name}</div>
                            <div className="text-sm text-gray-500">{doc.type}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(doc.category)}`}>
                          {doc.category}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-gray-600 font-medium">{doc.size}</td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-xs mr-3 shadow-lg">
                            {doc.uploadedBy.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="text-gray-700 font-medium">{doc.uploadedBy}</span>
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-gray-600 font-medium">{doc.uploadDate}</td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium border border-green-200">
                          {doc.downloads}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          <button className="p-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                            <Download className="w-4 h-4" />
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
