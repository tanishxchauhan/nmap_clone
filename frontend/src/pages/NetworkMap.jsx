import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Network, ZoomIn, ZoomOut, Maximize2, RefreshCw } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const networkNodes = [
  { id: 'gateway', label: '192.168.1.1', type: 'router', x: 400, y: 200, status: 'up' },
  { id: 'web1', label: '192.168.1.10', type: 'server', x: 200, y: 350, status: 'up' },
  { id: 'web2', label: '192.168.1.11', type: 'server', x: 350, y: 400, status: 'up' },
  { id: 'db1', label: '192.168.1.20', type: 'database', x: 550, y: 380, status: 'up' },
  { id: 'file1', label: '192.168.1.25', type: 'server', x: 600, y: 250, status: 'up' },
  { id: 'printer', label: '192.168.1.50', type: 'device', x: 150, y: 200, status: 'up' },
  { id: 'laptop1', label: '192.168.1.100', type: 'client', x: 250, y: 150, status: 'up' },
  { id: 'laptop2', label: '192.168.1.101', type: 'client', x: 500, y: 120, status: 'up' },
  { id: 'phone1', label: '192.168.1.150', type: 'mobile', x: 350, y: 100, status: 'up' },
  { id: 'iot1', label: '192.168.1.200', type: 'iot', x: 650, y: 150, status: 'warning' },
  { id: 'unknown1', label: '192.168.1.254', type: 'unknown', x: 100, y: 350, status: 'suspicious' },
  { id: 'cloud', label: 'Internet', type: 'cloud', x: 400, y: 50, status: 'up' },
]

const connections = [
  { from: 'cloud', to: 'gateway' },
  { from: 'gateway', to: 'web1' },
  { from: 'gateway', to: 'web2' },
  { from: 'gateway', to: 'db1' },
  { from: 'gateway', to: 'file1' },
  { from: 'gateway', to: 'printer' },
  { from: 'gateway', to: 'laptop1' },
  { from: 'gateway', to: 'laptop2' },
  { from: 'gateway', to: 'phone1' },
  { from: 'gateway', to: 'iot1' },
  { from: 'gateway', to: 'unknown1' },
  { from: 'web1', to: 'db1' },
  { from: 'web2', to: 'db1' },
]

const typeConfig = {
  router: { color: '#00ff41', size: 28, label: 'Router' },
  server: { color: '#00e5ff', size: 22, label: 'Server' },
  database: { color: '#b829e3', size: 22, label: 'Database' },
  client: { color: '#ffd600', size: 18, label: 'Client' },
  mobile: { color: '#ff6d00', size: 16, label: 'Mobile' },
  device: { color: '#00e5ff', size: 18, label: 'Device' },
  iot: { color: '#ff6d00', size: 16, label: 'IoT' },
  unknown: { color: '#ff073a', size: 18, label: 'Unknown' },
  cloud: { color: '#94a3b8', size: 30, label: 'Internet' },
}

const statusColors = {
  up: '#00ff41',
  warning: '#ffd600',
  suspicious: '#ff073a',
}

