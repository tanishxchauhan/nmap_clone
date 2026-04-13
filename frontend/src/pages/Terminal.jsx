import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { TerminalSquare, Copy, Trash2, Download, ArrowRight } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const commandResponses = {
  'help': [
    'NmapClone Interactive Terminal v7.95-beta',
    '─────────────────────────────────────────────',
    'Available commands:',
    '',
    '  nmap <target>         Run default scan on target',
    '  nmap -sS <target>     SYN stealth scan',
    '  nmap -sT <target>     TCP connect scan',
    '  nmap -sU <target>     UDP scan',
    '  nmap -O <target>      OS detection',
    '  nmap -sV <target>     Service version detection',
    '  nmap -A <target>      Aggressive scan (OS + services + scripts)',
    '  nmap -p <ports> <t>   Scan specific ports',
    '  nmap -sn <target>     Ping sweep (host discovery)',
    '  nmap --script <s> <t> Run NSE scripts',
    '',
    '  clear                 Clear terminal',
    '  whoami                Display current user',
    '  ifconfig              Show network interfaces',
    '  ping <host>           Ping a host',
    '  traceroute <host>     Trace route to host',
    '  history               Show command history',
    '  help                  Show this help message',
    '',
    '  Type any nmap command to simulate a scan.',
  ],
  'whoami': ['root'],
  'ifconfig': [
    'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500',
    '        inet 192.168.1.105  netmask 255.255.255.0  broadcast 192.168.1.255',
    '        inet6 fe80::a00:27ff:fe4e:66a1  prefixlen 64  scopeid 0x20<link>',
    '        ether 08:00:27:4e:66:a1  txqueuelen 1000  (Ethernet)',
    '        RX packets 45832  bytes 34215678 (34.2 MB)',
    '        TX packets 23456  bytes 12345678 (12.3 MB)',
    '',
    'lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536',
    '        inet 127.0.0.1  netmask 255.0.0.0',
    '        inet6 ::1  prefixlen 128  scopeid 0x10<host>',
    '        loop  txqueuelen 1000  (Local Loopback)',
  ],
  'uname -a': [
    'Linux kali 6.5.0-kali2-amd64 #1 SMP PREEMPT_DYNAMIC Kali 6.5.6-1kali1 x86_64 GNU/Linux'
  ],
  'pwd': ['/root'],
  'date': [new Date().toString()],
  'uptime': [' 18:30:00 up 45 days, 12:32,  2 users,  load average: 0.42, 0.38, 0.35'],
  'id': ['uid=0(root) gid=0(root) groups=0(root)'],
  'hostname': ['kali-scanner'],
  'cat /etc/os-release': [
    'PRETTY_NAME="Kali GNU/Linux Rolling"',
    'NAME="Kali GNU/Linux"',
    'VERSION_ID="2024.1"',
    'VERSION="2024.1"',
    'ID=kali',
    'ID_LIKE=debian',
  ],
}

function simulateNmapScan(cmd) {
  const target = cmd.split(' ').pop() || 'unknown'
  const lines = [
    '',
    `Starting Nmap 7.95 ( https://nmap.org ) at ${new Date().toISOString().split('T')[0]}`,
    `Nmap scan report for ${target}`,
    `Host is up (0.0042s latency).`,
    '',
    'PORT     STATE    SERVICE      VERSION',
  ]

  const ports = [
    { port: 22, state: 'open', service: 'ssh', version: 'OpenSSH 8.9p1' },
    { port: 80, state: 'open', service: 'http', version: 'Apache httpd 2.4.52' },
    { port: 443, state: 'open', service: 'https', version: 'nginx 1.18.0' },
    { port: 3306, state: 'filtered', service: 'mysql', version: '' },
    { port: 8080, state: 'open', service: 'http-proxy', version: 'Squid 5.2' },
  ]

  ports.forEach(p => {
    const portStr = `${p.port}/tcp`.padEnd(9)
    const stateStr = p.state.padEnd(9)
    const serviceStr = p.service.padEnd(13)
    lines.push(`${portStr}${stateStr}${serviceStr}${p.version}`)
  })

  if (cmd.includes('-O') || cmd.includes('-A')) {
    lines.push('')
    lines.push('OS details: Linux 5.15 (96% confidence)')
    lines.push('Network Distance: 2 hops')
  }

  if (cmd.includes('-A')) {
    lines.push('')
    lines.push('TRACEROUTE (using port 80/tcp)')
    lines.push('HOP  RTT      ADDRESS')
    lines.push('1    1.23 ms  192.168.1.1')
    lines.push(`2    4.56 ms  ${target}`)
  }

  lines.push('')
  lines.push(`Nmap done: 1 IP address (1 host up) scanned in ${(Math.random() * 20 + 5).toFixed(2)} seconds`)
  lines.push('')

  return lines
}

