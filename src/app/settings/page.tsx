"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Settings as SettingsIcon, User, Bell, Shield, Palette, Globe, Database, Save, CheckCircle } from "lucide-react"
import { employees } from "@/lib/data"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")
  
  // Use first employee as current user (in real app, this would come from auth context)
  const currentUser = employees[0]

  const tabs = [
    { id: "profile", label: "Profile", icon: <User className="w-5 h-5" /> },
    { id: "notifications", label: "Notifications", icon: <Bell className="w-5 h-5" /> },
    { id: "security", label: "Security", icon: <Shield className="w-5 h-5" /> },
    { id: "appearance", label: "Appearance", icon: <Palette className="w-5 h-5" /> },
    { id: "system", label: "System", icon: <Database className="w-5 h-5" /> }
  ]

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Settings</h1>
              <p className="text-gray-600">Manage your account and system preferences</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                <span className="text-gray-700">Home</span>
                <span className="mx-2">/</span>
                <span className="text-blue-600 font-medium">Settings</span>
              </div>
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 flex items-center">
                <Save className="w-5 h-5 mr-2" />
                Save Changes
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Settings Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Settings</h3>
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-medium transition-all duration-200 ${
                        activeTab === tab.id
                          ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg"
                          : "text-gray-600 hover:bg-green-50 hover:text-green-600"
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Settings Content */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6">
                {activeTab === "profile" && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Profile Settings</h3>
                    <div className="space-y-6">
                      <div className="flex items-center space-x-6">
                        <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                          JM
                        </div>
                        <div>
                          <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 mr-3">
                            Change Photo
                          </button>
                          <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded-2xl font-medium hover:bg-gray-300 transition-all duration-200">
                            Remove
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                          <input type="text" defaultValue={currentUser.name.split(' ')[0]} className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                          <input type="text" defaultValue={currentUser.name.split(' ').slice(-1)[0]} className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                          <input type="email" defaultValue={currentUser.email} className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                          <input type="tel" defaultValue="+254 700 123 456" className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                          <select className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option>Budget</option>
                            <option>Finance</option>
                            <option>Legal</option>
                            <option>Admin</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "notifications" && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Notification Preferences</h3>
                    <div className="space-y-6">
                      {[
                        { title: "Email Notifications", description: "Receive notifications via email" },
                        { title: "Push Notifications", description: "Receive push notifications in browser" },
                        { title: "Meeting Reminders", description: "Get reminded about upcoming meetings" },
                        { title: "Document Updates", description: "Notifications when documents are updated" },
                        { title: "System Alerts", description: "Important system maintenance alerts" }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-100">
                          <div>
                            <h4 className="font-semibold text-gray-900">{item.title}</h4>
                            <p className="text-sm text-gray-600">{item.description}</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "security" && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Security Settings</h3>
                    <div className="space-y-6">
                      <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-green-200">
                        <h4 className="font-semibold text-gray-900 mb-2">Two-Factor Authentication</h4>
                        <p className="text-sm text-gray-600 mb-4">Add an extra layer of security to your account</p>
                        <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-2xl font-medium hover:shadow-lg transition-all duration-200">
                          Enable 2FA
                        </button>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Change Password</h4>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                            <input type="password" className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                            <input type="password" className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                            <input type="password" className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "appearance" && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Appearance Settings</h3>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Theme</h4>
                        <div className="grid grid-cols-3 gap-4">
                          {["Light", "Dark", "Auto"].map((theme) => (
                            <div key={theme} className="p-4 border-2 border-blue-500 rounded-2xl cursor-pointer hover:bg-blue-50 transition-all duration-200">
                              <div className="text-center">
                                <div className={`w-12 h-8 mx-auto mb-2 rounded ${theme === "Light" ? "bg-white border" : theme === "Dark" ? "bg-gray-800" : "bg-gradient-to-r from-white to-gray-800"}`}></div>
                                <span className="text-sm font-medium">{theme}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Language</h4>
                        <select className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>English</option>
                          <option>Swahili</option>
                          <option>French</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "system" && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">System Settings</h3>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-200">
                          <h4 className="font-semibold text-gray-900 mb-2">Database Status</h4>
                          <p className="text-sm text-green-600 mb-4 flex items-center">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Connected and healthy
                          </p>
                          <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 text-sm">
                            Run Diagnostics
                          </button>
                        </div>
                        <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-green-200">
                          <h4 className="font-semibold text-gray-900 mb-2">Backup Status</h4>
                          <p className="text-sm text-green-600 mb-4 flex items-center">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Last backup: 2 hours ago
                          </p>
                          <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 text-sm">
                            Create Backup
                          </button>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4">System Information</h4>
                        <div className="bg-gray-50 rounded-2xl p-4 font-mono text-sm">
                          <div className="grid grid-cols-2 gap-4">
                            <div>Version: 2.1.0</div>
                            <div>Build: 20241211</div>
                            <div>Environment: Production</div>
                            <div>Uptime: 15 days</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
