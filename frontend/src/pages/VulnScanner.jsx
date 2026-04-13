import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield, AlertTriangle, AlertCircle, Info, CheckCircle2,
  ExternalLink, ChevronDown, ChevronUp, Search, Loader2,
  Bug, Lock, Wifi, Server, Globe, Zap
} from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const vulnerabilities = [
  {
    id: 'CVE-2024-6387',
    severity: 'critical',
    title: 'RegreSSHion - OpenSSH Remote Code Execution',
    service: 'ssh',
    port: 22,
    host: '192.168.1.10',
    cvss: 9.8,
    description: 'A signal handler race condition in OpenSSH\'s server (sshd) allows unauthenticated remote code execution as root on glibc-based Linux systems.',
    solution: 'Upgrade OpenSSH to version 9.8 or later. Apply vendor patches immediately.',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-6387']
  },
  {
    id: 'CVE-2024-3094',
    severity: 'critical',
    title: 'XZ Utils Backdoor - Supply Chain Compromise',
    service: 'ssh',
    port: 22,
    host: '192.168.1.10',
    cvss: 10.0,
    description: 'Malicious code was discovered in XZ Utils versions 5.6.0 and 5.6.1. The backdoor manipulates sshd authentication via liblzma.',
    solution: 'Downgrade xz-utils to version 5.4.x. Verify system integrity.',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-3094']
  },
  {
    id: 'CVE-2023-44487',
    severity: 'high',
    title: 'HTTP/2 Rapid Reset Attack (DDoS)',
    service: 'http',
    port: 80,
    host: '192.168.1.1',
    cvss: 7.5,
    description: 'The HTTP/2 protocol allows a denial of service because request cancellation can reset many streams quickly.',
    solution: 'Update web server to patched version. Configure rate limiting for HTTP/2 streams.',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-44487']
  },
  {
    id: 'CVE-2023-46747',
    severity: 'critical',
    title: 'Apache HTTP Server Request Smuggling',
    service: 'http',
    port: 80,
    host: '192.168.1.10',
    cvss: 9.1,
    description: 'Vulnerability in Apache HTTP Server allows an attacker to bypass access controls and smuggle requests.',
    solution: 'Upgrade Apache HTTP Server to latest stable version.',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-46747']
  },
  {
    id: 'CVE-2023-32784',
    severity: 'high',
    title: 'MySQL Authentication Bypass',
    service: 'mysql',
    port: 3306,
    host: '192.168.1.10',
    cvss: 8.1,
    description: 'A vulnerability in MySQL allows remote attackers to bypass authentication mechanisms under specific configurations.',
    solution: 'Update MySQL to version 8.0.34 or later. Review authentication configuration.',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-32784']
  },
  {
    id: 'CVE-2022-0847',
    severity: 'high',
    title: 'Dirty Pipe - Linux Kernel Privilege Escalation',
    service: 'system',
    port: null,
    host: '192.168.1.25',
    cvss: 7.8,
    description: 'A flaw in the Linux kernel allows overwriting data in read-only memory-mapped files, leading to privilege escalation.',
    solution: 'Update Linux kernel to version 5.16.11 or later.',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2022-0847']
  },
  {
    id: 'CVE-2023-38408',
    severity: 'medium',
    title: 'SMB Null Session Enumeration',
    service: 'microsoft-ds',
    port: 445,
    host: '192.168.1.25',
    cvss: 5.3,
    description: 'SMB service allows null session connections, enabling enumeration of shares, users, and groups without authentication.',
    solution: 'Disable null sessions. Configure RestrictAnonymous registry key.',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-38408']
  },
  {
    id: 'CVE-2023-36884',
    severity: 'medium',
    title: 'SSL/TLS Certificate Chain Validation Weakness',
    service: 'https',
    port: 443,
    host: '192.168.1.50',
    cvss: 4.7,
    description: 'The SSL/TLS certificate chain contains a self-signed certificate or has improper chain validation.',
    solution: 'Install a valid certificate from a trusted CA. Review certificate chain.',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-36884']
  },
  {
    id: 'INFO-001',
    severity: 'info',
    title: 'Redis Instance Without Authentication',
    service: 'redis',
    port: 6379,
    host: '192.168.1.10',
    cvss: 3.1,
    description: 'Redis instance is running without password authentication, allowing unrestricted access.',
    solution: 'Configure requirepass in redis.conf. Bind to localhost if not needed externally.',
    references: []
  },
  {
    id: 'INFO-002',
    severity: 'low',
    title: 'FTP Anonymous Login Enabled',
    service: 'ftp',
    port: 21,
    host: '192.168.1.1',
    cvss: 2.5,
    description: 'FTP service allows anonymous login, which may expose sensitive files.',
    solution: 'Disable anonymous FTP login unless specifically required.',
    references: []
  },
]

