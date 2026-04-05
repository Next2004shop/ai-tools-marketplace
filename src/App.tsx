import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useUserStore } from '@/store/useUserStore'
import { useToolsStore } from '@/store/useToolsStore'
import { mockTools, mockToolCategories } from '@/utils/mockData'

// Pages
import LandingPage from '@/pages/LandingPage'
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'
import DashboardPage from '@/pages/DashboardPage'
import MarketplacePage from '@/pages/MarketplacePage'
import ToolDetailPage from '@/pages/ToolDetailPage'
import SubscriptionPage from '@/pages/SubscriptionPage'
import SettingsPage from '@/pages/SettingsPage'
import AdminDashboard from '@/pages/AdminDashboard'

// Components
import PrivateRoute from '@/components/PrivateRoute'
import Navigation from '@/components/Navigation'

function App() {
  const { isAuthenticated, setUser, setSubscription } = useUserStore()
  const { setTools, setCategories } = useToolsStore()

  useEffect(() => {
    // Initialize tools and categories
    setTools(mockTools)
    setCategories(mockToolCategories)

    // Check for existing auth token
    const authToken = localStorage.getItem('authToken')
    if (authToken) {
      // In a real app, verify the token with the backend
      const mockUser = {
        id: '1',
        email: 'user@example.com',
        name: 'John Doe',
        createdAt: new Date(),
        subscriptionTier: 'pro' as const,
      }
      setUser(mockUser)

      const mockSubscription = {
        id: '1',
        userId: '1',
        tier: 'pro' as const,
        status: 'active' as const,
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        monthlyCredits: 5000,
        creditsUsed: 1250,
        autoRenew: true,
      }
      setSubscription(mockSubscription)
    }
  }, [setTools, setCategories, setUser, setSubscription])

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {isAuthenticated && <Navigation />}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/marketplace"
            element={
              <PrivateRoute>
                <MarketplacePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/tool/:id"
            element={
              <PrivateRoute>
                <ToolDetailPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/subscription"
            element={
              <PrivateRoute>
                <SubscriptionPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <PrivateRoute>
                <SettingsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <PrivateRoute adminOnly>
                <AdminDashboard />
              </PrivateRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
