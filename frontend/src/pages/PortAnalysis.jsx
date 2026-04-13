import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Search, Filter, Lock, Unlock, MinusCircle, XCircle,
  ArrowUpDown, ChevronDown, Info, ExternalLink
} from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.03 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
}

const allPorts = [
  { port: 20, protocol: 'tcp', service: 'ftp-data', state: 'closed', description: 'FTP Data Transfer', risk: 'medium' },
  { port: 21, protocol: 'tcp', service: 'ftp', state: 'open', description: 'File Transfer Protocol', risk: 'high', version: 'vsftpd 3.0.5' },
  { port: 22, protocol: 'tcp', service: 'ssh', state: 'open', description: 'Secure Shell', risk: 'low', version: 'OpenSSH 8.9p1' },
  { port: 23, protocol: 'tcp', service: 'telnet', state: 'filtered', description: 'Unencrypted Remote Login', risk: 'critical' },
  { port: 25, protocol: 'tcp', service: 'smtp', state: 'filtered', description: 'Simple Mail Transfer', risk: 'medium', version: 'Postfix smtpd' },
  { port: 53, protocol: 'udp', service: 'dns', state: 'open', description: 'Domain Name System', risk: 'low', version: 'dnsmasq 2.86' },
  { port: 80, protocol: 'tcp', service: 'http', state: 'open', description: 'Hypertext Transfer Protocol', risk: 'medium', version: 'Apache httpd 2.4.52' },
  { port: 110, protocol: 'tcp', service: 'pop3', state: 'closed', description: 'Post Office Protocol v3', risk: 'medium' },
  { port: 111, protocol: 'tcp', service: 'rpcbind', state: 'open', description: 'RPC Port Mapper', risk: 'high', version: 'rpcbind 2-4' },
  { port: 135, protocol: 'tcp', service: 'msrpc', state: 'open', description: 'Microsoft RPC', risk: 'high', version: 'Windows RPC' },
  { port: 139, protocol: 'tcp', service: 'netbios-ssn', state: 'open', description: 'NetBIOS Session', risk: 'high', version: 'Samba smbd 4.15' },
  { port: 143, protocol: 'tcp', service: 'imap', state: 'closed', description: 'Internet Message Access', risk: 'medium' },
  { port: 443, protocol: 'tcp', service: 'https', state: 'open', description: 'HTTP Secure', risk: 'low', version: 'nginx 1.18.0' },
  { port: 445, protocol: 'tcp', service: 'microsoft-ds', state: 'open', description: 'Microsoft Directory Services', risk: 'high', version: 'SMB 3.1.1' },
  { port: 993, protocol: 'tcp', service: 'imaps', state: 'closed', description: 'IMAP over SSL', risk: 'low' },
  { port: 995, protocol: 'tcp', service: 'pop3s', state: 'closed', description: 'POP3 over SSL', risk: 'low' },
  { port: 1433, protocol: 'tcp', service: 'ms-sql-s', state: 'filtered', description: 'Microsoft SQL Server', risk: 'critical' },
  { port: 1723, protocol: 'tcp', service: 'pptp', state: 'closed', description: 'Point-to-Point Tunneling', risk: 'high' },
  { port: 3306, protocol: 'tcp', service: 'mysql', state: 'filtered', description: 'MySQL Database', risk: 'critical', version: 'MySQL 8.0.33' },
  { port: 3389, protocol: 'tcp', service: 'ms-wbt-server', state: 'open', description: 'Remote Desktop Protocol', risk: 'critical', version: 'Microsoft Terminal Services' },
  { port: 5432, protocol: 'tcp', service: 'postgresql', state: 'closed', description: 'PostgreSQL Database', risk: 'high' },
  { port: 5900, protocol: 'tcp', service: 'vnc', state: 'filtered', description: 'Virtual Network Computing', risk: 'critical' },
  { port: 6379, protocol: 'tcp', service: 'redis', state: 'open', description: 'Redis Key-Value Store', risk: 'high', version: 'Redis 7.0.5' },
  { port: 8080, protocol: 'tcp', service: 'http-proxy', state: 'open', description: 'HTTP Alternate / Proxy', risk: 'medium', version: 'Squid 5.2' },
  { port: 8443, protocol: 'tcp', service: 'https-alt', state: 'filtered', description: 'HTTPS Alternate', risk: 'low' },
  { port: 9090, protocol: 'tcp', service: 'zeus-admin', state: 'closed', description: 'Web Server Admin', risk: 'medium' },
  { port: 9100, protocol: 'tcp', service: 'jetdirect', state: 'open', description: 'HP JetDirect Printing', risk: 'medium' },
  { port: 27017, protocol: 'tcp', service: 'mongodb', state: 'filtered', description: 'MongoDB Database', risk: 'critical' },
]

