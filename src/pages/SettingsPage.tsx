import { useState } from 'react'
import { useUserStore } from '@/store/useUserStore'
import { useNavigate } from 'react-router-dom'
import { User, Lock, Bell, Shield, LogOut } from 'lucide-react'

export default function SettingsPage() {
  const { user, logout } = useUserStore()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('profile')
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const handleLogout = () => {
    logout()
    localStorage.removeItem('authToken')
    navigate('/')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    // Mock save
    alert('Settings saved successfully!')
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account and preferences</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-effect rounded-lg card-shadow overflow-hidden sticky top-24">
              {[
                { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
                { id: 'security', label: 'Security', icon: <Lock className="w-5 h-5" /> },
                { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
                { id: 'privacy', label: 'Privacy', icon: <Shield className="w-5 h-5" /> },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 transition ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-slate-700'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="glass-effect p-8 rounded-lg card-shadow">
                <h2 className="text-2xl font-bold text-white mb-6">Profile Settings</h2>

                <div className="space-y-6">
                  {/* Avatar */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Profile Picture
                    </label>
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                        {user?.name?.charAt(0).toUpperCase()}
                      </div>
                      <button className="border border-gray-400 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition">
                        Change Photo
                      </button>
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                    />
                  </div>

                  {/* Save Button */}
                  <button
                    onClick={handleSave}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="glass-effect p-8 rounded-lg card-shadow">
                <h2 className="text-2xl font-bold text-white mb-6">Security Settings</h2>

                <div className="space-y-6">
                  {/* Current Password */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleInputChange}
                      placeholder="••••••••"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                    />
                  </div>

                  {/* New Password */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      placeholder="••••••••"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                    />
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="••••••••"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                    />
                  </div>

                  {/* Two-Factor */}
                  <div className="border-t border-slate-700 pt-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Two-Factor Authentication</h3>
                    <p className="text-gray-400 mb-4">Add an extra layer of security to your account</p>
                    <button className="border border-gray-400 text-gray-300 hover:text-white px-6 py-2 rounded-lg transition">
                      Enable 2FA
                    </button>
                  </div>

                  {/* Save Button */}
                  <button
                    onClick={handleSave}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
                  >
                    Update Password
                  </button>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="glass-effect p-8 rounded-lg card-shadow">
                <h2 className="text-2xl font-bold text-white mb-6">Notification Preferences</h2>

                <div className="space-y-4">
                  {[
                    { label: 'Email notifications', description: 'Receive email updates about your account' },
                    { label: 'Tool updates', description: 'Get notified when new tools are available' },
                    { label: 'Credit alerts', description: 'Alert when credits are running low' },
                    { label: 'Marketing emails', description: 'Receive promotional offers and news' },
                  ].map((item, index) => (
                    <label key={index} className="flex items-center space-x-3 p-4 bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-700 transition">
                      <input type="checkbox" className="rounded" defaultChecked={index < 2} />
                      <div>
                        <p className="text-white font-medium">{item.label}</p>
                        <p className="text-gray-400 text-sm">{item.description}</p>
                      </div>
                    </label>
                  ))}
                </div>

                <button
                  onClick={handleSave}
                  className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
                >
                  Save Preferences
                </button>
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <div className="glass-effect p-8 rounded-lg card-shadow">
                <h2 className="text-2xl font-bold text-white mb-6">Privacy Settings</h2>

                <div className="space-y-6">
                  {[
                    { label: 'Profile visibility', description: 'Control who can see your profile' },
                    { label: 'Data collection', description: 'Allow us to collect usage analytics' },
                    { label: 'Third-party sharing', description: 'Share data with partner services' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
                      <div>
                        <p className="text-white font-medium">{item.label}</p>
                        <p className="text-gray-400 text-sm">{item.description}</p>
                      </div>
                      <input type="checkbox" className="rounded" defaultChecked={index === 0} />
                    </div>
                  ))}

                  {/* Danger Zone */}
                  <div className="border-t border-slate-700 pt-6 mt-6">
                    <h3 className="text-lg font-semibold text-red-400 mb-4">Danger Zone</h3>
                    <button className="border border-red-500 text-red-400 hover:bg-red-500/10 px-6 py-2 rounded-lg transition">
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Logout Button */}
        <div className="mt-8">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  )
}
