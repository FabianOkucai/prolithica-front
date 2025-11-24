"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { 
  HomeIcon, 
  DocumentIcon, 
  BellIcon, 
  CalendarIcon, 
  UserGroupIcon, 
  ChartBarIcon, 
  CogIcon, 
  QuestionMarkCircleIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ArrowRightOnRectangleIcon,
  FolderIcon,
  ClockIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline'
import { Badge } from './ui/Badge'

const Sidebar = () => {
  const router = useRouter()
  const pathname = usePathname()
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const menuItems = [
    { icon: HomeIcon, label: 'Dashboard', href: '/dashboard', badge: null },
    { icon: ClockIcon, label: 'Attendance', href: '/dashboard/timesheet', badge: null },
    { icon: FolderIcon, label: 'Projects', href: '/all-projects', badge: '8' },
    { icon: DocumentIcon, label: 'Documents', href: '/documents', badge: null },
    { icon: CalendarIcon, label: 'Calendar', href: '/calendar', badge: '3' },
    { icon: BellIcon, label: 'Notifications', href: '/notifications', badge: '12' }, 
    { icon: UserGroupIcon, label: 'User Management', href: '/user-management', badge: null },
    { icon: UserGroupIcon, label: 'Team Management', href: '/team-management', badge: null },
    { icon: ChartBarIcon, label: 'Analytics', href: '/analytics', badge: null },
    { icon: CogIcon, label: 'Settings', href: '/settings', badge: null },
    { icon: QuestionMarkCircleIcon, label: 'Help', href: '/help', badge: null }
  ]

  const projectItems = [
    { label: 'Budget System', href: '/projects/budget-system', status: 'active' },
    { label: 'Document Portal', href: '/projects/document-portal', status: 'completed' },
    { label: 'Staff Management', href: '/projects/staff-management', status: 'in-progress' },
    { label: 'Meeting Scheduler', href: '/projects/meeting-scheduler', status: 'planning' }
  ]

  const getProjectStatusVariant = (status: string) => {
    switch (status) {
      case 'active': return 'success'
      case 'completed': return 'info'
      case 'in-progress': return 'warning'
      case 'planning': return 'default'
      default: return 'default'
    }
  }

  const handleLogout = () => {
    router.push('/auth/signin')
  }

  const isActive = (href: string) => pathname === href

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-center">
          <Image 
            src="/assets/parliament.png" 
            alt="Parliament of Kenya" 
            width={140} 
            height={40}
            className="object-contain"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto scrollbar-hide">
        {menuItems.map((item, index) => {
          const Icon = item.icon
          const active = isActive(item.href)
          
          if (item.label === 'Projects') {
            return (
              <Link key={index} href={item.href}>
                <div className={`flex items-center justify-between px-4 py-3 rounded-apple transition-all duration-200 group ${
                  active ? 'bg-green-50 text-green-700' : 'text-gray-700 hover:bg-gray-50'
                }`}>
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-5 h-5 transition-colors ${active ? 'text-green-600' : 'text-gray-500 group-hover:text-gray-700'}`} />
                    <span className="font-medium">{item.label}</span>
                    {item.badge && (
                      <Badge variant="info" size="sm">{item.badge}</Badge>
                    )}
                  </div>
                </div>
              </Link>
            )
          }

          return (
            <Link
              key={index}
              href={item.href}
              className={`flex items-center justify-between px-4 py-3 rounded-3xl transition-all duration-200 group microinteraction ${
                active 
                  ? 'bg-green-50 text-green-700 shadow-inner-apple' 
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 transition-colors ${active ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'}`} />
                <span className="font-medium">{item.label}</span>
              </div>
              {item.badge && (
                <Badge variant={item.label === 'Notifications' ? 'error' : 'info'} size="sm">
                  {item.badge}
                </Badge>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User Profile & Logout */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center space-x-3 p-3 rounded-3xl hover:bg-gray-50 transition-all duration-200 mb-3">
          <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white font-medium text-sm">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-900 truncate">John Doe</p>
            <p className="text-sm text-gray-500 truncate">Administrator</p>
          </div>
        </div>
        
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-apple transition-all duration-200 group"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-apple shadow-apple"
        aria-label="Open menu"
      >
        <Bars3Icon className="w-6 h-6 text-gray-700" />
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-80 bg-white border-r border-gray-100 shadow-apple">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <aside className={`lg:hidden fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-apple-xl transform transition-transform duration-300 ease-out ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-apple transition-colors"
            aria-label="Close menu"
          >
            <XMarkIcon className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <SidebarContent />
      </aside>
    </>
  )
}

export default Sidebar