const stateConfig = {
  open: { bg: 'bg-[#00ff41]/10', text: 'text-[#00ff41]', border: 'border-[#00ff41]/20', icon: Unlock },
  closed: { bg: 'bg-[#ff073a]/10', text: 'text-[#ff073a]', border: 'border-[#ff073a]/20', icon: XCircle },
  filtered: { bg: 'bg-[#ffd600]/10', text: 'text-[#ffd600]', border: 'border-[#ffd600]/20', icon: MinusCircle },
}

const riskConfig = {
  critical: { bg: 'bg-[#ff073a]/10', text: 'text-[#ff073a]', label: 'CRITICAL' },
  high: { bg: 'bg-[#ff6d00]/10', text: 'text-[#ff6d00]', label: 'HIGH' },
  medium: { bg: 'bg-[#ffd600]/10', text: 'text-[#ffd600]', label: 'MEDIUM' },
  low: { bg: 'bg-[#00ff41]/10', text: 'text-[#00ff41]', label: 'LOW' },
}

export default function PortAnalysis() {
  const [search, setSearch] = useState('')
  const [stateFilter, setStateFilter] = useState('all')
  const [riskFilter, setRiskFilter] = useState('all')
  const [sortField, setSortField] = useState('port')
  const [sortDir, setSortDir] = useState('asc')
  const [selectedPort, setSelectedPort] = useState(null)

  const filteredPorts = allPorts
    .filter(p => {
      if (stateFilter !== 'all' && p.state !== stateFilter) return false
      if (riskFilter !== 'all' && p.risk !== riskFilter) return false
      if (search) {
        const s = search.toLowerCase()
        return p.port.toString().includes(s) || p.service.toLowerCase().includes(s) || p.description.toLowerCase().includes(s)
      }
      return true
    })
    .sort((a, b) => {
      let cmp = 0
      if (sortField === 'port') cmp = a.port - b.port
      else if (sortField === 'service') cmp = a.service.localeCompare(b.service)
      else if (sortField === 'state') cmp = a.state.localeCompare(b.state)
      return sortDir === 'asc' ? cmp : -cmp
    })

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const stats = {
    open: allPorts.filter(p => p.state === 'open').length,
    closed: allPorts.filter(p => p.state === 'closed').length,
    filtered: allPorts.filter(p => p.state === 'filtered').length,
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-display font-bold text-white">
          Port <span className="text-[#ff6d00]">Analysis</span>
        </h1>
        <p className="text-sm text-slate-500 font-mono mt-1">Detailed analysis of {allPorts.length} scanned ports</p>
      </motion.div>

      {/* Summary */}
      <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4">
        {Object.entries(stats).map(([state, count]) => {
          const config = stateConfig[state]
          const Icon = config.icon
          return (
            <button
              key={state}
              onClick={() => setStateFilter(stateFilter === state ? 'all' : state)}
              className={`rounded-xl border p-4 transition-all duration-200 text-center
                ${stateFilter === state ? `${config.border} ${config.bg}` : 'border-[#1e293b] bg-[#111827]/80 hover:border-[#334155]'}`}
            >
              <Icon className={`w-5 h-5 mx-auto mb-2 ${config.text}`} />
              <p className={`text-2xl font-display font-bold ${config.text}`}>{count}</p>
              <p className="text-[10px] font-mono text-slate-500 uppercase mt-1">{state}</p>
            </button>
          )
        })}
      </motion.div>

      {/* Search & Filters */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by port, service, or description..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#111827] border border-[#1e293b] text-sm font-mono text-slate-300 
              placeholder-slate-600 outline-none focus:border-[#ff6d00]/50 transition-all"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="px-3 py-2 rounded-lg bg-[#111827] border border-[#1e293b] text-xs font-mono text-slate-400 outline-none cursor-pointer"
          >
            <option value="all">All Risks</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </motion.div>

      {/* Port Table */}
      <motion.div variants={itemVariants} className="rounded-xl border border-[#1e293b] bg-[#111827]/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1e293b]">
                {[
                  { key: 'port', label: 'Port' },
                  { key: 'state', label: 'State' },
                  { key: 'service', label: 'Service' },
                  { key: null, label: 'Description' },
                  { key: null, label: 'Version' },
                  { key: null, label: 'Risk' },
                ].map(col => (
                  <th
                    key={col.label}
                    onClick={() => col.key && toggleSort(col.key)}
                    className={`text-[10px] font-mono text-slate-600 uppercase text-left px-4 py-3 
                      ${col.key ? 'cursor-pointer hover:text-slate-400 transition-colors' : ''} 
                      ${col.label === 'Description' || col.label === 'Version' ? 'hidden lg:table-cell' : ''}`}
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      {col.key && sortField === col.key && (
                        <ArrowUpDown className="w-3 h-3" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredPorts.map((p, i) => {
                const stColor = stateConfig[p.state]
                const rColor = riskConfig[p.risk]
                const StateIcon = stColor.icon
                return (
                  <motion.tr
                    key={`${p.port}-${p.protocol}`}
                    variants={itemVariants}
                    onClick={() => setSelectedPort(selectedPort === p.port ? null : p.port)}
                    className={`border-b border-[#1e293b]/30 cursor-pointer transition-colors
                      ${selectedPort === p.port ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'}`}
                  >
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono font-bold text-[#00e5ff]">{p.port}</span>
                      <span className="text-[10px] font-mono text-slate-600">/{p.protocol}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full ${stColor.bg} ${stColor.text}`}>
                        <StateIcon className="w-2.5 h-2.5" />
                        {p.state}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs font-mono text-slate-300">{p.service}</td>
                    <td className="px-4 py-3 text-xs text-slate-500 hidden lg:table-cell">{p.description}</td>
                    <td className="px-4 py-3 text-xs font-mono text-slate-500 hidden lg:table-cell">{p.version || '—'}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${rColor.bg} ${rColor.text}`}>
                        {rColor.label}
                      </span>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-[#1e293b] flex items-center justify-between">
          <span className="text-[10px] font-mono text-slate-600">
            Showing {filteredPorts.length} of {allPorts.length} ports
          </span>
        </div>
      </motion.div>

      {/* Port Distribution Visual */}
      <motion.div variants={itemVariants} className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-5">
        <h3 className="text-sm font-semibold text-slate-300 mb-4">Port State Distribution</h3>
        <div className="flex h-6 rounded-full overflow-hidden bg-[#0a0e17]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(stats.open / allPorts.length) * 100}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="bg-[#00ff41] flex items-center justify-center"
          >
            <span className="text-[8px] font-mono text-[#0a0e17] font-bold">{stats.open}</span>
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(stats.filtered / allPorts.length) * 100}%` }}
            transition={{ duration: 1, delay: 0.7 }}
            className="bg-[#ffd600] flex items-center justify-center"
          >
            <span className="text-[8px] font-mono text-[#0a0e17] font-bold">{stats.filtered}</span>
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(stats.closed / allPorts.length) * 100}%` }}
            transition={{ duration: 1, delay: 0.9 }}
            className="bg-[#ff073a] flex items-center justify-center"
          >
            <span className="text-[8px] font-mono text-[#0a0e17] font-bold">{stats.closed}</span>
          </motion.div>
        </div>
        <div className="flex justify-between mt-2">
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#00ff41]" /><span className="text-[10px] font-mono text-slate-500">Open</span></div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#ffd600]" /><span className="text-[10px] font-mono text-slate-500">Filtered</span></div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#ff073a]" /><span className="text-[10px] font-mono text-slate-500">Closed</span></div>
        </div>
      </motion.div>
    </motion.div>
  )
}
