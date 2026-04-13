import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Scanner from './pages/Scanner'
import Results from './pages/Results'
import NetworkMap from './pages/NetworkMap'
import PortAnalysis from './pages/PortAnalysis'
import VulnScanner from './pages/VulnScanner'
import OSDetection from './pages/OSDetection'
import History from './pages/History'
import Terminal from './pages/Terminal'
import Login from './pages/Login'
import Signup from './pages/Signup'
import VerifyOTP from './pages/VerifyOTP'
import { Loader2 } from 'lucide-react'

// Protected route wrapper
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-[#00ff41] animate-spin" />
          <p className="text-sm font-mono text-slate-500">Authenticating...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

// Public route wrapper (redirects to dashboard if already logged in)
function PublicRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#00ff41] animate-spin" />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}

function App() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        {/* Public Auth Routes */}
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
        <Route path="/verify-otp" element={<VerifyOTP />} />

        {/* Protected App Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <div className="scanlines">
              <Layout>
                <Dashboard />
              </Layout>
            </div>
          </ProtectedRoute>
        } />
        <Route path="/scanner" element={
          <ProtectedRoute>
            <div className="scanlines">
              <Layout>
                <Scanner />
              </Layout>
            </div>
          </ProtectedRoute>
        } />
        <Route path="/results" element={
          <ProtectedRoute>
            <div className="scanlines">
              <Layout>
                <Results />
              </Layout>
            </div>
          </ProtectedRoute>
        } />
        <Route path="/network-map" element={
          <ProtectedRoute>
            <div className="scanlines">
              <Layout>
                <NetworkMap />
              </Layout>
            </div>
          </ProtectedRoute>
        } />
        <Route path="/port-analysis" element={
          <ProtectedRoute>
            <div className="scanlines">
              <Layout>
                <PortAnalysis />
              </Layout>
            </div>
          </ProtectedRoute>
        } />
        <Route path="/vuln-scanner" element={
          <ProtectedRoute>
            <div className="scanlines">
              <Layout>
                <VulnScanner />
              </Layout>
            </div>
          </ProtectedRoute>
        } />
        <Route path="/os-detection" element={
          <ProtectedRoute>
            <div className="scanlines">
              <Layout>
                <OSDetection />
              </Layout>
            </div>
          </ProtectedRoute>
        } />
        <Route path="/history" element={
          <ProtectedRoute>
            <div className="scanlines">
              <Layout>
                <History />
              </Layout>
            </div>
          </ProtectedRoute>
        } />
        <Route path="/terminal" element={
          <ProtectedRoute>
            <div className="scanlines">
              <Layout>
                <Terminal />
              </Layout>
            </div>
          </ProtectedRoute>
        } />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

export default App
