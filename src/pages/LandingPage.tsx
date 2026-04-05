import { Link } from 'react-router-dom'
import { ArrowRight, Zap, TrendingUp, Users, Shield } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">AI Tools Marketplace</span>
            </div>
            <div className="space-x-4">
              <Link to="/login" className="text-gray-300 hover:text-white transition">
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 gradient-text">
            Professional AI Tools for Engineers
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Access cutting-edge AI solutions for civil engineering, mechanical engineering, electrical engineering, and general productivity. Start with a free trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="border border-gray-400 text-gray-300 hover:text-white px-8 py-3 rounded-lg font-semibold transition">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Why Choose Our Marketplace?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8" />,
              title: 'Powerful Tools',
              description: '15+ AI tools covering all engineering disciplines',
            },
            {
              icon: <TrendingUp className="w-8 h-8" />,
              title: 'Boost Productivity',
              description: 'Automate repetitive tasks and accelerate analysis',
            },
            {
              icon: <Users className="w-8 h-8" />,
              title: 'Team Collaboration',
              description: 'Work together seamlessly with shared workspaces',
            },
            {
              icon: <Shield className="w-8 h-8" />,
              title: 'Enterprise Grade',
              description: 'Secure, reliable, and built for professionals',
            },
          ].map((feature, index) => (
            <div key={index} className="glass-effect p-6 rounded-lg card-shadow hover:bg-slate-700/20 transition">
              <div className="text-blue-400 mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">AI Tools by Category</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { emoji: '🏗️', name: 'Civil Engineering', tools: 5 },
            { emoji: '⚙️', name: 'Mechanical Engineering', tools: 4 },
            { emoji: '⚡', name: 'Electrical Engineering', tools: 3 },
            { emoji: '📊', name: 'General Productivity', tools: 5 },
          ].map((category, index) => (
            <div key={index} className="glass-effect p-8 rounded-lg text-center card-shadow hover:bg-slate-700/20 transition cursor-pointer">
              <div className="text-5xl mb-4">{category.emoji}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{category.name}</h3>
              <p className="text-gray-400">{category.tools} tools available</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Simple, Transparent Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: 'Free',
              price: '$0',
              features: ['5 tools access', '100 credits/month', 'Community support'],
              cta: 'Get Started',
            },
            {
              name: 'Pro',
              price: '$29',
              features: ['All 15+ tools', '5,000 credits/month', 'Priority support', 'Advanced analytics'],
              cta: 'Start Free Trial',
              popular: true,
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              features: ['All tools + custom', 'Unlimited credits', 'Dedicated support', 'API access'],
              cta: 'Contact Sales',
            },
          ].map((plan, index) => (
            <div
              key={index}
              className={`rounded-lg p-8 card-shadow transition ${
                plan.popular
                  ? 'glass-effect border-2 border-blue-500 transform scale-105'
                  : 'glass-effect border border-slate-700'
              }`}
            >
              {plan.popular && (
                <div className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="text-3xl font-bold text-white mb-6">
                {plan.price}
                {plan.price !== 'Custom' && <span className="text-sm text-gray-400">/month</span>}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-gray-300 flex items-center space-x-2">
                    <span className="text-blue-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-2 rounded-lg font-semibold transition ${
                  plan.popular
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'border border-gray-400 text-gray-300 hover:text-white'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="glass-effect p-12 rounded-lg text-center card-shadow">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Workflow?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of engineers already using our AI tools to boost productivity and deliver better results.
          </p>
          <Link
            to="/register"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center space-x-2 transition"
          >
            <span>Start Your Free Trial</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Follow</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 AI Tools Marketplace. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
