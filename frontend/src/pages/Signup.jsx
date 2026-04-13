import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import {
  Radar, Eye, EyeOff, ArrowRight,
  Loader2, AlertCircle, CheckCircle2, Shield
} from 'lucide-react'

const passwordChecks = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'Contains uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { label: 'Contains lowercase letter', test: (p) => /[a-z]/.test(p) },
  { label: 'Contains a number', test: (p) => /\d/.test(p) },
  { label: 'Contains special character', test: (p) => /[!@#$%^&*(),.?":{}|<>]/.test(p) },
]

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const passwordStrength = passwordChecks.filter(c => c.test(password)).length
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'][passwordStrength]
  const strengthColor = ['', '#ff073a', '#ff6d00', '#ffd600', '#00e5ff', '#00ff41'][passwordStrength]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (passwordStrength < 3) {
      setError('Password is too weak. Please make it stronger.')
      return
    }

    if (!agreeTerms) {
      setError('Please accept the terms and conditions')
      return
    }

    setLoading(true)
    try {
      const result = await signup(name, email, password)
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
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#b829e3]/[0.04] rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#00ff41]/[0.04] rounded-full blur-[150px]" />

      {/* Left side - Branding (hidden on mobile) */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative z-10 p-12">
        <div className="max-w-md">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#b829e3] to-[#00e5ff] flex items-center justify-center shadow-lg shadow-[#b829e3]/20">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="font-display text-xl font-bold tracking-wider text-[#00ff41]">
                  NMAP<span className="text-[#00e5ff]">CLONE</span>
                </h1>
                <p className="text-xs text-slate-500 font-mono">v7.95-beta</p>
              </div>
            </div>

            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Join the<br />
              <span className="text-[#b829e3]">Reconnaissance</span><br />
              Network
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-10">
              Create your account to access advanced scanning tools, 
              vulnerability detection, and real-time network analysis capabilities.
            </p>

            <div className="space-y-4">
              {[
                'Port scanning with 8 scan techniques',
                'Real-time vulnerability detection (CVE)',
                'Interactive network topology mapping',
                'OS fingerprinting & service detection',
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#00ff41] shrink-0" />
                  <span className="text-sm text-slate-400">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side - Signup Form */}
      <div className="flex-1 flex items-center justify-center relative z-10 p-6 sm:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[420px]"
        >
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#b829e3] to-[#00e5ff] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#b829e3]/20">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h1 className="font-display text-xl font-bold tracking-wider text-white">
              CREATE <span className="text-[#b829e3]">ACCOUNT</span>
            </h1>
            <p className="text-slate-500 text-xs font-mono mt-1">Join the reconnaissance network</p>
          </div>

          {/* Card */}
          <div className="rounded-2xl border border-[#1e293b]/80 bg-[#111827]/70 backdrop-blur-xl p-8 sm:p-10 shadow-2xl shadow-black/20">
            <div className="hidden lg:block mb-8">
              <h2 className="text-2xl font-bold text-white">Create Account</h2>
              <p className="text-sm text-slate-500 mt-2">Set up your reconnaissance profile</p>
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

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2.5">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0a0e17]/80 border border-[#1e293b] text-sm text-slate-200 
                    placeholder-slate-600 outline-none focus:border-[#b829e3]/40 focus:ring-2 focus:ring-[#b829e3]/10 
                    transition-all duration-200"
                />
              </div>

              <div className="space-y-2.5">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@nmapclone.io"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0a0e17]/80 border border-[#1e293b] text-sm text-slate-200 
                    placeholder-slate-600 outline-none focus:border-[#b829e3]/40 focus:ring-2 focus:ring-[#b829e3]/10 
                    transition-all duration-200 font-mono"
                />
              </div>

              {/* Password */}
              <div className="space-y-2.5">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full px-4 pr-14 py-3.5 rounded-xl bg-[#0a0e17]/80 border border-[#1e293b] text-sm text-slate-200 
                      placeholder-slate-600 outline-none focus:border-[#b829e3]/40 focus:ring-2 focus:ring-[#b829e3]/10 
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

                {/* Password Strength */}
                {password && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider">Strength</span>
                      <span className="text-[10px] font-mono font-semibold" style={{ color: strengthColor }}>{strengthLabel}</span>
                    </div>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map(i => (
                        <div
                          key={i}
                          className="h-1.5 flex-1 rounded-full transition-all duration-300"
                          style={{ backgroundColor: i <= passwordStrength ? strengthColor : '#1e293b' }}
                        />
                      ))}
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {passwordChecks.map((check) => (
                        <div key={check.label} className="flex items-center gap-2.5">
                          <CheckCircle2
                            className="w-3.5 h-3.5 transition-colors shrink-0"
                            style={{ color: check.test(password) ? '#00ff41' : '#1e293b' }}
                          />
                          <span className={`text-[11px] font-mono transition-colors ${check.test(password) ? 'text-slate-400' : 'text-slate-600'}`}>
                            {check.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="space-y-2.5">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    className={`w-full px-4 pr-14 py-3.5 rounded-xl bg-[#0a0e17]/80 text-sm text-slate-200 
                      placeholder-slate-600 outline-none transition-all duration-200 font-mono border
                      ${confirmPassword && confirmPassword !== password 
                        ? 'border-[#ff073a]/40 focus:ring-2 focus:ring-[#ff073a]/10' 
                        : confirmPassword && confirmPassword === password
                          ? 'border-[#00ff41]/40 focus:ring-2 focus:ring-[#00ff41]/10'
                          : 'border-[#1e293b] focus:border-[#b829e3]/40 focus:ring-2 focus:ring-[#b829e3]/10'
                      }`}
                  />
                  {confirmPassword && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      {confirmPassword === password ? (
                        <CheckCircle2 className="w-[18px] h-[18px] text-[#00ff41]" />
                      ) : (
                        <AlertCircle className="w-[18px] h-[18px] text-[#ff073a]" />
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 cursor-pointer group pt-1">
                <button
                  type="button"
                  onClick={() => setAgreeTerms(!agreeTerms)}
                  className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all
                    ${agreeTerms 
                      ? 'bg-[#b829e3] border-[#b829e3]' 
                      : 'border-[#334155] group-hover:border-[#b829e3]/50'}`}
                >
                  {agreeTerms && <CheckCircle2 className="w-3 h-3 text-white" />}
                </button>
                <span className="text-xs text-slate-500 leading-relaxed">
                  I agree to the <span className="text-[#b829e3] cursor-pointer">Terms of Service</span> and{' '}
                  <span className="text-[#b829e3] cursor-pointer">Privacy Policy</span>.
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-semibold text-sm transition-all duration-300 mt-2
                  bg-gradient-to-r from-[#b829e3] to-[#00e5ff] text-white 
                  hover:shadow-lg hover:shadow-[#b829e3]/20 hover:brightness-110 active:scale-[0.98]
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Login Link */}
          <p className="text-center mt-8 text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-[#00e5ff] hover:text-[#00e5ff]/80 font-semibold transition-colors">
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
