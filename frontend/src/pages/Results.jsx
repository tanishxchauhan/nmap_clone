import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart3, Filter, Download, ChevronDown, ChevronUp,
  Server, Globe, Lock, Unlock, Shield, AlertTriangle,
  CheckCircle2, XCircle, MinusCircle, Copy, ExternalLink
} from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const mockHosts = [
  {
    ip: '192.168.1.1',
    hostname: 'gateway.local',
    status: 'up',
    os: 'Linux 5.15',
    latency: '0.42ms',
    mac: 'AA:BB:CC:DD:EE:01',
    vendor: 'Cisco Systems',
    ports: [
      { port: 22, protocol: 'tcp', state: 'open', service: 'ssh', version: 'OpenSSH 8.9p1 Ubuntu 3' },
      { port: 53, protocol: 'tcp', state: 'open', service: 'domain', version: 'dnsmasq 2.86' },
      { port: 80, protocol: 'tcp', state: 'open', service: 'http', version: 'nginx 1.18.0' },
      { port: 443, protocol: 'tcp', state: 'open', service: 'https', version: 'nginx 1.18.0' },
      { port: 8443, protocol: 'tcp', state: 'filtered', service: 'https-alt', version: '' },
    ]
  },
  {
    ip: '192.168.1.10',
    hostname: 'webserver.local',
    status: 'up',
    os: 'Ubuntu 22.04',
    latency: '1.23ms',
    mac: 'AA:BB:CC:DD:EE:10',
    vendor: 'Dell Inc.',
    ports: [
      { port: 22, protocol: 'tcp', state: 'open', service: 'ssh', version: 'OpenSSH 8.9p1' },
      { port: 80, protocol: 'tcp', state: 'open', service: 'http', version: 'Apache httpd 2.4.52' },
      { port: 443, protocol: 'tcp', state: 'open', service: 'https', version: 'Apache httpd 2.4.52' },
      { port: 3306, protocol: 'tcp', state: 'filtered', service: 'mysql', version: 'MySQL 8.0.33' },
      { port: 8080, protocol: 'tcp', state: 'open', service: 'http-proxy', version: 'Squid 5.2' },
      { port: 9090, protocol: 'tcp', state: 'closed', service: 'zeus-admin', version: '' },
    ]
  },
  {
    ip: '192.168.1.25',
    hostname: 'fileserver.local',
    status: 'up',
    os: 'Windows Server 2022',
    latency: '2.10ms',
    mac: 'AA:BB:CC:DD:EE:25',
    vendor: 'HP Enterprise',
    ports: [
      { port: 135, protocol: 'tcp', state: 'open', service: 'msrpc', version: 'Microsoft Windows RPC' },
      { port: 139, protocol: 'tcp', state: 'open', service: 'netbios-ssn', version: 'Microsoft Windows netbios-ssn' },
      { port: 445, protocol: 'tcp', state: 'open', service: 'microsoft-ds', version: 'Windows Server 2022 SMB' },
      { port: 3389, protocol: 'tcp', state: 'open', service: 'ms-wbt-server', version: 'Microsoft Terminal Services' },
      { port: 5985, protocol: 'tcp', state: 'filtered', service: 'wsman', version: '' },
    ]
  },
  {
    ip: '192.168.1.50',
    hostname: 'printer.local',
    status: 'up',
    os: 'HP LaserJet Firmware',
    latency: '5.67ms',
    mac: 'AA:BB:CC:DD:EE:50',
    vendor: 'HP Inc.',
    ports: [
      { port: 80, protocol: 'tcp', state: 'open', service: 'http', version: 'HP LaserJet Web Admin' },
      { port: 443, protocol: 'tcp', state: 'open', service: 'https', version: '' },
      { port: 515, protocol: 'tcp', state: 'open', service: 'printer', version: '' },
      { port: 631, protocol: 'tcp', state: 'open', service: 'ipp', version: 'CUPS 2.4' },
      { port: 9100, protocol: 'tcp', state: 'open', service: 'jetdirect', version: '' },
    ]
  },
]

const stateColors = {
  open: { bg: 'bg-[#00ff41]/10', text: 'text-[#00ff41]', icon: Unlock },
  closed: { bg: 'bg-[#ff073a]/10', text: 'text-[#ff073a]', icon: XCircle },
  filtered: { bg: 'bg-[#ffd600]/10', text: 'text-[#ffd600]', icon: MinusCircle },
}

