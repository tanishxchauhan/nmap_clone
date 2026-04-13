import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import {
  ShieldCheck, Loader2, AlertCircle, RefreshCw,
  CheckCircle2, Mail, ArrowLeft
} from 'lucide-react'

export default function VerifyOTP() {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(0)
  const [success, setSuccess] = useState(false)
  const inputRefs = useRef([])
  const { verifyOTP, resendOTP, otpData } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!otpData) navigate('/login')
  }, [otpData, navigate])

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendCooldown])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  const handleChange = (index, value) => {
    if (value.length > 1) {
      const digits = value.replace(/\D/g, '').slice(0, 6).split('')
      const newOtp = [...otp]
      digits.forEach((d, i) => {
        if (index + i < 6) newOtp[index + i] = d
      })
      setOtp(newOtp)
      const nextIndex = Math.min(index + digits.length, 5)
      inputRefs.current[nextIndex]?.focus()
      return
    }

    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    setError('')

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
      const newOtp = [...otp]
      newOtp[index - 1] = ''
      setOtp(newOtp)
    }
  }

  const handleVerify = async () => {
    const code = otp.join('')
    if (code.length !== 6) {
      setError('Please enter the full 6-digit code')
      return
    }

    setLoading(true)
    setError('')
    try {
      await verifyOTP(code)
      setSuccess(true)
      setTimeout(() => navigate('/'), 1500)
    } catch (err) {
      setError(err.message)
      setOtp(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    setResending(true)
    try {
      await resendOTP()
      setResendCooldown(30)
      setOtp(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
    } catch (err) {
      setError(err.message)
    } finally {
      setResending(false)
    }
  }

  useEffect(() => {
    if (otp.every(d => d !== '') && !loading) {
      handleVerify()
    }
  }, [otp])

  if (!otpData) return null

  const maskedEmail = otpData.email.replace(/(.{2})(.*)(@.*)/, '$1***$3')

  return (
    <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#00e5ff]/[0.04] rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-[#00ff41]/[0.04] rounded-full blur-[150px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[440px] relative z-10"
      >
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 font-mono mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        {/* Icon & Title */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg
              ${success 
                ? 'bg-gradient-to-br from-[#00ff41] to-[#00e5ff] shadow-[#00ff41]/20' 
                : 'bg-gradient-to-br from-[#00e5ff] to-[#b829e3] shadow-[#00e5ff]/20'}`}
          >
            {success ? (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                <CheckCircle2 className="w-10 h-10 text-white" />
              </motion.div>
            ) : (
              <ShieldCheck className="w-10 h-10 text-white" />
            )}
          </motion.div>
          <h1 className="font-display text-2xl font-bold text-white mb-2">
            {success ? 'Verified!' : 'Verify Identity'}
          </h1>
          <p className="text-slate-500 text-sm max-w-[300px] mx-auto leading-relaxed">
            {success 
              ? 'Authentication successful. Redirecting to dashboard...' 
              : <>We sent a 6-digit verification code to <span className="text-[#00e5ff] font-mono">{maskedEmail}</span></>
            }
          </p>
        </div>

        {!success && (
          <div className="rounded-2xl border border-[#1e293b]/80 bg-[#111827]/70 backdrop-blur-xl p-8 sm:p-10 shadow-2xl shadow-black/20">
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

            {/* OTP hint */}
            <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#00ff41]/[0.06] border border-[#00ff41]/10 mb-8">
              <Mail className="w-4 h-4 text-[#00ff41] shrink-0" />
              <span className="text-xs text-[#00ff41]/80 font-mono">Open browser console (F12) to see your OTP</span>
            </div>

            {/* OTP Input */}
            <div className="flex justify-center gap-3 sm:gap-4 mb-8">
              {otp.map((digit, index) => (
                <motion.input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-xl font-mono font-bold rounded-xl border-2 bg-[#0a0e17]/80 
                    outline-none transition-all duration-200
                    ${digit 
                      ? 'border-[#00e5ff]/60 text-[#00e5ff] shadow-[0_0_15px_rgba(0,229,255,0.1)]' 
                      : 'border-[#1e293b] text-slate-300 focus:border-[#00e5ff]/40'}`}
                />
              ))}
            </div>

            {/* Verify Button */}
            <button
              onClick={handleVerify}
              disabled={loading || otp.some(d => !d)}
              className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-semibold text-sm transition-all duration-300
                bg-gradient-to-r from-[#00e5ff] to-[#b829e3] text-white 
                hover:shadow-lg hover:shadow-[#00e5ff]/20 hover:brightness-110 active:scale-[0.98]
                disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:brightness-100"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  Verify Code
                </>
              )}
            </button>

            {/* Resend */}
            <div className="text-center mt-8 space-y-2">
              <p className="text-xs text-slate-600 font-mono">Didn't receive the code?</p>
              <button
                onClick={handleResend}
                disabled={resendCooldown > 0 || resending}
                className="inline-flex items-center gap-2 text-sm text-[#00e5ff] hover:text-[#00e5ff]/80 
                  disabled:text-slate-600 disabled:cursor-not-allowed font-mono transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${resending ? 'animate-spin' : ''}`} />
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