export default function NetworkMap() {
  const [selectedNode, setSelectedNode] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [animatedNodes, setAnimatedNodes] = useState([])
  const svgRef = useRef(null)

  useEffect(() => {
    // Animate nodes appearing one by one
    networkNodes.forEach((node, i) => {
      setTimeout(() => {
        setAnimatedNodes(prev => [...prev, node.id])
      }, i * 150)
    })
  }, [])

  const getNode = (id) => networkNodes.find(n => n.id === id)
  const selected = selectedNode ? getNode(selectedNode) : null

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">
            Network <span className="text-[#00ff41]">Topology</span>
          </h1>
          <p className="text-sm text-slate-500 font-mono mt-1">Visual map of discovered network hosts and connections</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setZoom(z => Math.max(0.5, z - 0.1))} className="p-2 rounded-lg border border-[#1e293b] text-slate-400 hover:text-white hover:border-[#334155] transition-all">
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-slate-500 w-12 text-center">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} className="p-2 rounded-lg border border-[#1e293b] text-slate-400 hover:text-white hover:border-[#334155] transition-all">
            <ZoomIn className="w-4 h-4" />
          </button>
          <button onClick={() => setZoom(1)} className="p-2 rounded-lg border border-[#1e293b] text-slate-400 hover:text-white hover:border-[#334155] transition-all">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Map */}
        <motion.div variants={itemVariants} className="lg:col-span-3 rounded-xl border border-[#1e293b] bg-[#0a0e17] overflow-hidden relative">
          <div className="absolute top-3 left-3 z-10 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111827]/90 border border-[#1e293b]">
            <Network className="w-3.5 h-3.5 text-[#00ff41]" />
            <span className="text-[10px] font-mono text-slate-400">{networkNodes.length} nodes · {connections.length} connections</span>
          </div>
          
          <svg
            ref={svgRef}
            viewBox="0 0 800 500"
            className="w-full h-[500px]"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
          >
            {/* Grid */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.5" opacity="0.3" />
              </pattern>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="800" height="500" fill="url(#grid)" />

            {/* Connections */}
            {connections.map((conn, i) => {
              const from = getNode(conn.from)
              const to = getNode(conn.to)
              if (!from || !to) return null
              const isVisible = animatedNodes.includes(conn.from) && animatedNodes.includes(conn.to)
              return (
                <g key={i}>
                  <line
                    x1={from.x} y1={from.y}
                    x2={to.x} y2={to.y}
                    stroke="#1e293b"
                    strokeWidth="1"
                    opacity={isVisible ? 0.6 : 0}
                    style={{ transition: 'opacity 0.5s' }}
                  />
                  {/* Animated packet */}
                  {isVisible && (
                    <circle r="2" fill="#00ff41" opacity="0.8">
                      <animateMotion
                        dur={`${2 + Math.random() * 3}s`}
                        repeatCount="indefinite"
                        path={`M${from.x},${from.y} L${to.x},${to.y}`}
                      />
                    </circle>
                  )}
                </g>
              )
            })}

            {/* Nodes */}
            {networkNodes.map((node) => {
              const config = typeConfig[node.type]
              const isVisible = animatedNodes.includes(node.id)
              const isSelected = selectedNode === node.id
              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedNode(isSelected ? null : node.id)}
                  className="cursor-pointer"
                  opacity={isVisible ? 1 : 0}
                  style={{ transition: 'opacity 0.5s' }}
                >
                  {/* Pulse ring */}
                  <circle cx={node.x} cy={node.y} r={config.size + 8} fill="none" stroke={config.color} strokeWidth="1" opacity="0.2">
                    <animate attributeName="r" from={config.size + 4} to={config.size + 16} dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.3" to="0" dur="2s" repeatCount="indefinite" />
                  </circle>

                  {/* Selection ring */}
                  {isSelected && (
                    <circle cx={node.x} cy={node.y} r={config.size + 4} fill="none" stroke={config.color} strokeWidth="2" opacity="0.8" strokeDasharray="4 4">
                      <animateTransform attributeName="transform" type="rotate" from={`0 ${node.x} ${node.y}`} to={`360 ${node.x} ${node.y}`} dur="10s" repeatCount="indefinite" />
                    </circle>
                  )}

                  {/* Node circle */}
                  <circle
                    cx={node.x} cy={node.y} r={config.size / 2}
                    fill="#0a0e17"
                    stroke={config.color}
                    strokeWidth="2"
                    filter="url(#glow)"
                  />
                  
                  {/* Inner dot */}
                  <circle cx={node.x} cy={node.y} r={4} fill={config.color} opacity="0.8" />

                  {/* Status indicator */}
                  <circle cx={node.x + config.size / 2 - 2} cy={node.y - config.size / 2 + 2} r="3" fill={statusColors[node.status]} />

                  {/* Label */}
                  <text x={node.x} y={node.y + config.size / 2 + 14} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="'JetBrains Mono', monospace">
                    {node.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </motion.div>

        {/* Details Panel */}
        <motion.div variants={itemVariants} className="space-y-4">
          {/* Legend */}
          <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Legend</h3>
            <div className="space-y-2">
              {Object.entries(typeConfig).map(([key, config]) => (
                <div key={key} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: config.color }} />
                  <span className="text-xs font-mono text-slate-400">{config.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Node Details */}
          {selected ? (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${typeConfig[selected.type].color}15` }}>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: typeConfig[selected.type].color }} />
                </div>
                <div>
                  <p className="text-sm font-mono font-semibold text-white">{selected.label}</p>
                  <p className="text-[10px] font-mono text-slate-500">{typeConfig[selected.type].label}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-[10px] font-mono text-slate-600">STATUS</span>
                  <span className="text-[10px] font-mono" style={{ color: statusColors[selected.status] }}>{selected.status.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] font-mono text-slate-600">TYPE</span>
                  <span className="text-[10px] font-mono text-slate-400">{selected.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] font-mono text-slate-600">CONNECTIONS</span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {connections.filter(c => c.from === selected.id || c.to === selected.id).length}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4">
              <p className="text-xs text-slate-500 text-center font-mono">Click a node to view details</p>
            </div>
          )}

          {/* Stats */}
          <div className="rounded-xl border border-[#1e293b] bg-[#111827]/80 p-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Network Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-slate-500">Total Nodes</span>
                <span className="text-xs font-mono text-[#00ff41]">{networkNodes.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-slate-500">Active Links</span>
                <span className="text-xs font-mono text-[#00e5ff]">{connections.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-slate-500">Warnings</span>
                <span className="text-xs font-mono text-[#ffd600]">{networkNodes.filter(n => n.status === 'warning').length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-slate-500">Suspicious</span>
                <span className="text-xs font-mono text-[#ff073a]">{networkNodes.filter(n => n.status === 'suspicious').length}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
