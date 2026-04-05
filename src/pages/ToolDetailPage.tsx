import { useParams, useNavigate } from 'react-router-dom'
import { useToolsStore } from '@/store/useToolsStore'
import { useUserStore } from '@/store/useUserStore'
import { ArrowLeft, ExternalLink, Star, Users, Zap } from 'lucide-react'

export default function ToolDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getToolById } = useToolsStore()
  const { subscription } = useUserStore()

  const tool = getToolById(id || '')

  if (!tool) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-white mb-4">Tool not found</h1>
          <button
            onClick={() => navigate('/marketplace')}
            className="text-blue-400 hover:text-blue-300 transition"
          >
            Back to marketplace
          </button>
        </div>
      </div>
    )
  }

  const canUse = subscription && subscription.creditsUsed + tool.credits <= subscription.monthlyCredits

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-effect rounded-lg card-shadow overflow-hidden">
          {/* Hero Section */}
          <div className="h-64 bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center text-8xl">
            {tool.icon}
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">{tool.name}</h1>
                <p className="text-gray-400">{tool.description}</p>
              </div>
              {tool.status === 'beta' && (
                <span className="text-xs bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded">
                  BETA
                </span>
              )}
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-4 mb-8 pb-8 border-b border-slate-700">
              <div className="flex items-center space-x-3">
                <Star className="w-5 h-5 text-yellow-400" />
                <div>
                  <p className="text-sm text-gray-400">Rating</p>
                  <p className="text-lg font-semibold text-white">
                    {tool.rating} ({tool.reviews} reviews)
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-sm text-gray-400">Credits per use</p>
                  <p className="text-lg font-semibold text-white">{tool.credits}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-purple-400" />
                <div>
                  <p className="text-sm text-gray-400">Category</p>
                  <p className="text-lg font-semibold text-white capitalize">
                    {tool.category.replace('-', ' ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>
              <ul className="grid md:grid-cols-2 gap-3">
                {tool.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="text-blue-400 mt-1">✓</span>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-white mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tool.tags.map((tag) => (
                  <span key={tag} className="bg-slate-700 text-gray-300 px-3 py-1 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="mb-8 pb-8 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-4">Available For</h3>
              <div className="flex flex-wrap gap-3">
                {tool.pricing.free && (
                  <div className="bg-green-500/20 border border-green-500 text-green-300 px-4 py-2 rounded-lg">
                    Free Tier
                  </div>
                )}
                {tool.pricing.pro && (
                  <div className="bg-blue-500/20 border border-blue-500 text-blue-300 px-4 py-2 rounded-lg">
                    Pro Tier
                  </div>
                )}
                {tool.pricing.enterprise && (
                  <div className="bg-purple-500/20 border border-purple-500 text-purple-300 px-4 py-2 rounded-lg">
                    Enterprise Tier
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                disabled={!canUse}
                className={`flex-1 py-3 rounded-lg font-semibold transition ${
                  canUse
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                }`}
              >
                {canUse ? 'Use Tool' : 'Insufficient Credits'}
              </button>
              <a
                href={tool.documentation}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border border-gray-400 text-gray-300 hover:text-white px-6 py-3 rounded-lg font-semibold transition flex items-center justify-center space-x-2"
              >
                <span>View Documentation</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Info Box */}
            {!canUse && subscription && (
              <div className="mt-6 bg-yellow-500/20 border border-yellow-500 text-yellow-300 px-4 py-3 rounded-lg">
                <p className="text-sm">
                  You need {tool.credits - (subscription.monthlyCredits - subscription.creditsUsed)} more credits to use this tool.{' '}
                  <a href="/subscription" className="underline hover:no-underline">
                    Upgrade your plan
                  </a>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Tools */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6">Related Tools</h2>
          <div className="text-gray-400">
            More tools in the {tool.category.replace('-', ' ')} category coming soon...
          </div>
        </div>
      </div>
    </div>
  )
}