function simulatePing(host) {
  return [
    `PING ${host} (${host === 'localhost' ? '127.0.0.1' : '93.184.216.34'}) 56(84) bytes of data.`,
    `64 bytes from ${host}: icmp_seq=1 ttl=56 time=${(Math.random() * 50 + 10).toFixed(1)} ms`,
    `64 bytes from ${host}: icmp_seq=2 ttl=56 time=${(Math.random() * 50 + 10).toFixed(1)} ms`,
    `64 bytes from ${host}: icmp_seq=3 ttl=56 time=${(Math.random() * 50 + 10).toFixed(1)} ms`,
    '',
    `--- ${host} ping statistics ---`,
    '3 packets transmitted, 3 received, 0% packet loss',
  ]
}

function simulateTraceroute(host) {
  return [
    `traceroute to ${host}, 30 hops max, 60 byte packets`,
    ` 1  gateway (192.168.1.1)  1.234 ms  1.123 ms  1.456 ms`,
    ` 2  10.0.0.1  5.678 ms  5.432 ms  5.890 ms`,
    ` 3  172.16.0.1  12.345 ms  11.234 ms  12.789 ms`,
    ` 4  * * *`,
    ` 5  peer-transit.isp.net (203.0.113.1)  25.123 ms  24.567 ms  25.890 ms`,
    ` 6  ${host} (93.184.216.34)  ${(Math.random() * 100 + 30).toFixed(3)} ms  ${(Math.random() * 100 + 30).toFixed(3)} ms`,
  ]
}

