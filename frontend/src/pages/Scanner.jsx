import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Radar, Play, Square, Settings, ChevronDown, Zap,
  Clock, Target, AlertCircle, CheckCircle2, Loader2,
  Wifi, Globe, ArrowRight, Copy, RotateCcw
} from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const scanTypes = [
  { id: 'syn', label: 'SYN Stealth Scan', flag: '-sS', desc: 'Half-open scan, stealthy and fast', color: '#00ff41' },
  { id: 'tcp', label: 'TCP Connect Scan', flag: '-sT', desc: 'Full TCP handshake, reliable', color: '#00e5ff' },
  { id: 'udp', label: 'UDP Scan', flag: '-sU', desc: 'Scan UDP ports, slower but thorough', color: '#b829e3' },
  { id: 'fin', label: 'FIN Scan', flag: '-sF', desc: 'Stealthy, bypasses some firewalls', color: '#ff6d00' },
  { id: 'xmas', label: 'Xmas Scan', flag: '-sX', desc: 'Sets FIN, PSH, URG flags', color: '#ff073a' },
  { id: 'null', label: 'Null Scan', flag: '-sN', desc: 'No flags set, very stealthy', color: '#ffd600' },
  { id: 'ack', label: 'ACK Scan', flag: '-sA', desc: 'Map firewall rules', color: '#00e5ff' },
  { id: 'ping', label: 'Ping Scan', flag: '-sn', desc: 'Host discovery only', color: '#00ff41' },
]

const timingTemplates = [
  { id: 0, label: 'T0 - Paranoid', desc: 'Very slow, IDS evasion' },
  { id: 1, label: 'T1 - Sneaky', desc: 'Slow, IDS evasion' },
  { id: 2, label: 'T2 - Polite', desc: 'Slowed down, less bandwidth' },
  { id: 3, label: 'T3 - Normal', desc: 'Default speed' },
  { id: 4, label: 'T4 - Aggressive', desc: 'Fast, reliable networks' },
  { id: 5, label: 'T5 - Insane', desc: 'Very fast, may miss ports' },
]

const presets = [
  { label: 'Quick Scan', cmd: 'nmap -T4 -F', icon: Zap },
  { label: 'Intense Scan', cmd: 'nmap -T4 -A -v', icon: Target },
  { label: 'Ping Sweep', cmd: 'nmap -sn', icon: Wifi },
  { label: 'Full TCP', cmd: 'nmap -sT -p-', icon: Globe },
]

