import { BarChart, Users, TrendingUp, DollarSign } from 'lucide-react'

export default function AdminDashboard() {
  const stats = [
    {
      label: 'Total Users',
      value: '2,547',
      change: '+12%',
      icon: <Users className="w-6 h-6 text-blue-400" />,
    },
    {
      label: 'Active Subscriptions',
      value: '1,203',
      change: '+8%',
      icon: <TrendingUp className="w-6 h-6 text-green-400" />,
    },
    {
      label: 'Total Revenue',
      value: '$45,230',
      change: '+23%',
      icon: <DollarSign className="w-6 h-6 text-purple-400" />,
    },
    {
      label: 'Tools Available',
      value: '17',
      change: '+2',
      icon: <BarChart className="w-6 h-6 text-orange-400" />,
    },
  ]

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
        <p className="text-gray-400">Manage your AI Tools Marketplace</p>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="glass-effect p-6 rounded-lg card-shadow">
              <div className="flex items-center justify-between mb-4">
                <p className="text-gray-400 text-sm">{stat.label}</p>
                {stat.icon}
              </div>
              <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
              <p className="text-sm text-green-400">{stat.change} from last month</p>
            </div>
          ))}
        </div>
      </div>

      {/* Management Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Users Management */}
          <div className="glass-effect p-8 rounded-lg card-shadow">
            <h2 className="text-2xl font-bold text-white mb-6">Users Management</h2>
            <div className="space-y-4">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                View All Users
              </button>
              <button className="w-full border border-gray-400 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition">
                Export User Data
              </button>
              <button className="w-full border border-gray-400 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition">
                Manage Subscriptions
              </button>
            </div>
          </div>

          {/* Tools Management */}
          <div className="glass-effect p-8 rounded-lg card-shadow">
            <h2 className="text-2xl font-bold text-white mb-6">Tools Management</h2>
            <div className="space-y-4">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                Add New Tool
              </button>
              <button className="w-full border border-gray-400 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition">
                Edit Existing Tools
              </button>
              <button className="w-full border border-gray-400 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition">
                View Tool Analytics
              </button>
            </div>
          </div>

          {/* Revenue Management */}
          <div className="glass-effect p-8 rounded-lg card-shadow">
            <h2 className="text-2xl font-bold text-white mb-6">Revenue & Payments</h2>
            <div className="space-y-4">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                View Transactions
              </button>
              <button className="w-full border border-gray-400 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition">
                Generate Reports
              </button>
              <button className="w-full border border-gray-400 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition">
                Manage Pricing
              </button>
            </div>
          </div>

          {/* System Settings */}
          <div className="glass-effect p-8 rounded-lg card-shadow">
            <h2 className="text-2xl font-bold text-white mb-6">System Settings</h2>
            <div className="space-y-4">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                API Configuration
              </button>
              <button className="w-full border border-gray-400 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition">
                Email Templates
              </button>
              <button className="w-full border border-gray-400 text-gray-300 hover:text-white px-4 py-2 rounded-lg transition">
                System Logs
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
