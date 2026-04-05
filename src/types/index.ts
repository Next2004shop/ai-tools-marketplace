export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: Date
  subscriptionTier: 'free' | 'pro' | 'enterprise'
  subscriptionExpiresAt?: Date
}

export interface AITool {
  id: string
  name: string
  description: string
  category: 'civil-engineering' | 'mechanical-engineering' | 'electrical-engineering' | 'general-productivity'
  icon: string
  image: string
  features: string[]
  pricing: {
    free: boolean
    pro: boolean
    enterprise: boolean
  }
  credits: number // Credits required per use
  apiEndpoint: string
  documentation: string
  tags: string[]
  rating: number
  reviews: number
  status: 'active' | 'beta' | 'coming-soon'
}

export interface ToolCategory {
  id: string
  name: string
  description: string
  icon: string
  toolCount: number
}

export interface Subscription {
  id: string
  userId: string
  tier: 'free' | 'pro' | 'enterprise'
  status: 'active' | 'cancelled' | 'expired'
  startDate: Date
  endDate?: Date
  monthlyCredits: number
  creditsUsed: number
  autoRenew: boolean
}

export interface ToolUsage {
  id: string
  userId: string
  toolId: string
  creditsUsed: number
  timestamp: Date
  status: 'success' | 'failed'
  result?: string
}

export interface Payment {
  id: string
  userId: string
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed'
  subscriptionTier: string
  createdAt: Date
  stripePaymentId?: string
}

export interface DashboardStats {
  totalUsers: number
  activeSubscriptions: number
  totalCreditsUsed: number
  totalRevenue: number
  topTools: AITool[]
  recentActivity: ToolUsage[]
}
