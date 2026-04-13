import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import {
  Radar, Lock, Eye, EyeOff, ArrowRight,
  Loader2, AlertCircle, Shield, Zap, Globe
} from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)
    try {
      const result = await login(email, password)
      if (result.requiresOTP) {
        navigate('/verify-otp')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] flex relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#00ff41]/[0.04] rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#00e5ff]/[0.04] rounded-full blur-[150px]" />

      {/* Left side - Branding (hidden on mobile) */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative z-10 p-12">
        <div className="max-w-md">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00ff41] to-[#00e5ff] flex items-center justify-center shadow-lg shadow-[#00ff41]/20">
                <Radar className="w-7 h-7 text-[#0a0e17]" />
              </div>
              <div>
                <h1 className="font-display text-xl font-bold tracking-wider text-[#00ff41]">
                  NMAP<span className="text-[#00e5ff]">CLONE</span>
                </h1>
                <p className="text-xs text-slate-500 font-mono">v7.95-beta</p>
              </div>
            </div>

            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Network<br />
              <span className="text-[#00ff41]">Reconnaissance</span><br />
              Suite
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-10">
              Advanced port scanning, vulnerability detection, OS fingerprinting,
              and network topology mapping — all in one modern interface.
            </p>

            <div className="flex items-center gap-6">
              {[
                { icon: Shield, label: 'JWT Auth', color: '#00ff41' },
                { icon: Zap, label: '2FA OTP', color: '#00e5ff' },
                { icon: Lock, label: 'Encrypted', color: '#b829e3' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${item.color}12` }}>
                      <Icon className="w-4 h-4" style={{ color: item.color }} />
                    </div>
                    <span className="text-xs font-mono text-slate-500">{item.label}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center relative z-10 p-6 sm:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-[420px]"
        >
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-12">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00ff41] to-[#00e5ff] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#00ff41]/20">
              <Radar className="w-7 h-7 text-[#0a0e17]" />
            </div>
            <h1 className="font-display text-xl font-bold tracking-wider text-[#00ff41]">
              NMAP<span className="text-[#00e5ff]">CLONE</span>
            </h1>
            <p className="text-slate-500 text-xs font-mono mt-1">Network Reconnaissance Suite</p>
          </div>

          {/* Card */}
          <div className="rounded-2xl border border-[#1e293b]/80 bg-[#111827]/70 backdrop-blur-xl p-8 sm:p-10 shadow-2xl shadow-black/20">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white">Welcome back</h2>
              <p className="text-sm text-slate-500 mt-2">Sign in to access your dashboard</p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#ff073a]/8 border border-[#ff073a]/15 mb-7"
              >
                <AlertCircle className="w-4 h-4 text-[#ff073a] shrink-0" />
                <span className="text-sm text-[#ff073a]/90">{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div className="space-y-2.5">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-4 rounded-xl bg-[#0a0e17]/80 border border-[#1e293b] text-sm text-slate-200 
                    placeholder-slate-600 outline-none focus:border-[#00e5ff]/40 focus:ring-2 focus:ring-[#00e5ff]/10 
                    transition-all duration-200 font-mono"
                />
              </div>

              {/* Password */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">Password</label>
                  <button type="button" className="text-[11px] text-[#00e5ff]/70 hover:text-[#00e5ff] font-mono transition-colors">
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 pr-14 py-4 rounded-xl bg-[#0a0e17]/80 border border-[#1e293b] text-sm text-slate-200 
                      placeholder-slate-600 outline-none focus:border-[#00e5ff]/40 focus:ring-2 focus:ring-[#00e5ff]/10 
                      transition-all duration-200 font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-semibold text-sm transition-all duration-300 mt-2
                  bg-gradient-to-r from-[#00ff41] to-[#00e5ff] text-[#0a0e17] 
                  hover:shadow-lg hover:shadow-[#00ff41]/20 hover:brightness-110 active:scale-[0.98]
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Sign Up Link */}
          <p className="text-center mt-8 text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#00ff41] hover:text-[#00ff41]/80 font-semibold transition-colors">
              Create Account
            </Link>
          </p>

          {/* Footer */}
          <div className="text-center mt-6 flex items-center justify-center gap-2 text-[10px] font-mono text-slate-700">
            <Globe className="w-3 h-3" />
            <span>Secured connection · TLS 1.3</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
