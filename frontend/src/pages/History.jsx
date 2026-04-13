import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  History as HistoryIcon, Clock, Target, Search, Filter,
  ChevronRight, Trash2, RotateCcw, Download, CheckCircle2,
  XCircle, AlertTriangle, Server
} from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
}

const scanHistory = [
  {
    id: 1,
    target: '192.168.1.0/24',
    type: 'SYN Stealth Scan (-sS)',
    status: 'completed',
    date: '2026-04-11 18:15:23',
    duration: '16.34s',
    hostsUp: 12,
    hostsDown: 244,
    openPorts: 47,
    vulns: 8,
    command: 'nmap -sS -T4 -A -v 192.168.1.0/24'
  },
  {
    id: 2,
    target: 'scanme.nmap.org',
    type: 'TCP Connect Scan (-sT)',
    status: 'completed',
    date: '2026-04-11 17:42:11',
    duration: '24.67s',
    hostsUp: 1,
    hostsDown: 0,
    openPorts: 4,
    vulns: 2,
    command: 'nmap -sT -sV -p 1-65535 scanme.nmap.org'
  },
  {
    id: 3,
    target: '10.0.0.0/16',
    type: 'Ping Sweep (-sn)',
    status: 'completed',
    date: '2026-04-11 16:30:05',
    duration: '142.89s',
    hostsUp: 89,
    hostsDown: 65447,
    openPorts: 0,
    vulns: 0,
    command: 'nmap -sn 10.0.0.0/16'
  },
  {
    id: 4,
    target: '172.16.0.1',
    type: 'Intensive Scan (-A)',
    status: 'failed',
    date: '2026-04-11 15:12:44',
    duration: '—',
    hostsUp: 0,
    hostsDown: 1,
    openPorts: 0,
    vulns: 0,
    command: 'nmap -A -T4 172.16.0.1',
    error: 'Host seems down. Use --unprivileged or -Pn to skip host discovery.'
  },
  {
    id: 5,
    target: 'example.com',
    type: 'UDP Scan (-sU)',
    status: 'completed',
    date: '2026-04-11 14:05:33',
    duration: '89.12s',
    hostsUp: 1,
    hostsDown: 0,
    openPorts: 3,
    vulns: 1,
    command: 'nmap -sU -T4 --top-ports 100 example.com'
  },
  {
    id: 6,
    target: '192.168.1.10',
    type: 'Vuln Scan (--script vuln)',
    status: 'completed',
    date: '2026-04-11 12:48:19',
    duration: '67.45s',
    hostsUp: 1,
    hostsDown: 0,
    openPorts: 5,
    vulns: 4,
    command: 'nmap -sV --script vuln 192.168.1.10'
  },
  {
    id: 7,
    target: '192.168.2.0/24',
    type: 'Xmas Scan (-sX)',
    status: 'cancelled',
    date: '2026-04-10 23:15:07',
    duration: '34.21s',
    hostsUp: 3,
    hostsDown: 253,
    openPorts: 12,
    vulns: 0,
    command: 'nmap -sX -T3 192.168.2.0/24'
  },
  {
    id: 8,
    target: '10.10.10.1-50',
    type: 'FIN Scan (-sF)',
    status: 'completed',
    date: '2026-04-10 21:00:55',
    duration: '28.33s',
    hostsUp: 8,
    hostsDown: 42,
    openPorts: 23,
    vulns: 3,
    command: 'nmap -sF -T4 -O 10.10.10.1-50'
  },
  {
    id: 9,
    target: '192.168.1.1',
    type: 'OS Detection (-O)',
    status: 'completed',
    date: '2026-04-10 19:33:12',
    duration: '12.56s',
    hostsUp: 1,
    hostsDown: 0,
    openPorts: 4,
    vulns: 0,
    command: 'nmap -O --osscan-guess 192.168.1.1'
  },
  {
    id: 10,
    target: '10.0.1.0/24',
    type: 'ACK Scan (-sA)',
    status: 'completed',
    date: '2026-04-10 17:22:41',
    duration: '45.78s',
    hostsUp: 15,
    hostsDown: 241,
    openPorts: 0,
    vulns: 0,
    command: 'nmap -sA -T4 10.0.1.0/24'
  },
]

const statusConfig = {
  completed: { color: '#00ff41', bg: 'bg-[#00ff41]/10', text: 'text-[#00ff41]', icon: CheckCircle2, label: 'Completed' },
  failed: { color: '#ff073a', bg: 'bg-[#ff073a]/10', text: 'text-[#ff073a]', icon: XCircle, label: 'Failed' },
  cancelled: { color: '#ffd600', bg: 'bg-[#ffd600]/10', text: 'text-[#ffd600]', icon: AlertTriangle, label: 'Cancelled' },
}

