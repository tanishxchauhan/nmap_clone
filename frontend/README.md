# 🛡️ NmapClone — Network Reconnaissance Suite

A modern, feature-rich network reconnaissance tool built with React + Vite. This project provides a stunning cybersecurity-themed UI for network scanning, vulnerability detection, OS fingerprinting, and more.

![NmapClone](https://img.shields.io/badge/NmapClone-v7.95--beta-00ff41?style=for-the-badge&logo=react&logoColor=white&labelColor=0a0e17)
![React](https://img.shields.io/badge/React-19-00e5ff?style=for-the-badge&logo=react&logoColor=white&labelColor=0a0e17)
![Vite](https://img.shields.io/badge/Vite-6-b829e3?style=for-the-badge&logo=vite&logoColor=white&labelColor=0a0e17)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4-00e5ff?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=0a0e17)

## ✨ Features

### 📊 Command Center Dashboard
- Real-time animated statistics (hosts, ports, vulnerabilities)
- Live activity feed with color-coded log entries
- Interactive radar widget with animated sweep
- Quick action shortcuts
- Threat distribution visualization
- Top open ports overview

### 🎯 Scan Target
- Multiple scan techniques (SYN, TCP, UDP, FIN, Xmas, Null, ACK, Ping)
- Configurable port ranges with presets
- Timing templates (T0-T5)
- Advanced options (OS detection, service detection, script scanning)
- Real-time command preview with copy
- Live scan output terminal
- Scan presets for quick operations

### 📋 Scan Results
- Expandable host cards with detailed port tables
- Port state indicators (open/filtered/closed)
- Service version detection display
- Host metadata (MAC, vendor, OS, latency)
- Filter by port state
- Export and copy functionality

### 🗺️ Network Topology Map
- SVG-based interactive network visualization
- Animated packet flow between nodes
- Node selection with detailed info panel
- Zoom controls
- Color-coded node types (router, server, client, IoT, etc.)
- Status indicators (up, warning, suspicious)
- Network statistics

### 🔍 Port Analysis
- Comprehensive port database with 28+ common ports
- Sortable & filterable table
- Risk level indicators (Critical/High/Medium/Low)
- Port state distribution visualization bar
- Search by port number, service, or description

### 🛡️ Vulnerability Scanner
- CVE detection with real vulnerability data
- CVSS score visualization
- Severity filtering (Critical/High/Medium/Low/Info)
- Expandable vulnerability cards with descriptions, solutions, and references
- Overall security score meter
- Scan progress animation

### 💻 OS Detection
- OS fingerprinting with confidence rings
- OS family distribution overview
- TCP/IP fingerprint display
- CPE identifiers
- Uptime and TCP sequence analysis
- Device type classification

### 📜 Scan History
- Complete scan log with status tracking
- Search and filter by status
- Detailed scan info panel
- Command replay and rescan options
- Export support

### 🖥️ Interactive Terminal
- Fully functional command-line interface
- Simulated nmap commands with realistic output
- Command history (arrow keys)
- Built-in commands: nmap, ping, traceroute, ifconfig, whoami, etc.
- Color-coded output (green=open, yellow=filtered, red=closed)
- Quick command buttons
- Kali Linux-styled prompt

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/nmap-clone.git

# Navigate to frontend
cd nmap-clone/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI Framework |
| **Vite 6** | Build Tool & Dev Server |
| **Tailwind CSS 4** | Utility-first CSS |
| **Framer Motion** | Animations & Transitions |
| **React Router 7** | Client-side Routing |
| **Lucide React** | Icon Library |

## 🎨 Design

- **Theme**: Dark cybersecurity/hacking aesthetic
- **Colors**: Neon green (#00ff41), cyan (#00e5ff), purple (#b829e3), red (#ff073a)
- **Typography**: JetBrains Mono (code), Orbitron (display), Inter (body)
- **Effects**: Scanlines, glowing borders, radar animations, matrix-style backgrounds
- **Responsive**: Fully responsive with collapsible sidebar

## 📁 Project Structure

```
frontend/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── Layout.jsx         # Main layout with sidebar nav
│   ├── pages/
│   │   ├── Dashboard.jsx      # Command center
│   │   ├── Scanner.jsx        # Scan configuration
│   │   ├── Results.jsx        # Scan results display
│   │   ├── NetworkMap.jsx     # Network topology
│   │   ├── PortAnalysis.jsx   # Port database
│   │   ├── VulnScanner.jsx    # Vulnerability scanner
│   │   ├── OSDetection.jsx    # OS fingerprinting
│   │   ├── History.jsx        # Scan history
│   │   └── Terminal.jsx       # Interactive terminal
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## ⚠️ Disclaimer

This is a **frontend-only** educational project designed to demonstrate modern web development techniques. It simulates network scanning functionality and does not perform actual network reconnaissance. For real network scanning, use [Nmap](https://nmap.org/).

## 📄 License

MIT License — feel free to use this project for learning and portfolios.

---

<p align="center">
  <strong>Built with 💚 by the cybersecurity community</strong>
</p>