export default function Scanner() {
  const [target, setTarget] = useState('')
  const [selectedScan, setSelectedScan] = useState('syn')
  const [portRange, setPortRange] = useState('1-1000')
  const [timing, setTiming] = useState(3)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [osDetect, setOsDetect] = useState(false)
  const [serviceDetect, setServiceDetect] = useState(true)
  const [scriptScan, setScriptScan] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [progress, setProgress] = useState(0)
  const [scanOutput, setScanOutput] = useState([])
  const outputRef = useRef(null)

  const scanOutputTemplates = [
    'Starting Nmap 7.95 ( https://nmap.org )',
    `Initiating ${scanTypes.find(s => s.id === selectedScan)?.label || 'SYN Scan'}...`,
    'NSE: Loaded 156 scripts for scanning.',
    `Scanning ${target || '192.168.1.1'} [${portRange === '1-1000' ? '1000' : 'all'} ports]...`,
    'Discovered open port 22/tcp',
    'Discovered open port 80/tcp',
    'Discovered open port 443/tcp',
    'Discovered open port 3306/tcp',
    'Discovered open port 8080/tcp',
    'Completed SYN Stealth Scan at 12:00, 4.52s elapsed (1000 total ports)',
    'Initiating Service scan...',
    'Service scan Timing: About 65% done; ETA: 12:02',
    'Completed Service scan at 12:02, 11.64s elapsed (5 services)',
    'NSE: Script scanning...',
    'PORT     STATE    SERVICE      VERSION',
    '22/tcp   open     ssh          OpenSSH 8.9p1',
    '80/tcp   open     http         Apache httpd 2.4.52',
    '443/tcp  open     https        nginx 1.18.0',
    '3306/tcp filtered mysql        MySQL 8.0.33',
    '8080/tcp open     http-proxy   Squid 5.2',
    'OS detection: Linux 5.15 (96% confidence)',
    'Network distance: 2 hops',
    'Nmap done: 1 IP address (1 host up) scanned in 16.34 seconds',
  ]

  const startScan = () => {
    if (!target) return
    setScanning(true)
    setProgress(0)
    setScanOutput([])

    let index = 0
    const interval = setInterval(() => {
      if (index < scanOutputTemplates.length) {
        setScanOutput(prev => [...prev, {
          id: Date.now() + Math.random(),
          text: scanOutputTemplates[index],
          time: new Date().toLocaleTimeString('en-US', { hour12: false })
        }])
        setProgress(Math.min(((index + 1) / scanOutputTemplates.length) * 100, 100))
        index++
      } else {
        clearInterval(interval)
        setScanning(false)
        setProgress(100)
      }
    }, 800)
  }

  const stopScan = () => {
    setScanning(false)
  }

  const resetScan = () => {
    setScanning(false)
    setProgress(0)
    setScanOutput([])
  }

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [scanOutput])

  const buildCommand = () => {
    const scan = scanTypes.find(s => s.id === selectedScan)
    let cmd = `nmap ${scan?.flag || '-sS'}`
    if (portRange !== '1-1000') cmd += ` -p ${portRange}`
    cmd += ` -T${timing}`
    if (osDetect) cmd += ' -O'
    if (serviceDetect) cmd += ' -sV'
    if (scriptScan) cmd += ' -sC'
    cmd += ` ${target || '<target>'}`
    return cmd
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">
            Scan <span className="text-[#00e5ff]">Target</span>
          </h1>
          <p className="text-sm text-slate-500 font-mono mt-1">Configure and launch network reconnaissance scans</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Configuration */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-4">
          {/* Target Input */}
          <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 backdrop-blur-sm p-5">
            <label className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-3 block">Target Specification</label>
            <div className="flex gap-3">
              <div className="flex-1">
                <input
                  type="text"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="192.168.1.1 or scanme.nmap.org or 10.0.0.0/24"
                  className="w-full px-4 py-3 rounded-lg bg-[#0a0e17] border border-[#1e293b] text-sm font-mono text-slate-300 
                    placeholder-slate-600 outline-none focus:border-[#00e5ff]/50 focus:ring-1 focus:ring-[#00e5ff]/20 transition-all"
                />
              </div>
              <button
                onClick={scanning ? stopScan : startScan}
                disabled={!target && !scanning}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm font-semibold transition-all duration-300
                  ${scanning
                    ? 'bg-[#ff073a]/20 text-[#ff073a] border border-[#ff073a]/30 hover:bg-[#ff073a]/30'
                    : 'bg-[#00ff41]/20 text-[#00ff41] border border-[#00ff41]/30 hover:bg-[#00ff41]/30 disabled:opacity-30 disabled:cursor-not-allowed'
                  }`}
              >
                {scanning ? (
                  <>
                    <Square className="w-4 h-4" />
                    <span>Stop</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Scan</span>
                  </>
                )}
              </button>
            </div>

            {/* Command Preview */}
            <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0a0e17] border border-[#1e293b]">
              <span className="text-[10px] font-mono text-slate-600">$</span>
              <code className="text-xs font-mono text-[#00ff41] flex-1">{buildCommand()}</code>
              <button onClick={() => navigator.clipboard.writeText(buildCommand())} className="text-slate-500 hover:text-slate-300 transition-colors">
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Scan Types */}
          <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 backdrop-blur-sm p-5">
            <label className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-3 block">Scan Technique</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {scanTypes.map((scan) => (
                <button
                  key={scan.id}
                  onClick={() => setSelectedScan(scan.id)}
                  className={`flex flex-col items-start p-3 rounded-lg border transition-all duration-200 text-left
                    ${selectedScan === scan.id
                      ? 'border-[#00e5ff]/50 bg-[#00e5ff]/5'
                      : 'border-[#1e293b] hover:border-[#334155] bg-[#0a0e17]/50'
                    }`}
                >
                  <code className="text-xs font-mono font-bold" style={{ color: scan.color }}>{scan.flag}</code>
                  <span className="text-[10px] text-slate-400 mt-1">{scan.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Port Range & Timing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 backdrop-blur-sm p-5">
              <label className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-3 block">Port Range</label>
              <div className="space-y-2">
                {['1-1000', '1-65535', '21,22,80,443,3306,8080', 'Custom'].map((range) => (
                  <button
                    key={range}
                    onClick={() => range !== 'Custom' && setPortRange(range)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition-all
                      ${portRange === range
                        ? 'bg-[#00e5ff]/10 text-[#00e5ff] border border-[#00e5ff]/30'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent hover:bg-white/5'
                      }`}
                  >
                    {range === '1-1000' && '⚡ '}
                    {range === '1-65535' && '🔍 '}
                    {range === '21,22,80,443,3306,8080' && '🎯 '}
                    {range === 'Custom' && '⚙️ '}
                    {range}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 backdrop-blur-sm p-5">
              <label className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-3 block">Timing Template</label>
              <div className="space-y-1.5">
                {timingTemplates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTiming(t.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono transition-all
                      ${timing === t.id
                        ? 'bg-[#b829e3]/10 text-[#b829e3] border border-[#b829e3]/30'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent hover:bg-white/5'
                      }`}
                  >
                    <span>{t.label}</span>
                    {timing === t.id && <CheckCircle2 className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Advanced Options */}
          <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 backdrop-blur-sm overflow-hidden">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-300">Advanced Options</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {showAdvanced && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-[#1e293b] overflow-hidden"
                >
                  <div className="p-4 space-y-3">
                    {[
                      { label: 'OS Detection (-O)', state: osDetect, setter: setOsDetect },
                      { label: 'Service/Version Detection (-sV)', state: serviceDetect, setter: setServiceDetect },
                      { label: 'Default Script Scan (-sC)', state: scriptScan, setter: setScriptScan },
                    ].map((opt) => (
                      <label key={opt.label} className="flex items-center justify-between cursor-pointer group">
                        <span className="text-xs font-mono text-slate-400 group-hover:text-slate-200 transition-colors">{opt.label}</span>
                        <button
                          onClick={() => opt.setter(!opt.state)}
                          className={`w-10 h-5 rounded-full transition-all duration-300 relative
                            ${opt.state ? 'bg-[#00ff41]/30' : 'bg-[#1e293b]'}`}
                        >
                          <div className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300
                            ${opt.state ? 'left-5 bg-[#00ff41]' : 'left-0.5 bg-slate-500'}`} />
                        </button>
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right Panel - Presets & Output */}
        <motion.div variants={itemVariants} className="space-y-4">
          {/* Presets */}
          <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 backdrop-blur-sm p-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Scan Presets</h3>
            <div className="space-y-2">
              {presets.map((preset) => {
                const Icon = preset.icon
                return (
                  <button
                    key={preset.label}
                    onClick={() => setTarget(target || 'scanme.nmap.org')}
                    className="w-full flex items-center gap-3 p-3 rounded-lg border border-[#1e293b] hover:border-[#334155] 
                      bg-[#0a0e17]/50 hover:bg-[#0a0e17] transition-all group text-left"
                  >
                    <Icon className="w-4 h-4 text-[#00e5ff] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-300">{preset.label}</p>
                      <code className="text-[10px] text-slate-600 font-mono">{preset.cmd}</code>
                    </div>
                    <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-[#00e5ff] transition-colors" />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Scan Progress */}
          {(scanning || progress > 0) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-xl border border-[#1e293b] bg-[#111827]/80 backdrop-blur-sm p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {scanning ? (
                    <Loader2 className="w-4 h-4 text-[#00e5ff] animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#00ff41]" />
                  )}
                  <span className="text-sm text-slate-300">{scanning ? 'Scanning...' : 'Complete'}</span>
                </div>
                <span className="text-xs font-mono text-[#00e5ff]">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-[#0a0e17] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#00e5ff] to-[#00ff41] shimmer"
                  transition={{ duration: 0.3 }}
                />
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-[10px] font-mono text-slate-600">
                  {scanOutput.length} packets sent
                </span>
                <button onClick={resetScan} className="text-[10px] font-mono text-slate-500 hover:text-slate-300 flex items-center gap-1">
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>
            </motion.div>
          )}

          {/* Live Output */}
          {scanOutput.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-xl border border-[#1e293b] bg-[#0a0e17] overflow-hidden"
            >
              <div className="flex items-center gap-2 px-4 py-2 border-b border-[#1e293b] bg-[#111827]/50">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff073a]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffd600]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00ff41]" />
                </div>
                <span className="text-[10px] font-mono text-slate-500">scan_output.log</span>
              </div>
              <div ref={outputRef} className="h-[300px] overflow-y-auto p-3 space-y-1">
                {scanOutput.map((line) => (
                  <motion.div
                    key={line.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-2"
                  >
                    <span className="text-[10px] text-slate-600 font-mono shrink-0">{line.time}</span>
                    <span className={`text-xs font-mono ${
                      line.text.includes('open') ? 'text-[#00ff41]' :
                      line.text.includes('filtered') ? 'text-[#ffd600]' :
                      line.text.includes('Completed') || line.text.includes('done') ? 'text-[#00e5ff]' :
                      'text-slate-400'
                    }`}>
                      {line.text}
                    </span>
                  </motion.div>
                ))}
                {scanning && (
                  <span className="inline-block w-2 h-4 bg-[#00ff41] cursor-blink" />
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
