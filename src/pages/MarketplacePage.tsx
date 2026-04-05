import { useState } from 'react'
import { useToolsStore } from '@/store/useToolsStore'
import { Link } from 'react-router-dom'
import { Search, Filter } from 'lucide-react'

export default function MarketplacePage() {
  const { tools, categories, selectedCategory, setSelectedCategory, searchTools } = useToolsStore()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTools = searchQuery
    ? searchTools(searchQuery)
    : selectedCategory
      ? tools.filter(tool => tool.category === selectedCategory)
      : tools

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-2">AI Tools Marketplace</h1>
        <p className="text-gray-400">Discover and access {tools.length}+ professional AI tools</p>
      </div>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-3 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search tools by name, feature, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <div className="glass-effect p-6 rounded-lg card-shadow sticky top-24">
              <div className="flex items-center space-x-2 mb-6">
                <Filter className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-semibold text-white">Categories</h3>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition ${
                    selectedCategory === null
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-slate-700'
                  }`}
                >
                  All Tools ({tools.length})
                </button>

                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition ${
                      selectedCategory === category.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:bg-slate-700'
                    }`}
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.name} ({category.toolCount})
                  </button>
                ))}
              </div>

              {/* Filters */}
              <div className="mt-8 pt-8 border-t border-slate-700">
                <h4 className="font-semibold text-white mb-4">Filters</h4>
                <div className="space-y-3">
                  <label className="flex items-center space-x-2 text-gray-300 cursor-pointer">
                    <input type="checkbox" className="rounded" defaultChecked />
                    <span className="text-sm">Free Tools</span>
                  </label>
                  <label className="flex items-center space-x-2 text-gray-300 cursor-pointer">
                    <input type="checkbox" className="rounded" defaultChecked />
                    <span className="text-sm">Pro Tools</span>
                  </label>
                  <label className="flex items-center space-x-2 text-gray-300 cursor-pointer">
                    <input type="checkbox" className="rounded" defaultChecked />
                    <span className="text-sm">Enterprise Tools</span>
                  </label>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mt-8 pt-8 border-t border-slate-700">
                <h4 className="font-semibold text-white mb-4">Rating</h4>
                <div className="space-y-2">
                  {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                    <label key={rating} className="flex items-center space-x-2 text-gray-300 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">
                        {rating}+ ★
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Tools Grid */}
          <div className="lg:col-span-3">
            {filteredTools.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredTools.map((tool) => (
                  <Link
                    key={tool.id}
                    to={`/tool/${tool.id}`}
                    className="glass-effect rounded-lg overflow-hidden card-shadow hover:bg-slate-700/20 transition group"
                  >
                    {/* Tool Image */}
                    <div className="h-48 bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center text-6xl group-hover:scale-110 transition">
                      {tool.icon}
                    </div>

                    {/* Tool Info */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-semibold text-white flex-1">{tool.name}</h3>
                        {tool.status === 'beta' && (
                          <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded ml-2">
                            BETA
                          </span>
                        )}
                      </div>

                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{tool.description}</p>

                      {/* Features */}
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-1">
                          {tool.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs bg-slate-700 text-gray-300 px-2 py-1 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                          {tool.tags.length > 3 && (
                            <span className="text-xs text-gray-500">+{tool.tags.length - 3}</span>
                          )}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                        <div className="flex items-center space-x-1">
                          <span className="text-yellow-400">★</span>
                          <span className="text-sm font-semibold text-white">{tool.rating}</span>
                          <span className="text-xs text-gray-500">({tool.reviews})</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                            {tool.credits} credits
                          </span>
                          {tool.pricing.free && (
                            <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded">
                              Free
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="glass-effect p-12 rounded-lg text-center card-shadow">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-white mb-2">No tools found</h3>
                <p className="text-gray-400">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