export default function Terminal() {
  const [history, setHistory] = useState([
    { type: 'system', lines: [
      '╔══════════════════════════════════════════════════════╗',
      '║           NmapClone Terminal v7.95-beta              ║',
      '║           Network Reconnaissance Suite               ║',
      '║                                                      ║',
      '║  Type "help" for available commands                   ║',
      '║  Type "clear" to clear the terminal                   ║',
      '╚══════════════════════════════════════════════════════╝',
      ''
    ]}
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const terminalRef = useRef(null)
  const inputRef = useRef(null)

  const processCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase()
    if (!trimmed) return

    setCmdHistory(prev => [trimmed, ...prev])
    setHistoryIndex(-1)

    if (trimmed === 'clear') {
      setHistory([])
      return
    }

    if (trimmed === 'history') {
      const lines = cmdHistory.map((c, i) => `  ${cmdHistory.length - i}  ${c}`)
      setHistory(prev => [...prev, { type: 'command', cmd }, { type: 'output', lines }])
      return
    }

    if (commandResponses[trimmed]) {
      setHistory(prev => [...prev,
        { type: 'command', cmd },
        { type: 'output', lines: commandResponses[trimmed] }
      ])
      return
    }

    if (trimmed.startsWith('nmap')) {
      const lines = simulateNmapScan(cmd)
      setHistory(prev => [...prev,
        { type: 'command', cmd },
        { type: 'output', lines }
      ])
      return
    }

    if (trimmed.startsWith('ping')) {
      const host = cmd.split(' ')[1] || 'localhost'
      const lines = simulatePing(host)
      setHistory(prev => [...prev,
        { type: 'command', cmd },
        { type: 'output', lines }
      ])
      return
    }

    if (trimmed.startsWith('traceroute') || trimmed.startsWith('tracert')) {
      const host = cmd.split(' ')[1] || 'localhost'
      const lines = simulateTraceroute(host)
      setHistory(prev => [...prev,
        { type: 'command', cmd },
        { type: 'output', lines }
      ])
      return
    }

    setHistory(prev => [...prev,
      { type: 'command', cmd },
      { type: 'error', lines: [`bash: ${trimmed.split(' ')[0]}: command not found. Type 'help' for available commands.`] }
    ])
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      processCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (historyIndex < cmdHistory.length - 1) {
        const newIndex = historyIndex + 1
        setHistoryIndex(newIndex)
        setInput(cmdHistory[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(cmdHistory[newIndex])
      } else {
        setHistoryIndex(-1)
        setInput('')
      }
    }
  }

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const focusInput = () => inputRef.current?.focus()

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6 h-full flex flex-col">
      <motion.div variants={itemVariants} className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">
            <span className="text-[#00ff41]">Terminal</span>
          </h1>
          <p className="text-sm text-slate-500 font-mono mt-1">Interactive command-line interface</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setHistory([])}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1e293b] text-xs font-mono text-slate-400 hover:text-slate-200 transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </motion.div>

      {/* Terminal Window */}
      <motion.div
        variants={itemVariants}
        className="flex-1 rounded-xl border border-[#1e293b] bg-[#0a0e17] overflow-hidden flex flex-col min-h-[500px]"
      >
        {/* Title Bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#111827] border-b border-[#1e293b] shrink-0">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff073a] hover:brightness-125 transition-all cursor-pointer" />
              <div className="w-3 h-3 rounded-full bg-[#ffd600] hover:brightness-125 transition-all cursor-pointer" />
              <div className="w-3 h-3 rounded-full bg-[#00ff41] hover:brightness-125 transition-all cursor-pointer" />
            </div>
            <span className="text-[10px] font-mono text-slate-500 ml-2">root@kali-scanner:~#</span>
          </div>
          <div className="flex items-center gap-2">
            <TerminalSquare className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[10px] font-mono text-slate-600">bash</span>
          </div>
        </div>

        {/* Terminal Content */}
        <div
          ref={terminalRef}
          onClick={focusInput}
          className="flex-1 overflow-y-auto p-4 cursor-text"
        >
          {history.map((entry, i) => (
            <div key={i} className="mb-1">
              {entry.type === 'command' && (
                <div className="flex items-center gap-2">
                  <span className="text-[#00ff41] font-mono text-xs">root@kali</span>
                  <span className="text-slate-600 font-mono text-xs">:</span>
                  <span className="text-[#00e5ff] font-mono text-xs">~</span>
                  <span className="text-slate-600 font-mono text-xs">#</span>
                  <span className="text-slate-300 font-mono text-xs ml-1">{entry.cmd}</span>
                </div>
              )}
              {entry.type === 'output' && entry.lines.map((line, j) => (
                <div key={j} className="font-mono text-xs text-slate-400 leading-relaxed whitespace-pre">
                  {line.includes('open') ? (
                    <span className="text-[#00ff41]">{line}</span>
                  ) : line.includes('filtered') ? (
                    <span className="text-[#ffd600]">{line}</span>
                  ) : line.includes('closed') ? (
                    <span className="text-[#ff073a]">{line}</span>
                  ) : line.includes('Nmap done') || line.includes('Starting Nmap') ? (
                    <span className="text-[#00e5ff]">{line}</span>
                  ) : line.includes('PORT') || line.includes('═') || line.includes('║') || line.includes('╔') || line.includes('╚') ? (
                    <span className="text-[#b829e3]">{line}</span>
                  ) : (
                    line
                  )}
                </div>
              ))}
              {entry.type === 'system' && entry.lines.map((line, j) => (
                <div key={j} className="font-mono text-xs text-[#00e5ff] leading-relaxed whitespace-pre">
                  {line}
                </div>
              ))}
              {entry.type === 'error' && entry.lines.map((line, j) => (
                <div key={j} className="font-mono text-xs text-[#ff073a] leading-relaxed">
                  {line}
                </div>
              ))}
            </div>
          ))}

          {/* Input Line */}
          <div className="flex items-center gap-2">
            <span className="text-[#00ff41] font-mono text-xs">root@kali</span>
            <span className="text-slate-600 font-mono text-xs">:</span>
            <span className="text-[#00e5ff] font-mono text-xs">~</span>
            <span className="text-slate-600 font-mono text-xs">#</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-slate-300 font-mono text-xs outline-none ml-1 caret-[#00ff41]"
              autoFocus
              spellCheck={false}
            />
            <span className="w-2 h-4 bg-[#00ff41] cursor-blink" />
          </div>
        </div>
      </motion.div>

      {/* Quick Commands */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-2 shrink-0">
        {[
          'nmap -sS 192.168.1.1',
          'nmap -A scanme.nmap.org',
          'nmap -sn 192.168.1.0/24',
          'whoami',
          'ifconfig',
          'ping 8.8.8.8',
        ].map(cmd => (
          <button
            key={cmd}
            onClick={() => { processCommand(cmd); setInput('') }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111827] border border-[#1e293b] 
              text-[10px] font-mono text-slate-500 hover:text-[#00ff41] hover:border-[#00ff41]/30 transition-all"
          >
            <ArrowRight className="w-3 h-3" />
            {cmd}
          </button>
        ))}
      </motion.div>
    </motion.div>
  )
}
