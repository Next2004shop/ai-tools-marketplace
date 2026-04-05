import { useUserStore } from '@/store/useUserStore'
import { useToolsStore } from '@/store/useToolsStore'
import { TrendingUp, Zap, Clock, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function DashboardPage() {
  const { user, subscription } = useUserStore()
  const { tools } = useToolsStore()

  const creditsRemaining = subscription
    ? subscription.monthlyCredits - subscription.creditsUsed
    : 0

  const topTools = tools.slice(0, 6)

  const stats = [
    {
      label: 'Credits Remaining',
      value: creditsRemaining.toLocaleString(),
      icon: <Zap className="w-6 h-6 text-blue-400" />,
      color: 'from-blue-500/20 to-blue-600/20',
    },
    {
      label: 'Tools Available',
      value: tools.length,
      icon: <Award className="w-6 h-6 text-purple-400" />,
      color: 'from-purple-500/20 to-purple-600/20',
    },
    {
      label: 'Subscription',
      value: subscription?.tier.toUpperCase() || 'FREE',
      icon: <TrendingUp className="w-6 h-6 text-green-400" />,
      color: 'from-green-500/20 to-green-600/20',
    },
    {
      label: 'Days Left',
      value: subscription?.endDate
        ? Math.ceil(
            (subscription.endDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
          )
        : 'N/A',
      icon: <Clock className="w-6 h-6 text-orange-400" />,
      color: 'from-orange-500/20 to-orange-600/20',
    },
  ]

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-gray-400">Here's what's happening with your AI tools today</p>
      </div>

      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`glass-effect p-6 rounded-lg card-shadow bg-gradient-to-br ${stat.color}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
                {stat.icon}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Link
            to="/marketplace"
            className="glass-effect p-6 rounded-lg card-shadow hover:bg-slate-700/20 transition cursor-pointer"
          >
            <div className="text-3xl mb-3">🔍</div>
            <h3 className="text-lg font-semibold text-white mb-2">Explore Tools</h3>
            <p className="text-gray-400 text-sm">Browse and discover new AI tools</p>
          </Link>
          <Link
            to="/subscription"
            className="glass-effect p-6 rounded-lg card-shadow hover:bg-slate-700/20 transition cursor-pointer"
          >
            <div className="text-3xl mb-3">⬆️</div>
            <h3 className="text-lg font-semibold text-white mb-2">Upgrade Plan</h3>
            <p className="text-gray-400 text-sm">Get more credits and features</p>
          </Link>
          <Link
            to="/settings"
            className="glass-effect p-6 rounded-lg card-shadow hover:bg-slate-700/20 transition cursor-pointer"
          >
            <div className="text-3xl mb-3">⚙️</div>
            <h3 className="text-lg font-semibold text-white mb-2">Settings</h3>
            <p className="text-gray-400 text-sm">Manage your account and preferences</p>
          </Link>
        </div>
      </div>

      {/* Featured Tools */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Popular Tools</h2>
          <Link to="/marketplace" className="text-blue-400 hover:text-blue-300 transition">
            View all →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topTools.map((tool) => (
            <Link
              key={tool.id}
              to={`/tool/${tool.id}`}
              className="glass-effect rounded-lg overflow-hidden card-shadow hover:bg-slate-700/20 transition group"
            >
              <div className="h-40 bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center text-5xl group-hover:scale-110 transition">
                {tool.icon}
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{tool.name}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{tool.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">★</span>
                    <span className="text-sm text-gray-300">{tool.rating}</span>
                    <span className="text-xs text-gray-500">({tool.reviews})</span>
                  </div>
                  <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                    {tool.credits} credits
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
