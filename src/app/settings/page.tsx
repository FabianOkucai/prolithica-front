"use client"
import { useState, useEffect } from "react"
import Sidebar from "@/components/Sidebar"
import { Settings as SettingsIcon, User, Bell, Shield, Palette, Globe, Database, Save, CheckCircle, Moon, Sun, Download, Upload, Trash2, Eye, EyeOff, Copy, RefreshCw } from "lucide-react"
import { useStorage } from "@/contexts/StorageContext"
import { useAuth } from "@/contexts/AuthContext"

export default function SettingsPage() {
  const { settings, updateSettings, resetData } = useStorage()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("profile")

  // Local state for form handling
  const [localSettings, setLocalSettings] = useState(settings)
  const [avatarColor, setAvatarColor] = useState('from-yellow-400 to-orange-400')

  // Sync local state when settings change (e.g. on load)
  useEffect(() => {
    setLocalSettings(settings)
  }, [settings])

  // Enhanced toast function
  const showToast = (message: string, type = 'success') => {
    const toast = document.createElement('div')
    const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-black' : 'bg-green-600'
    toast.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce`
    toast.textContent = message
    document.body.appendChild(toast)
    setTimeout(() => document.body.removeChild(toast), 3000)
  }

  const handleSave = () => {
    updateSettings(localSettings)
    showToast('✅ Settings saved successfully!')
  }

  const toggleDarkMode = (isDark: boolean) => {
    const newTheme = isDark ? 'dark' : 'light'
    updateSettings({ theme: newTheme })

    // Apply immediately for instant feedback (StorageContext also does this but this is faster)
    if (isDark) {
      document.body.classList.add('dark')
      document.body.style.backgroundColor = '#000000'
      document.body.style.color = '#ffffff'
    } else {
      document.body.classList.remove('dark')
      document.body.style.backgroundColor = '#ffffff'
      document.body.style.color = '#000000'
    }

    showToast(`${isDark ? '🌙 Dark' : '☀️ Light'} mode activated!`)
  }

  // Apply theme on mount/change
  useEffect(() => {
    const isDark = settings.theme === 'dark' || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    if (isDark) {
      document.body.style.backgroundColor = '#000000'
      document.body.style.color = '#ffffff'
    } else {
      document.body.style.backgroundColor = '#ffffff'
      document.body.style.color = '#000000'
    }
  }, [settings.theme])

  const tabs = [
    { id: "profile", label: "Profile", icon: <User className="w-5 h-5" /> },
    { id: "notifications", label: "Notifications", icon: <Bell className="w-5 h-5" /> },
    { id: "security", label: "Security", icon: <Shield className="w-5 h-5" /> },
    { id: "appearance", label: "Appearance", icon: <Palette className="w-5 h-5" /> },
    { id: "system", label: "System", icon: <Database className="w-5 h-5" /> }
  ]

  const isDarkMode = settings.theme === 'dark'

  return (
    <div className={`flex h-screen overflow-hidden transition-all duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
      <Sidebar />
      <main className={`flex-1 p-4 md:p-8 overflow-y-auto h-full scrollbar-hide transition-all duration-300 ${isDarkMode ? 'text-white' : 'text-black'}`}>
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2" style={{ color: isDarkMode ? 'white' : '' }}>Settings</h1>
              <p className="text-gray-600" style={{ color: isDarkMode ? '#9ca3af' : '' }}>Manage your account and system preferences</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                <span className="text-gray-700">Home</span>
                <span className="mx-2">/</span>
                <span className="text-green-600 font-medium">Settings</span>
              </div>
              <button
                onClick={handleSave}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-2xl font-medium hover:shadow-lg transition-all duration-200 flex items-center"
              >
                <Save className="w-5 h-5 mr-2" />
                Save Changes
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Settings Navigation */}
            <div className="lg:col-span-1">
              <div className={`rounded-3xl shadow-xl border transition-all duration-300 p-6 ${isDarkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"}`}>
                <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Settings</h3>
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-medium transition-all duration-200 ${activeTab === tab.id
                        ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg"
                        : isDarkMode ? "text-gray-400 hover:bg-gray-800 hover:text-green-400" : "text-gray-600 hover:bg-green-50 hover:text-green-600"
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
              <div className={`rounded-3xl shadow-xl border transition-all duration-300 p-6 ${isDarkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"}`}>
                {activeTab === "profile" && (
                  <div>
                    <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Profile Settings</h3>
                    <div className="space-y-6">
                      <div className="flex items-center space-x-6">
                        <div className={`w-20 h-20 bg-gradient-to-r ${avatarColor} rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg`}>
                          {user?.name?.split(' ').map(n => n[0]).join('').substring(0, 2) || 'JM'}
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
                          <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Full Name</label>
                          <input type="text" defaultValue={user?.name} className={`w-full px-4 py-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 ${isDarkMode ? 'bg-gray-800 border-gray-600 text-white' : 'border-gray-200'}`} />
                        </div>
                        <div>
                          <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
                          <input type="email" defaultValue={user?.email} className={`w-full px-4 py-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 ${isDarkMode ? 'bg-gray-800 border-gray-600 text-white' : 'border-gray-200'}`} />
                        </div>
                        <div>
                          <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Role</label>
                          <input type="text" defaultValue={user?.role} disabled className={`w-full px-4 py-3 border rounded-2xl focus:outline-none opacity-70 cursor-not-allowed ${isDarkMode ? 'bg-gray-800 border-gray-600 text-white' : 'border-gray-200 bg-gray-50'}`} />
                        </div>
                        <div>
                          <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Department</label>
                          <input type="text" defaultValue={user?.department} disabled className={`w-full px-4 py-3 border rounded-2xl focus:outline-none opacity-70 cursor-not-allowed ${isDarkMode ? 'bg-gray-800 border-gray-600 text-white' : 'border-gray-200 bg-gray-50'}`} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "notifications" && (
                  <div>
                    <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Notification Preferences</h3>
                    <div className="space-y-6">
                      {[
                        { id: 'emailNotifications', title: "Email Notifications", description: "Receive notifications via email" },
                        { id: 'desktopNotifications', title: "Push Notifications", description: "Receive push notifications in browser" },
                      ].map((item, index) => (
                        <div key={index} className={`flex items-center justify-between p-4 rounded-2xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gradient-to-r from-gray-50 to-white border-gray-100'}`}>
                          <div>
                            <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{item.title}</h4>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.description}</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              className="sr-only peer"
                              checked={localSettings[item.id as keyof typeof localSettings] as boolean}
                              onChange={(e) => setLocalSettings({ ...localSettings, [item.id]: e.target.checked })}
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "appearance" && (
                  <div>
                    <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Appearance Settings</h3>
                    <div className="space-y-6">
                      <div>
                        <h4 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Theme</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <button
                            onClick={() => toggleDarkMode(false)}
                            className={`p-6 border-2 rounded-2xl transition-all duration-200 ${!isDarkMode ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}
                          >
                            <div className="text-center">
                              <div className="w-12 h-8 mx-auto mb-2 rounded bg-white border"></div>
                              <span className="text-sm font-medium text-black">☀️ Light Mode</span>
                            </div>
                          </button>
                          <button
                            onClick={() => toggleDarkMode(true)}
                            className={`p-6 border-2 rounded-2xl transition-all duration-200 ${isDarkMode ? 'border-green-500 bg-gray-800' : 'border-gray-300'}`}
                          >
                            <div className="text-center">
                              <div className="w-12 h-8 mx-auto mb-2 rounded bg-gray-800"></div>
                              <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>🌙 Dark Mode</span>
                            </div>
                          </button>
                        </div>
                      </div>
                      <div>
                        <h4 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Language</h4>
                        <select
                          value={localSettings.language}
                          onChange={(e) => setLocalSettings({ ...localSettings, language: e.target.value })}
                          className={`w-full px-4 py-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 ${isDarkMode ? 'bg-gray-800 border-gray-600 text-white' : 'border-gray-200'}`}
                        >
                          <option value="en">English</option>
                          <option value="sw">Swahili</option>
                          <option value="fr">French</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "system" && (
                  <div>
                    <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>System Settings</h3>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gradient-to-r from-green-50 to-emerald-50 border-gray-200'}`}>
                          <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Database Status</h4>
                          <p className="text-sm text-green-600 mb-4 flex items-center">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Connected to LocalStorage
                          </p>
                          <button
                            onClick={resetData}
                            className="bg-red-500 text-white px-4 py-2 rounded-2xl font-medium hover:bg-red-600 transition-all duration-200 text-sm"
                          >
                            Reset All Data
                          </button>
                        </div>
                      </div>
                      <div>
                        <h4 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>System Information</h4>
                        <div className={`rounded-2xl p-4 font-mono text-sm ${isDarkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-50 text-gray-600'}`}>
                          <div className="grid grid-cols-2 gap-4">
                            <div>Version: 2.2.0 (Mock)</div>
                            <div>Storage: LocalStorage</div>
                            <div>Environment: Development</div>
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
