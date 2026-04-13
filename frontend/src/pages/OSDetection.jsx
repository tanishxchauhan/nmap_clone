import { useState } from 'react'
import { motion } from 'framer-motion'
import { Monitor, Cpu, HardDrive, Wifi, Shield, Server, Globe, Smartphone } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const hosts = [
  {
    ip: '192.168.1.1',
    hostname: 'gateway.local',
    os: { name: 'Cisco IOS 15.4', family: 'Cisco', type: 'router', confidence: 98 },
    icon: Wifi,
    color: '#00ff41',
    fingerprint: 'TCP/IP fingerprint: OS:SCAN(V=7.95%D=04/11%OT=22%CT=1%CU=%PV=Y%DS=1%DC=D%G=N%TM=)',
    cpe: 'cpe:/o:cisco:ios:15.4',
    uptime: '45 days, 12:32:18',
    distance: '1 hop',
    tcpSeq: 'Difficulty=265 (Good luck!)',
    mac: 'AA:BB:CC:DD:EE:01'
  },
  {
    ip: '192.168.1.10',
    hostname: 'webserver.local',
    os: { name: 'Ubuntu 22.04 (Jammy Jellyfish)', family: 'Linux', type: 'server', confidence: 96 },
    icon: Server,
    color: '#00e5ff',
    fingerprint: 'TCP/IP fingerprint: OS:SCAN(V=7.95%D=04/11%OT=22%CT=1%CU=30604%PV=Y%DS=1%DC=D%G=Y)',
    cpe: 'cpe:/o:canonical:ubuntu_linux:22.04',
    uptime: '127 days, 6:45:03',
    distance: '1 hop',
    tcpSeq: 'Difficulty=259 (Good luck!)',
    mac: 'AA:BB:CC:DD:EE:10'
  },
  {
    ip: '192.168.1.25',
    hostname: 'fileserver.local',
    os: { name: 'Windows Server 2022', family: 'Windows', type: 'server', confidence: 92 },
    icon: HardDrive,
    color: '#b829e3',
    fingerprint: 'TCP/IP fingerprint: OS:SCAN(V=7.95%D=04/11%OT=135%CT=1%CU=%PV=Y%DS=1%DC=D%G=N)',
    cpe: 'cpe:/o:microsoft:windows_server_2022',
    uptime: '34 days, 18:22:41',
    distance: '1 hop',
    tcpSeq: 'Difficulty=253 (Good luck!)',
    mac: 'AA:BB:CC:DD:EE:25'
  },
  {
    ip: '192.168.1.50',
    hostname: 'printer.local',
    os: { name: 'HP LaserJet FW 20230601', family: 'HP', type: 'printer', confidence: 88 },
    icon: Monitor,
    color: '#ffd600',
    fingerprint: 'TCP/IP fingerprint: OS:SCAN(V=7.95%D=04/11%OT=80%CT=1%CU=%PV=Y%DS=1%DC=D%G=N)',
    cpe: 'cpe:/h:hp:laserjet',
    uptime: '89 days, 3:11:29',
    distance: '1 hop',
    tcpSeq: 'Difficulty=0 (Trivial joke)',
    mac: 'AA:BB:CC:DD:EE:50'
  },
  {
    ip: '192.168.1.100',
    hostname: 'dev-laptop.local',
    os: { name: 'macOS 14.3 (Sonoma)', family: 'macOS', type: 'desktop', confidence: 94 },
    icon: Monitor,
    color: '#ff6d00',
    fingerprint: 'TCP/IP fingerprint: OS:SCAN(V=7.95%D=04/11%OT=22%CT=1%CU=40019%PV=Y%DS=1%DC=D%G=Y)',
    cpe: 'cpe:/o:apple:macos:14.3',
    uptime: '3 days, 14:55:07',
    distance: '1 hop',
    tcpSeq: 'Difficulty=261 (Good luck!)',
    mac: 'AA:BB:CC:DD:EE:64'
  },
  {
    ip: '192.168.1.150',
    hostname: 'android-phone.local',
    os: { name: 'Android 14 (API 34)', family: 'Android', type: 'mobile', confidence: 78 },
    icon: Smartphone,
    color: '#00ff41',
    fingerprint: 'TCP/IP fingerprint: OS:SCAN(V=7.95%D=04/11%OT=%CT=%CU=%PV=Y%DS=1%DC=D%G=N)',
    cpe: 'cpe:/o:google:android:14',
    uptime: '1 day, 8:23:45',
    distance: '1 hop',
    tcpSeq: 'Difficulty=258 (Good luck!)',
    mac: 'AA:BB:CC:DD:EE:96'
  },
]