const severityConfig = {
  critical: { color: '#ff073a', bg: 'bg-[#ff073a]/10', text: 'text-[#ff073a]', border: 'border-[#ff073a]/20', icon: AlertCircle, label: 'CRITICAL' },
  high: { color: '#ff6d00', bg: 'bg-[#ff6d00]/10', text: 'text-[#ff6d00]', border: 'border-[#ff6d00]/20', icon: AlertTriangle, label: 'HIGH' },
  medium: { color: '#ffd600', bg: 'bg-[#ffd600]/10', text: 'text-[#ffd600]', border: 'border-[#ffd600]/20', icon: Info, label: 'MEDIUM' },
  low: { color: '#00ff41', bg: 'bg-[#00ff41]/10', text: 'text-[#00ff41]', border: 'border-[#00ff41]/20', icon: CheckCircle2, label: 'LOW' },
  info: { color: '#00e5ff', bg: 'bg-[#00e5ff]/10', text: 'text-[#00e5ff]', border: 'border-[#00e5ff]/20', icon: Info, label: 'INFO' },
}

function VulnCard({ vuln }) {
  const [expanded, setExpanded] = useState(false)
  const config = severityConfig[vuln.severity]
  const Icon = config.icon

  return (
    <motion.div
      variants={itemVariants}
      className={`rounded-xl border ${config.border} bg-[#111827]/80 backdrop-blur-sm overflow-hidden 
        hover:border-opacity-50 transition-all`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-4 hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg ${config.bg} shrink-0 mt-0.5`}>
            <Icon className="w-4 h-4" style={{ color: config.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${config.bg} ${config.text}`}>
                {config.label}
              </span>
              <code className="text-[10px] font-mono text-slate-500">{vuln.id}</code>
              {vuln.cvss && (
                <span className="text-[10px] font-mono text-slate-500">CVSS: {vuln.cvss}</span>
              )}
            </div>
            <h4 className="text-sm font-semibold text-slate-200 mt-1">{vuln.title}</h4>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="text-[10px] font-mono text-slate-500">{vuln.host}</span>
              {vuln.port && (
                <>
                  <span className="text-slate-700">•</span>
                  <span className="text-[10px] font-mono text-[#00e5ff]">Port {vuln.port}</span>
                </>
              )}
              <span className="text-slate-700">•</span>
              <span className="text-[10px] font-mono text-slate-500">{vuln.service}</span>
            </div>
          </div>
          <div className="shrink-0">
            {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </div>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-[#1e293b] overflow-hidden"
          >
            <div className="p-4 space-y-4">
              <div>
                <p className="text-[10px] font-mono text-slate-600 uppercase mb-1">Description</p>
                <p className="text-xs text-slate-400 leading-relaxed">{vuln.description}</p>
              </div>
              <div>
                <p className="text-[10px] font-mono text-slate-600 uppercase mb-1">Solution</p>
                <p className="text-xs text-[#00ff41] leading-relaxed">{vuln.solution}</p>
              </div>
              <div className="flex items-center gap-2 pt-2">
                {/* CVSS Bar */}
                {vuln.cvss && (
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono text-slate-600">CVSS Score</span>
                      <span className="text-xs font-mono font-bold" style={{ color: config.color }}>{vuln.cvss}/10</span>
                    </div>
                    <div className="h-1.5 bg-[#0a0e17] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${vuln.cvss * 10}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: config.color }}
                      />
                    </div>
                  </div>
                )}
              </div>
              {vuln.references.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {vuln.references.map((ref, i) => (
                    <a key={i} href={ref} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-[#00e5ff] hover:underline">
                      <ExternalLink className="w-3 h-3" />
                      NVD
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function VulnScanner() {
  const [scanning, setScanning] = useState(false)
  const [progress, setProgress] = useState(100)
  const [filter, setFilter] = useState('all')

  const counts = {
    critical: vulnerabilities.filter(v => v.severity === 'critical').length,
    high: vulnerabilities.filter(v => v.severity === 'high').length,
    medium: vulnerabilities.filter(v => v.severity === 'medium').length,
    low: vulnerabilities.filter(v => v.severity === 'low').length,
    info: vulnerabilities.filter(v => v.severity === 'info').length,
  }

  const filtered = filter === 'all' ? vulnerabilities : vulnerabilities.filter(v => v.severity === filter)

  const startScan = () => {
    setScanning(true)
    setProgress(0)
    let p = 0
    const interval = setInterval(() => {
      p += Math.random() * 8
      if (p >= 100) { p = 100; setScanning(false); clearInterval(interval) }
      setProgress(p)
    }, 300)
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">
            Vulnerability <span className="text-[#ff073a]">Scanner</span>
          </h1>
          <p className="text-sm text-slate-500 font-mono mt-1">CVE detection and security assessment</p>
        </div>
        <button
          onClick={startScan}
          disabled={scanning}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#ff073a]/20 text-[#ff073a] border border-[#ff073a]/30 
            hover:bg-[#ff073a]/30 font-mono text-sm transition-all disabled:opacity-50"
        >
          {scanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Bug className="w-4 h-4" />}
          {scanning ? 'Scanning...' : 'Run Vuln Scan'}
        </button>
      </motion.div>

      {/* Progress */}
      {scanning && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-slate-400">Scanning for vulnerabilities...</span>
            <span className="text-xs font-mono text-[#ff073a]">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-[#0a0e17] rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${progress}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#ff073a] to-[#ff6d00] shimmer"
            />
          </div>
        </motion.div>
      )}

      {/* Severity Overview */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {Object.entries(counts).map(([severity, count]) => {
          const config = severityConfig[severity]
          return (
            <button
              key={severity}
              onClick={() => setFilter(filter === severity ? 'all' : severity)}
              className={`rounded-xl border p-3 text-center transition-all
                ${filter === severity ? `${config.border} ${config.bg}` : 'border-[#1e293b] bg-[#111827]/80 hover:border-[#334155]'}`}
            >
              <p className="text-xl font-display font-bold" style={{ color: config.color }}>{count}</p>
              <p className="text-[10px] font-mono text-slate-500 uppercase mt-1">{severity}</p>
            </button>
          )
        })}
      </motion.div>

      {/* Security Score */}
      <motion.div variants={itemVariants} className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-300">Security Score</h3>
          <span className="text-2xl font-display font-bold text-[#ff6d00]">42/100</span>
        </div>
        <div className="h-3 bg-[#0a0e17] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '42%' }}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="h-full rounded-full bg-gradient-to-r from-[#ff073a] via-[#ff6d00] to-[#ffd600]"
          />
        </div>
        <div className="flex justify-between mt-2 text-[10px] font-mono text-slate-600">
          <span>Critical</span>
          <span>Poor</span>
          <span>Fair</span>
          <span>Good</span>
          <span>Excellent</span>
        </div>
      </motion.div>

      {/* Vulnerability List */}
      <div className="space-y-3">
        {filtered.map((vuln) => (
          <VulnCard key={vuln.id} vuln={vuln} />
        ))}
      </div>
    </motion.div>
  )
}
