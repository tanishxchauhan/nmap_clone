import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Activity, Radar, Shield, Network, Monitor, Zap, Search,
  ArrowUpRight, ArrowDownRight, Wifi, Globe, Lock,
  AlertTriangle, CheckCircle2, Clock, Target, Server
} from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}

// Simulated live stats
function useAnimatedNumber(target, duration = 2000) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let start = 0
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setValue(target)
        clearInterval(timer)
      } else {
        setValue(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])
  return value
}

function StatCard({ icon: Icon, label, value, change, color, trend }) {
  const animatedValue = useAnimatedNumber(parseInt(value) || 0)
  return (
    <motion.div
      variants={itemVariants}
      className="relative overflow-hidden rounded-2xl border border-[#1e293b]/60 bg-[#111827]/60 backdrop-blur-sm p-6 
        hover:border-[#334155]/60 transition-all duration-300 group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon className="w-full h-full" style={{ color }} />
      </div>
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">{label}</p>
          <p className="text-3xl font-bold font-display" style={{ color }}>{typeof value === 'number' ? animatedValue : value}</p>
        </div>
        <div className="p-2 rounded-lg" style={{ backgroundColor: `${color}15` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
      </div>
      {change && (
        <div className="flex items-center gap-1 mt-3 relative z-10">
          {trend === 'up' ? (
            <ArrowUpRight className="w-3 h-3 text-[#00ff41]" />
          ) : (
            <ArrowDownRight className="w-3 h-3 text-[#ff073a]" />
          )}
          <span className={`text-xs font-mono ${trend === 'up' ? 'text-[#00ff41]' : 'text-[#ff073a]'}`}>
            {change}
          </span>
          <span className="text-xs text-slate-600 font-mono">vs last hour</span>
        </div>
      )}
    </motion.div>
  )
}

function LiveFeed() {
  const [logs, setLogs] = useState([])
  const feedRef = useRef(null)

  const logTemplates = [
    { msg: 'SYN scan completed on 192.168.1.{n}', type: 'success' },
    { msg: 'Port 443 open on 10.0.0.{n}', type: 'info' },
    { msg: 'TCP connection timeout 172.16.{n}.1', type: 'warning' },
    { msg: 'Host 192.168.1.{n} is up (0.0{n}s latency)', type: 'success' },
    { msg: 'CVE-2024-{n}12 detected on 10.0.0.{n}', type: 'danger' },
    { msg: 'Service detection: SSH on port 22 of 192.168.{n}.1', type: 'info' },
    { msg: 'OS fingerprint: Linux 5.{n} on 172.16.0.{n}', type: 'info' },
    { msg: 'Firewall detected on 10.0.{n}.254', type: 'warning' },
    { msg: 'Rate limit reached, throttling scan...', type: 'warning' },
    { msg: 'UDP scan initiated on subnet 192.168.{n}.0/24', type: 'info' },
    { msg: 'SSL certificate expired on 10.0.0.{n}:443', type: 'danger' },
    { msg: 'New host discovered: 192.168.1.{n}', type: 'success' },
  ]

  useEffect(() => {
    const addLog = () => {
      const template = logTemplates[Math.floor(Math.random() * logTemplates.length)]
      const n = Math.floor(Math.random() * 255)
      const log = {
        id: Date.now() + Math.random(),
        time: new Date().toLocaleTimeString('en-US', { hour12: false }),
        msg: template.msg.replace(/\{n\}/g, n),
        type: template.type
      }
      setLogs(prev => [log, ...prev].slice(0, 20))
    }

    addLog()
    const interval = setInterval(addLog, 2500)
    return () => clearInterval(interval)
  }, [])

  const typeColors = {
    success: 'text-[#00ff41]',
    info: 'text-[#00e5ff]',
    warning: 'text-[#ffd600]',
    danger: 'text-[#ff073a]'
  }

  const typeBadgeColors = {
    success: 'bg-[#00ff41]/10 text-[#00ff41]',
    info: 'bg-[#00e5ff]/10 text-[#00e5ff]',
    warning: 'bg-[#ffd600]/10 text-[#ffd600]',
    danger: 'bg-[#ff073a]/10 text-[#ff073a]'
  }

  return (
    <div className="rounded-2xl border border-[#1e293b]/60 bg-[#111827]/60 backdrop-blur-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1e293b]/60">
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
          <h3 className="text-sm font-semibold text-slate-300">Live Activity Feed</h3>
        </div>
        <span className="text-[10px] font-mono text-slate-600">REAL-TIME</span>
      </div>
      <div ref={feedRef} className="h-[320px] overflow-y-auto p-4 space-y-1.5">
        {logs.map((log) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, x: -20, height: 0 }}
            animate={{ opacity: 1, x: 0, height: 'auto' }}
            transition={{ duration: 0.3 }}
            className="flex items-start gap-2 py-1.5 px-2 rounded-lg hover:bg-white/[0.02] transition-colors"
          >
            <span className="text-[10px] font-mono text-slate-600 shrink-0 mt-0.5">{log.time}</span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${typeBadgeColors[log.type]}`}>
              {log.type.toUpperCase()}
            </span>
            <span className={`text-xs font-mono ${typeColors[log.type]} opacity-80`}>{log.msg}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function RadarWidget() {
  const [dots, setDots] = useState([])

  useEffect(() => {
    const generateDots = () => {
      const newDots = Array.from({ length: 8 }, () => ({
        x: 20 + Math.random() * 60,
        y: 20 + Math.random() * 60,
        size: 2 + Math.random() * 4,
        opacity: 0.3 + Math.random() * 0.7,
        id: Math.random()
      }))
      setDots(newDots)
    }
    generateDots()
    const interval = setInterval(generateDots, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="rounded-2xl border border-[#1e293b]/60 bg-[#111827]/60 backdrop-blur-sm p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-semibold text-slate-300">Network Radar</h3>
        <Radar className="w-4 h-4 text-[#00ff41]" />
      </div>
      <div className="relative w-full aspect-square max-w-[250px] mx-auto">
        {/* Radar circles */}
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#1e293b" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="15" fill="none" stroke="#1e293b" strokeWidth="0.5" />
          <line x1="50" y1="5" x2="50" y2="95" stroke="#1e293b" strokeWidth="0.3" />
          <line x1="5" y1="50" x2="95" y2="50" stroke="#1e293b" strokeWidth="0.3" />
          
          {/* Sweep line */}
          <g className="radar-sweep" style={{ transformOrigin: '50px 50px' }}>
            <line x1="50" y1="50" x2="50" y2="5" stroke="#00ff41" strokeWidth="0.5" opacity="0.8" />
            <path d="M50,50 L50,5 A45,45 0 0,1 82,15 Z" fill="url(#sweep)" />
          </g>
          
          <defs>
            <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00ff41" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#00ff41" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Dots */}
          {dots.map(dot => (
            <motion.circle
              key={dot.id}
              cx={dot.x}
              cy={dot.y}
              r={dot.size / 2}
              fill="#00ff41"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: dot.opacity, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
          ))}
          
          {/* Center dot */}
          <circle cx="50" cy="50" r="2" fill="#00ff41" />
        </svg>
      </div>
      <div className="flex justify-between mt-3 text-[10px] font-mono text-slate-500">
        <span>Hosts: {dots.length}</span>
        <span className="text-[#00ff41]">Scanning...</span>
      </div>
    </div>
  )
}

function QuickActions() {
  const actions = [
    { label: 'Quick Scan', icon: Zap, color: '#00ff41', path: '/scanner' },
    { label: 'Port Scan', icon: Search, color: '#00e5ff', path: '/port-analysis' },
    { label: 'Vuln Check', icon: Shield, color: '#ff073a', path: '/vuln-scanner' },
    { label: 'OS Detect', icon: Monitor, color: '#ffd600', path: '/os-detection' },
  ]

  return (
    <div className="rounded-2xl border border-[#1e293b]/60 bg-[#111827]/60 backdrop-blur-sm p-5">
      <h3 className="text-sm font-semibold text-slate-300 mb-5">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3.5">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <Link
              key={action.label}
              to={action.path}
              className="flex flex-col items-center gap-2.5 p-5 rounded-xl border border-[#1e293b]/60 
                hover:border-[#334155]/60 bg-[#0a0e17]/40 hover:bg-[#0a0e17]/70 transition-all duration-300 group"
            >
              <div className="p-2 rounded-lg transition-all duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${action.color}15` }}>
                <Icon className="w-5 h-5 transition-colors" style={{ color: action.color }} />
              </div>
              <span className="text-xs font-mono text-slate-400 group-hover:text-slate-200 transition-colors">
                {action.label}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function ThreatLevel() {
  const threats = [
    { level: 'Critical', count: 3, color: '#ff073a', width: '15%' },
    { level: 'High', count: 12, color: '#ff6d00', width: '35%' },
    { level: 'Medium', count: 28, color: '#ffd600', width: '55%' },
    { level: 'Low', count: 45, color: '#00ff41', width: '80%' },
    { level: 'Info', count: 89, color: '#00e5ff', width: '95%' },
  ]

  return (
    <div className="rounded-2xl border border-[#1e293b]/60 bg-[#111827]/60 backdrop-blur-sm p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-semibold text-slate-300">Threat Distribution</h3>
        <AlertTriangle className="w-4 h-4 text-[#ff6d00]" />
      </div>
      <div className="space-y-3.5">
        {threats.map((t) => (
          <div key={t.level} className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">{t.level}</span>
              <span className="text-xs font-mono" style={{ color: t.color }}>{t.count}</span>
            </div>
            <div className="h-1.5 bg-[#0a0e17] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: t.width }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
                className="h-full rounded-full"
                style={{ backgroundColor: t.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TopPorts() {
  const ports = [
    { port: 80, service: 'HTTP', count: 156, status: 'open' },
    { port: 443, service: 'HTTPS', count: 142, status: 'open' },
    { port: 22, service: 'SSH', count: 89, status: 'open' },
    { port: 3306, service: 'MySQL', count: 34, status: 'filtered' },
    { port: 8080, service: 'HTTP-Alt', count: 28, status: 'open' },
    { port: 21, service: 'FTP', count: 15, status: 'open' },
    { port: 25, service: 'SMTP', count: 12, status: 'filtered' },
  ]

  return (
    <div className="rounded-2xl border border-[#1e293b]/60 bg-[#111827]/60 backdrop-blur-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1e293b]/60">
        <h3 className="text-sm font-semibold text-slate-300">Top Open Ports</h3>
        <Lock className="w-4 h-4 text-[#00e5ff]" />
      </div>
      <div className="divide-y divide-[#1e293b]/40">
        {ports.map((p) => (
          <div key={p.port} className="flex items-center justify-between px-5 py-3 hover:bg-white/[0.02] transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-sm font-mono font-semibold text-[#00e5ff]">{p.port}</span>
              <span className="text-xs text-slate-400">{p.service}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-500">{p.count} hosts</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                p.status === 'open' 
                  ? 'bg-[#00ff41]/10 text-[#00ff41]' 
                  : 'bg-[#ffd600]/10 text-[#ffd600]'
              }`}>
                {p.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Dashboard() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">
            Command <span className="text-[#00ff41]">Center</span>
          </h1>
          <p className="text-sm text-slate-500 font-mono mt-2">Network reconnaissance dashboard — all systems operational</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00ff41]/10 border border-[#00ff41]/20">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse" />
            <span className="text-xs font-mono text-[#00ff41]">LIVE</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard icon={Server} label="Hosts Discovered" value={247} change="+12%" trend="up" color="#00ff41" />
        <StatCard icon={Target} label="Open Ports" value={1842} change="+5.2%" trend="up" color="#00e5ff" />
        <StatCard icon={Shield} label="Vulnerabilities" value={89} change="-3.1%" trend="down" color="#ff073a" />
        <StatCard icon={Clock} label="Scans Today" value={34} change="+8%" trend="up" color="#b829e3" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Feed - spans 2 cols */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <LiveFeed />
        </motion.div>

        {/* Radar */}
        <motion.div variants={itemVariants}>
          <RadarWidget />
        </motion.div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants}>
          <QuickActions />
        </motion.div>
        <motion.div variants={itemVariants}>
          <ThreatLevel />
        </motion.div>
        <motion.div variants={itemVariants}>
          <TopPorts />
        </motion.div>
      </div>
    </motion.div>
  )
}