function HostCard({ host }) {
  const [expanded, setExpanded] = useState(false)
  const openPorts = host.ports.filter(p => p.state === 'open').length
  const filteredPorts = host.ports.filter(p => p.state === 'filtered').length

  return (
    <motion.div
      variants={itemVariants}
      className="rounded-xl border border-[#1e293b] bg-[#111827]/80 backdrop-blur-sm overflow-hidden hover:border-[#334155] transition-all"
    >
      {/* Host Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#00e5ff]/10 flex items-center justify-center">
            <Server className="w-5 h-5 text-[#00e5ff]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono font-semibold text-white">{host.ip}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#00ff41]/10 text-[#00ff41]">
                {host.status}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-slate-500">{host.hostname}</span>
              <span className="text-[10px] text-slate-600">•</span>
              <span className="text-xs text-slate-500">{host.os}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 text-xs font-mono">
            <span className="text-[#00ff41]">{openPorts} open</span>
            <span className="text-[#ffd600]">{filteredPorts} filtered</span>
          </div>
          <span className="text-xs font-mono text-slate-600">{host.latency}</span>
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </div>
      </button>

      {/* Expanded Details */}
      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="border-t border-[#1e293b]"
        >
          {/* Host Info */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 border-b border-[#1e293b]/50">
            <div>
              <p className="text-[10px] font-mono text-slate-600 uppercase">MAC Address</p>
              <p className="text-xs font-mono text-slate-400 mt-1">{host.mac}</p>
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-600 uppercase">Vendor</p>
              <p className="text-xs font-mono text-slate-400 mt-1">{host.vendor}</p>
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-600 uppercase">OS</p>
              <p className="text-xs font-mono text-slate-400 mt-1">{host.os}</p>
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-600 uppercase">Latency</p>
              <p className="text-xs font-mono text-slate-400 mt-1">{host.latency}</p>
            </div>
          </div>

          {/* Ports Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1e293b]/50">
                  <th className="text-[10px] font-mono text-slate-600 uppercase text-left px-4 py-2">Port</th>
                  <th className="text-[10px] font-mono text-slate-600 uppercase text-left px-4 py-2">State</th>
                  <th className="text-[10px] font-mono text-slate-600 uppercase text-left px-4 py-2">Service</th>
                  <th className="text-[10px] font-mono text-slate-600 uppercase text-left px-4 py-2 hidden sm:table-cell">Version</th>
                </tr>
              </thead>
              <tbody>
                {host.ports.map((port) => {
                  const stateStyle = stateColors[port.state] || stateColors.closed
                  const StateIcon = stateStyle.icon
                  return (
                    <tr key={`${port.port}-${port.protocol}`} className="border-b border-[#1e293b]/30 hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-2.5">
                        <span className="text-sm font-mono font-semibold text-[#00e5ff]">{port.port}</span>
                        <span className="text-[10px] font-mono text-slate-600">/{port.protocol}</span>
                      </td>
                      <td className="px-4 py-2.5">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full ${stateStyle.bg} ${stateStyle.text}`}>
                          <StateIcon className="w-2.5 h-2.5" />
                          {port.state}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-xs font-mono text-slate-400">{port.service}</td>
                      <td className="px-4 py-2.5 text-xs font-mono text-slate-500 hidden sm:table-cell">{port.version || '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default function Results() {
  const [filter, setFilter] = useState('all')

  const totalHosts = mockHosts.length
  const totalPorts = mockHosts.reduce((acc, h) => acc + h.ports.length, 0)
  const openPorts = mockHosts.reduce((acc, h) => acc + h.ports.filter(p => p.state === 'open').length, 0)

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">
            Scan <span className="text-[#b829e3]">Results</span>
          </h1>
          <p className="text-sm text-slate-500 font-mono mt-1">Displaying results for 192.168.1.0/24 — Completed 16.34s ago</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1e293b] text-xs font-mono text-slate-400 hover:text-slate-200 hover:border-[#334155] transition-all">
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1e293b] text-xs font-mono text-slate-400 hover:text-slate-200 hover:border-[#334155] transition-all">
            <Copy className="w-3.5 h-3.5" />
            Copy
          </button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4 text-center">
          <p className="text-2xl font-display font-bold text-[#00ff41]">{totalHosts}</p>
          <p className="text-[10px] font-mono text-slate-500 mt-1">HOSTS UP</p>
        </div>
        <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4 text-center">
          <p className="text-2xl font-display font-bold text-[#00e5ff]">{openPorts}</p>
          <p className="text-[10px] font-mono text-slate-500 mt-1">OPEN PORTS</p>
        </div>
        <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4 text-center">
          <p className="text-2xl font-display font-bold text-[#ffd600]">{totalPorts - openPorts}</p>
          <p className="text-[10px] font-mono text-slate-500 mt-1">FILTERED/CLOSED</p>
        </div>
        <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4 text-center">
          <p className="text-2xl font-display font-bold text-[#b829e3]">{totalPorts}</p>
          <p className="text-[10px] font-mono text-slate-500 mt-1">TOTAL PORTS</p>
        </div>
      </motion.div>

      {/* Filter */}
      <motion.div variants={itemVariants} className="flex items-center gap-2">
        {['all', 'open', 'filtered', 'closed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all
              ${filter === f
                ? 'bg-[#00e5ff]/10 text-[#00e5ff] border border-[#00e5ff]/30'
                : 'text-slate-500 hover:text-slate-300 border border-transparent'
              }`}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </motion.div>

      {/* Host Cards */}
      <div className="space-y-3">
        {mockHosts.map((host) => (
          <HostCard key={host.ip} host={host} />
        ))}
      </div>
    </motion.div>
  )
}
