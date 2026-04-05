import { Link, useNavigate } from 'react-router-dom'
import { useUserStore } from '@/store/useUserStore'
import { Menu, X, LogOut, Settings, Zap } from 'lucide-react'
import { useState } from 'react'

export default function Navigation() {
  const { user, logout } = useUserStore()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    logout()
    localStorage.removeItem('authToken')
    navigate('/')
  }

  return (
    <nav className="bg-slate-900 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white hidden sm:inline">AI Tools</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/dashboard" className="text-gray-300 hover:text-white transition">
              Dashboard
            </Link>
            <Link to="/marketplace" className="text-gray-300 hover:text-white transition">
              Marketplace
            </Link>
            <Link to="/subscription" className="text-gray-300 hover:text-white transition">
              Subscription
            </Link>
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-sm text-gray-300">
              <p className="font-medium">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.subscriptionTier}</p>
            </div>
            <button
              onClick={() => navigate('/settings')}
              className="p-2 text-gray-300 hover:text-white transition"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-300 hover:text-white transition"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              to="/dashboard"
              className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-800 rounded transition"
            >
              Dashboard
            </Link>
            <Link
              to="/marketplace"
              className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-800 rounded transition"
            >
              Marketplace
            </Link>
            <Link
              to="/subscription"
              className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-800 rounded transition"
            >
              Subscription
            </Link>
            <Link
              to="/settings"
              className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-800 rounded transition"
            >
              Settings
            </Link>
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-800 rounded transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