const osFamilyColors = {
  Linux: '#ffd600',
  Windows: '#00e5ff',
  macOS: '#b829e3',
  Android: '#00ff41',
  Cisco: '#ff6d00',
  HP: '#ff073a',
}

function ConfidenceRing({ confidence, color, size = 80 }) {
  const radius = (size - 10) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (confidence / 100) * circumference

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#1e293b" strokeWidth="4" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke={color} strokeWidth="4" strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-mono font-bold" style={{ color }}>{confidence}%</span>
      </div>
    </div>
  )
}

export default function OSDetection() {
  const [selectedHost, setSelectedHost] = useState(null)
  const selected = selectedHost ? hosts.find(h => h.ip === selectedHost) : null

  const osDist = hosts.reduce((acc, h) => {
    acc[h.os.family] = (acc[h.os.family] || 0) + 1
    return acc
  }, {})

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-display font-bold text-white">
          OS <span className="text-[#ffd600]">Detection</span>
        </h1>
        <p className="text-sm text-slate-500 font-mono mt-1">Operating system fingerprinting and identification results</p>
      </motion.div>

      {/* OS Distribution */}
      <motion.div variants={itemVariants} className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-5">
        <h3 className="text-sm font-semibold text-slate-300 mb-4">OS Distribution</h3>
        <div className="flex flex-wrap gap-4">
          {Object.entries(osDist).map(([os, count]) => (
            <div key={os} className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#0a0e17] border border-[#1e293b]">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: osFamilyColors[os] || '#94a3b8' }} />
              <span className="text-xs font-mono text-slate-400">{os}</span>
              <span className="text-sm font-display font-bold" style={{ color: osFamilyColors[os] || '#94a3b8' }}>{count}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Host Cards */}
        <div className="lg:col-span-2 space-y-3">
          {hosts.map((host) => {
            const Icon = host.icon
            const isSelected = selectedHost === host.ip
            return (
              <motion.div
                key={host.ip}
                variants={itemVariants}
                onClick={() => setSelectedHost(isSelected ? null : host.ip)}
                className={`rounded-xl border bg-[#111827]/80 p-4 cursor-pointer transition-all duration-200
                  ${isSelected ? 'border-[#ffd600]/30 bg-[#ffd600]/5' : 'border-[#1e293b] hover:border-[#334155]'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg" style={{ backgroundColor: `${host.color}15` }}>
                    <Icon className="w-6 h-6" style={{ color: host.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono font-semibold text-white">{host.ip}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{host.hostname}</span>
                    </div>
                    <p className="text-xs font-mono mt-1" style={{ color: host.color }}>{host.os.name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] font-mono text-slate-600">{host.os.type}</span>
                      <span className="text-slate-700">•</span>
                      <span className="text-[10px] font-mono text-slate-600">{host.distance}</span>
                    </div>
                  </div>
                  <ConfidenceRing confidence={host.os.confidence} color={host.color} size={60} />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Detail Panel */}
        <div className="space-y-4">
          {selected ? (
            <motion.div
              key={selected.ip}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4 space-y-4"
            >
              <div className="text-center pb-4 border-b border-[#1e293b]">
                <ConfidenceRing confidence={selected.os.confidence} color={selected.color} size={100} />
                <p className="text-sm font-mono font-semibold text-white mt-3">{selected.os.name}</p>
                <code className="text-[10px] text-slate-500 font-mono">{selected.cpe}</code>
              </div>
              
              <div className="space-y-3">
                {[
                  { label: 'IP Address', value: selected.ip },
                  { label: 'Hostname', value: selected.hostname },
                  { label: 'MAC Address', value: selected.mac },
                  { label: 'OS Family', value: selected.os.family },
                  { label: 'Device Type', value: selected.os.type },
                  { label: 'Uptime', value: selected.uptime },
                  { label: 'Network Distance', value: selected.distance },
                  { label: 'TCP Sequence', value: selected.tcpSeq },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-start">
                    <span className="text-[10px] font-mono text-slate-600 uppercase shrink-0">{item.label}</span>
                    <span className="text-[10px] font-mono text-slate-400 text-right ml-2">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#1e293b]">
                <p className="text-[10px] font-mono text-slate-600 uppercase mb-2">TCP/IP Fingerprint</p>
                <div className="p-2 rounded bg-[#0a0e17] overflow-x-auto">
                  <code className="text-[9px] font-mono text-slate-500 break-all">{selected.fingerprint}</code>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-8 text-center">
              <Monitor className="w-8 h-8 text-slate-600 mx-auto mb-3" />
              <p className="text-xs text-slate-500 font-mono">Select a host to view OS details</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
