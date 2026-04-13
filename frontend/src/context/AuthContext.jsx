import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// Simulated JWT utilities
const generateToken = (user) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payload = btoa(JSON.stringify({
    sub: user.id,
    email: user.email,
    name: user.name,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 3600 // 1 hour
  }))
  const signature = btoa(`${header}.${payload}.nmapclone-secret-key`)
  return `${header}.${payload}.${signature}`
}

const decodeToken = (token) => {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const payload = JSON.parse(atob(parts[1]))
    if (payload.exp < Math.floor(Date.now() / 1000)) return null // expired
    return payload
  } catch {
    return null
  }
}

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

// Simulated user store 
const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem('nmapclone_users') || '[]')
  } catch {
    return []
  }
}

const saveUsers = (users) => {
  localStorage.setItem('nmapclone_users', JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)
  const [otpData, setOtpData] = useState(null) // { email, otp, purpose, tempUser }

  // Check for existing session on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('nmapclone_token')
    if (savedToken) {
      const decoded = decodeToken(savedToken)
      if (decoded) {
        setUser({ id: decoded.sub, email: decoded.email, name: decoded.name })
        setToken(savedToken)
      } else {
        localStorage.removeItem('nmapclone_token')
      }
    }
    setLoading(false)
  }, [])

  const signup = async (name, email, password) => {
    // Simulate API delay
    await new Promise(r => setTimeout(r, 1000))

    const users = getUsers()
    if (users.find(u => u.email === email)) {
      throw new Error('An account with this email already exists')
    }

    // Generate and "send" OTP
    const otp = generateOTP()
    console.log(`%c📧 OTP for ${email}: ${otp}`, 'color: #00ff41; font-size: 16px; font-weight: bold;')
    
    setOtpData({
      email,
      otp,
      purpose: 'signup',
      tempUser: { 
        id: `usr_${Date.now()}`, 
        name, 
        email, 
        password: btoa(password), // basic encoding (not real encryption)
        createdAt: new Date().toISOString()
      }
    })

    return { requiresOTP: true, email }
  }

  const verifyOTP = async (inputOtp) => {
    await new Promise(r => setTimeout(r, 800))

    if (!otpData) throw new Error('No OTP verification pending')
    
    if (inputOtp !== otpData.otp) {
      throw new Error('Invalid OTP. Please try again.')
    }

    if (otpData.purpose === 'signup') {
      // Save user
      const users = getUsers()
      users.push(otpData.tempUser)
      saveUsers(users)

      // Auto login
      const jwt = generateToken(otpData.tempUser)
      localStorage.setItem('nmapclone_token', jwt)
      setToken(jwt)
      setUser({ id: otpData.tempUser.id, email: otpData.tempUser.email, name: otpData.tempUser.name })
    } else if (otpData.purpose === 'login') {
      const jwt = generateToken(otpData.tempUser)
      localStorage.setItem('nmapclone_token', jwt)
      setToken(jwt)
      setUser({ id: otpData.tempUser.id, email: otpData.tempUser.email, name: otpData.tempUser.name })
    }

    setOtpData(null)
    return { success: true }
  }

  const resendOTP = async () => {
    await new Promise(r => setTimeout(r, 500))
    if (!otpData) throw new Error('No OTP verification pending')
    
    const newOtp = generateOTP()
    console.log(`%c📧 New OTP for ${otpData.email}: ${newOtp}`, 'color: #00ff41; font-size: 16px; font-weight: bold;')
    setOtpData({ ...otpData, otp: newOtp })
    return { success: true }
  }

  const login = async (email, password) => {
    await new Promise(r => setTimeout(r, 1000))

    const users = getUsers()
    const foundUser = users.find(u => u.email === email && u.password === btoa(password))
    
    if (!foundUser) {
      throw new Error('Invalid email or password')
    }

    // Generate OTP for 2FA
    const otp = generateOTP()
    console.log(`%c🔐 2FA OTP for ${email}: ${otp}`, 'color: #00e5ff; font-size: 16px; font-weight: bold;')

    setOtpData({
      email,
      otp,
      purpose: 'login',
      tempUser: foundUser
    })

    return { requiresOTP: true, email }
  }

  const logout = () => {
    localStorage.removeItem('nmapclone_token')
    setUser(null)
    setToken(null)
    setOtpData(null)
  }

  const value = {
    user,
    token,
    loading,
    otpData,
    isAuthenticated: !!user,
    signup,
    login,
    logout,
    verifyOTP,
    resendOTP,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
