import { useUserStore } from '@/store/useUserStore'
import { Check, X } from 'lucide-react'

export default function SubscriptionPage() {
  const { subscription } = useUserStore()

  const plans = [
    {
      name: 'Free',
      price: '$0',
      credits: 100,
      features: [
        { name: 'Basic tools access', included: true },
        { name: 'Community support', included: true },
        { name: '100 credits/month', included: true },
        { name: 'Advanced tools', included: false },
        { name: 'Priority support', included: false },
        { name: 'API access', included: false },
      ],
      cta: 'Current Plan',
      current: subscription?.tier === 'free',
    },
    {
      name: 'Pro',
      price: '$29',
      credits: 5000,
      features: [
        { name: 'All tools access', included: true },
        { name: 'Priority support', included: true },
        { name: '5,000 credits/month', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'Team collaboration', included: false },
        { name: 'API access', included: false },
      ],
      cta: 'Upgrade to Pro',
      current: subscription?.tier === 'pro',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      credits: 'Unlimited',
      features: [
        { name: 'All tools access', included: true },
        { name: 'Dedicated support', included: true },
        { name: 'Unlimited credits', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'Team collaboration', included: true },
        { name: 'API access', included: true },
      ],
      cta: 'Contact Sales',
      current: subscription?.tier === 'enterprise',
    },
  ]

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-white mb-4">Subscription Plans</h1>
        <p className="text-gray-400 text-lg">
          Choose the perfect plan for your needs. Upgrade or downgrade anytime.
        </p>
      </div>

      {/* Current Subscription Info */}
      {subscription && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="glass-effect p-6 rounded-lg card-shadow">
            <h2 className="text-xl font-semibold text-white mb-4">Your Current Subscription</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <p className="text-gray-400 text-sm mb-1">Plan</p>
                <p className="text-2xl font-bold text-white capitalize">{subscription.tier}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Status</p>
                <p className="text-2xl font-bold text-green-400 capitalize">{subscription.status}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Credits Used</p>
                <p className="text-2xl font-bold text-white">
                  {subscription.creditsUsed} / {subscription.monthlyCredits}
                </p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Remaining</p>
                <p className="text-2xl font-bold text-blue-400">
                  {subscription.monthlyCredits - subscription.creditsUsed}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-400">Monthly Credit Usage</p>
                <p className="text-sm text-gray-400">
                  {Math.round((subscription.creditsUsed / subscription.monthlyCredits) * 100)}%
                </p>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min((subscription.creditsUsed / subscription.monthlyCredits) * 100, 100)}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Plans Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-lg card-shadow transition ${
                plan.popular
                  ? 'glass-effect border-2 border-blue-500 transform md:scale-105'
                  : 'glass-effect border border-slate-700'
              }`}
            >
              {plan.popular && (
                <div className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full inline-block m-6">
                  MOST POPULAR
                </div>
              )}

              <div className={`p-8 ${plan.popular ? 'pt-4' : ''}`}>
                {/* Plan Name */}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.price !== 'Custom' && (
                    <span className="text-gray-400 ml-2">/month</span>
                  )}
                </div>

                {/* Credits */}
                <div className="mb-6 pb-6 border-b border-slate-700">
                  <p className="text-gray-400 text-sm mb-1">Monthly Credits</p>
                  <p className="text-2xl font-semibold text-blue-400">
                    {typeof plan.credits === 'number' ? plan.credits.toLocaleString() : plan.credits}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span
                        className={feature.included ? 'text-gray-300' : 'text-gray-500'}
                      >
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  disabled={plan.current}
                  className={`w-full py-3 rounded-lg font-semibold transition ${
                    plan.current
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      : plan.popular
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'border border-gray-400 text-gray-300 hover:text-white hover:border-gray-300'
                  }`}
                >
                  {plan.current ? 'Current Plan' : plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <h2 className="text-3xl font-bold text-white mb-8">Frequently Asked Questions</h2>

        <div className="space-y-6">
          {[
            {
              q: 'Can I change my plan anytime?',
              a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.',
            },
            {
              q: 'What happens to unused credits?',
              a: 'Credits reset at the beginning of each billing cycle. Unused credits do not carry over to the next month.',
            },
            {
              q: 'Is there a free trial?',
              a: 'Yes! All new users get a 14-day free trial of the Pro plan with 5,000 credits.',
            },
            {
              q: 'Do you offer refunds?',
              a: 'We offer a 30-day money-back guarantee if you\'re not satisfied with your subscription.',
            },
            {
              q: 'What payment methods do you accept?',
              a: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.',
            },
            {
              q: 'Can I cancel my subscription?',
              a: 'Yes, you can cancel anytime. Your access continues until the end of your billing period.',
            },
          ].map((faq, index) => (
            <div key={index} className="glass-effect p-6 rounded-lg card-shadow">
              <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-gray-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
