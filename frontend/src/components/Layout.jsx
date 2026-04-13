import { useState, useEffect } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import {
  Activity, Radar, Network, Shield, Monitor, History,
  TerminalSquare, ChevronLeft, ChevronRight, Wifi, Search,
  BarChart3, Menu, Zap, Globe, LogOut, User
} from 'lucide-react'

const navItems = [
  { path: '/', label: 'Dashboard', icon: Activity, color: '#00ff41' },
  { path: '/scanner', label: 'Scan Target', icon: Radar, color: '#00e5ff' },
  { path: '/results', label: 'Scan Results', icon: BarChart3, color: '#b829e3' },
  { path: '/network-map', label: 'Network Map', icon: Network, color: '#00ff41' },
  { path: '/port-analysis', label: 'Port Analysis', icon: Search, color: '#ff6d00' },
  { path: '/vuln-scanner', label: 'Vuln Scanner', icon: Shield, color: '#ff073a' },
  { path: '/os-detection', label: 'OS Detection', icon: Monitor, color: '#ffd600' },
  { path: '/history', label: 'Scan History', icon: History, color: '#00e5ff' },
  { path: '/terminal', label: 'Terminal', icon: TerminalSquare, color: '#00ff41' },
]

export default function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [showUserMenu, setShowUserMenu] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setShowUserMenu(false)
  }, [location])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const userInitials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : 'U'

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0e17]">
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`fixed lg:relative z-50 h-full flex flex-col border-r border-[#1e293b]/60 bg-[#0d1117]/95 backdrop-blur-xl
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          transition-transform duration-300 ease-in-out`}
        animate={{ width: collapsed ? 76 : 250 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-[60px] border-b border-[#1e293b]/60 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00ff41] to-[#00e5ff] flex items-center justify-center shrink-0">
            <Radar className="w-5 h-5 text-[#0a0e17]" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <h1 className="font-display text-sm font-bold tracking-wider text-[#00ff41] whitespace-nowrap">
                  NMAP<span className="text-[#00e5ff]">CLONE</span>
                </h1>
                <p className="text-[10px] text-slate-600 font-mono">v7.95-beta</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`group flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl transition-all duration-200 relative
                  ${isActive
                    ? 'bg-white/[0.06] text-white'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.03]'
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full"
                    style={{ backgroundColor: item.color }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon
                  className="w-[18px] h-[18px] shrink-0 transition-colors duration-200"
                  style={{ color: isActive ? item.color : undefined }}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="text-[13px] font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {collapsed && (
                  <div className="absolute left-full ml-3 px-3 py-2 bg-[#1a1f2e] text-xs text-slate-300 rounded-lg 
                    opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50
                    border border-[#1e293b] shadow-xl shadow-black/30">
                    {item.label}
                  </div>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-[#1e293b]/60 p-4 shrink-0 space-y-3">
          {!collapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-mono text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse" />
                <span>SYSTEM ONLINE</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono text-slate-600">
                <Globe className="w-3 h-3" />
                <span>{currentTime.toLocaleTimeString('en-US', { hour12: false })}</span>
              </div>
            </motion.div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex w-full items-center justify-center p-2 rounded-lg text-slate-500 
              hover:text-slate-300 hover:bg-white/[0.03] transition-colors"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-[60px] border-b border-[#1e293b]/60 bg-[#0d1117]/80 backdrop-blur-xl flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-5">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-white transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-[#1e293b]/60">
              <Search className="w-4 h-4 text-slate-600" />
              <input
                type="text"
                placeholder="Search targets, scans..."
                className="bg-transparent text-slate-300 placeholder-slate-600 outline-none w-48 lg:w-56 font-mono text-xs"
              />
              <kbd className="text-[10px] text-slate-600 bg-[#0a0e17] px-1.5 py-0.5 rounded border border-[#1e293b]/60">⌘K</kbd>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="hidden md:flex items-center gap-2 text-xs font-mono">
              <Wifi className="w-3.5 h-3.5 text-[#00ff41]" />
              <span className="text-slate-500">192.168.1.0/24</span>
            </div>
            <div className="hidden md:block h-4 w-px bg-[#1e293b]/60" />
            <div className="hidden md:flex items-center gap-2 text-xs font-mono">
              <Zap className="w-3.5 h-3.5 text-[#ffd600]" />
              <span className="text-slate-500">Ready</span>
            </div>
            <div className="hidden md:block h-4 w-px bg-[#1e293b]/60" />
            
            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-white/[0.03] transition-colors -mr-2"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00ff41] to-[#00e5ff] flex items-center justify-center">
                  <span className="text-[10px] font-bold text-[#0a0e17]">{userInitials}</span>
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-medium text-slate-300 leading-none">{user?.name || 'Operator'}</p>
                  <p className="text-[10px] font-mono text-slate-600 mt-1">{user?.email || ''}</p>
                </div>
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 5, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-[#1e293b]/80 bg-[#111827] shadow-2xl shadow-black/40 overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-[#1e293b]/60">
                      <p className="text-sm font-semibold text-slate-200">{user?.name}</p>
                      <p className="text-xs font-mono text-slate-500 mt-1">{user?.email}</p>
                    </div>
                    <div className="p-2">
                      <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] transition-colors">
                        <User className="w-4 h-4" />
                        Profile Settings
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs text-[#ff073a]/80 hover:text-[#ff073a] hover:bg-[#ff073a]/[0.06] transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content — key spacing fix */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10">
          <div className="max-w-[1400px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