export default function History() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedScan, setSelectedScan] = useState(null)

  const filtered = scanHistory.filter(scan => {
    if (statusFilter !== 'all' && scan.status !== statusFilter) return false
    if (search) {
      const s = search.toLowerCase()
      return scan.target.toLowerCase().includes(s) || scan.type.toLowerCase().includes(s) || scan.command.toLowerCase().includes(s)
    }
    return true
  })

  const selected = selectedScan ? scanHistory.find(s => s.id === selectedScan) : null

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">
            Scan <span className="text-[#00e5ff]">History</span>
          </h1>
          <p className="text-sm text-slate-500 font-mono mt-1">{scanHistory.length} scans recorded</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1e293b] text-xs font-mono text-slate-400 hover:text-slate-200 hover:border-[#334155] transition-all">
            <Download className="w-3.5 h-3.5" />
            Export All
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#ff073a]/20 text-xs font-mono text-[#ff073a] hover:bg-[#ff073a]/10 transition-all">
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4 text-center">
          <p className="text-2xl font-display font-bold text-[#00e5ff]">{scanHistory.length}</p>
          <p className="text-[10px] font-mono text-slate-500 mt-1">TOTAL SCANS</p>
        </div>
        <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4 text-center">
          <p className="text-2xl font-display font-bold text-[#00ff41]">{scanHistory.filter(s => s.status === 'completed').length}</p>
          <p className="text-[10px] font-mono text-slate-500 mt-1">COMPLETED</p>
        </div>
        <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4 text-center">
          <p className="text-2xl font-display font-bold text-[#ff073a]">{scanHistory.filter(s => s.status === 'failed').length}</p>
          <p className="text-[10px] font-mono text-slate-500 mt-1">FAILED</p>
        </div>
        <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4 text-center">
          <p className="text-2xl font-display font-bold text-[#b829e3]">{scanHistory.reduce((a, s) => a + s.hostsUp, 0)}</p>
          <p className="text-[10px] font-mono text-slate-500 mt-1">HOSTS FOUND</p>
        </div>
      </motion.div>

      {/* Search & Filter */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search scans..."
            className="w-full px-4 py-2.5 rounded-lg bg-[#111827] border border-[#1e293b] text-sm font-mono text-slate-300 
              placeholder-slate-600 outline-none focus:border-[#00e5ff]/50 transition-all"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'completed', 'failed', 'cancelled'].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-lg text-xs font-mono transition-all
                ${statusFilter === s
                  ? 'bg-[#00e5ff]/10 text-[#00e5ff] border border-[#00e5ff]/30'
                  : 'text-slate-500 hover:text-slate-300 border border-transparent'
                }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Scan List */}
        <div className="lg:col-span-2 space-y-2">
          {filtered.map((scan) => {
            const config = statusConfig[scan.status]
            const StatusIcon = config.icon
            const isSelected = selectedScan === scan.id
            return (
              <motion.div
                key={scan.id}
                variants={itemVariants}
                onClick={() => setSelectedScan(isSelected ? null : scan.id)}
                className={`rounded-xl border bg-[#111827]/80 p-4 cursor-pointer transition-all
                  ${isSelected ? 'border-[#00e5ff]/30' : 'border-[#1e293b] hover:border-[#334155]'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${config.bg}`}>
                      <StatusIcon className="w-4 h-4" style={{ color: config.color }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono font-semibold text-white">{scan.target}</span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${config.bg} ${config.text}`}>
                          {config.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] font-mono text-slate-500">{scan.type}</span>
                        <span className="text-slate-700">•</span>
                        <span className="text-[10px] font-mono text-slate-600">{scan.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center gap-3 text-[10px] font-mono text-slate-500">
                      <span>{scan.hostsUp} hosts</span>
                      <span>{scan.openPorts} ports</span>
                      <span>{scan.duration}</span>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-slate-600 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Detail Panel */}
        <div>
          {selected ? (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4 space-y-4 sticky top-4"
            >
              <h3 className="text-sm font-semibold text-slate-300">Scan Details</h3>
              
              <div className="space-y-3">
                {[
                  { label: 'Target', value: selected.target },
                  { label: 'Type', value: selected.type },
                  { label: 'Status', value: selected.status.toUpperCase(), color: statusConfig[selected.status].color },
                  { label: 'Date', value: selected.date },
                  { label: 'Duration', value: selected.duration },
                  { label: 'Hosts Up', value: selected.hostsUp },
                  { label: 'Hosts Down', value: selected.hostsDown },
                  { label: 'Open Ports', value: selected.openPorts },
                  { label: 'Vulnerabilities', value: selected.vulns },
                ].map(item => (
                  <div key={item.label} className="flex justify-between">
                    <span className="text-[10px] font-mono text-slate-600 uppercase">{item.label}</span>
                    <span className="text-[10px] font-mono text-right" style={{ color: item.color || '#94a3b8' }}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#1e293b]">
                <p className="text-[10px] font-mono text-slate-600 uppercase mb-2">Command</p>
                <div className="p-2 rounded bg-[#0a0e17] overflow-x-auto">
                  <code className="text-[10px] font-mono text-[#00ff41] whitespace-nowrap">{selected.command}</code>
                </div>
              </div>

              {selected.error && (
                <div className="pt-3 border-t border-[#1e293b]">
                  <p className="text-[10px] font-mono text-slate-600 uppercase mb-2">Error</p>
                  <p className="text-[10px] font-mono text-[#ff073a]">{selected.error}</p>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <button className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-[#00e5ff]/10 text-[#00e5ff] text-[10px] font-mono hover:bg-[#00e5ff]/20 transition-all">
                  <RotateCcw className="w-3 h-3" />
                  Rescan
                </button>
                <button className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-[#00ff41]/10 text-[#00ff41] text-[10px] font-mono hover:bg-[#00ff41]/20 transition-all">
                  <Download className="w-3 h-3" />
                  Export
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-8 text-center">
              <HistoryIcon className="w-8 h-8 text-slate-600 mx-auto mb-3" />
              <p className="text-xs text-slate-500 font-mono">Select a scan to view details</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
