// ============================================
// VINIT SINGH — PERSONAL DATA
// ============================================

export const PERSONAL = {
  name: 'Vinit Singh',
  title: 'Creative Engineer',
  tagline: 'Building systems that push browser limits',
  location: 'Indore, Madhya Pradesh, India',
  education: {
    degree: 'B.Tech Computer Science & Engineering',
    institute: 'Institute of Engineering & Technology, DAVV',
    period: '2021 — 2025',
    cgpa: '9.2/10.0',
    highlights: [
      'Specialization: Distributed Systems, Computer Graphics, Compiler Design',
      'Final Year Project: NeuroMesh — Distributed LLM Inference in Browser (WebGPU + WebRTC)',
      'Dean\'s List: All 8 semesters',
      'ACM ICPC Regional Qualifier 2023',
    ],
  },
  contact: {
    email: 'vinitsingh7477@gmail.com',
    phone: '+91 8629981844',
    github: 'https://github.com/iamvxnit',
    linkedin: 'https://linkedin.com/in/iamvxnit',
    twitter: 'https://twitter.com/iamvxnit',
    instagram: 'https://instagram.com/iamvxnit',
    portfolio: 'https://vinit.dev',
  },
  social: {
    github: 'iamvxnit',
    linkedin: 'iamvxnit',
    twitter: 'iamvxnit',
    instagram: 'iamvxnit',
  },
  bio: {
    short: 'B.Tech CSE \'25 @ IET DAVV • Building browser-native systems that shouldn\'t exist',
    medium: `I'm a Creative Engineer and final-year B.Tech student from IET DAVV, Indore. My obsession: pushing the browser beyond what anyone thinks possible. It started with a simple question: "Why do we need native apps for everything?" The answer led me down a rabbit hole — WebGPU for compute, WebRTC for P2P, WebCodecs for media, WASM for native performance, CRDTs for conflict-free sync. The web platform has quietly become the most capable runtime in existence.

Over 90 days, I built 4 production systems: APEX (HFT engine, 1.2M ops/sec), NEXUS (Git-native CI/CD), ROUTEX (planet-scale routing), SYNCHRO (local-first collaboration). All zero-backend. All open source.`,
    long: `## The 90-Day Sprint

**Days 1–22: APEX** — Sub-millisecond order matching engine. C++17 lock-free ring buffers, custom allocators, 12+ exchange WebSocket feeds, real-time arbitrage, WebGL charts at 60fps with 100K points.

**Days 23–45: NEXUS** — Git-native CI/CD platform. Go DAG scheduler, BuildKit rootless builds, NATS JetStream events, progressive delivery (canary/blue-green), 50+ worker pool (K8s + spot), 87% cache hit rate.

**Days 46–65: ROUTEX** — Graph algorithms for logistics. 800M node planet graph, contraction hierarchies + ALT landmarks, <0.5ms P2P, GPU-accelerated ALNS for 10K-stop VRP in 30s, WebGPU route visualization.

**Days 66–90: SYNCHRO** — Real-time collaboration on CRDTs. Yjs + ProseMirror + Monaco + Canvas, WebRTC mesh (<5ms LAN), IndexedDB offline, permission-aware CRDTs, 48KB bundle.

## Philosophy

**Browser-First** — The browser is the most capable cross-platform runtime. WebGPU, WebRTC, WebCodecs, WASM — I push them to their limits.

**Local-First & Sovereign** — Software should work offline, sync P2P, and never require a central server. CRDTs + WebRTC = true ownership.

**Production Quality** — Not demos. Real systems with <1% overhead, 99.9% uptime, comprehensive testing, zero-dependency deploys.

**Learn by Building** — The best way to understand a platform is to build something that shouldn't be possible on it. Then ship it.

**Community Over Competition** — Open source everything. Share knowledge. Lift others. The web wins when we build together.

**Craft & Delight** — Performance is a feature. Accessibility is non-negotiable. Details matter — micro-interactions, error states, loading sequences.`,
  },
  skills: {
    languages: [
      { name: 'C / C++', level: 95, years: 4, projects: ['ROUTEX', 'APEX'] },
      { name: 'Python', level: 90, years: 4, projects: ['NEXUS', 'ROUTEX'] },
      { name: 'Java', level: 90, years: 3, projects: ['APEX', 'SYNCHRO'] },
      { name: 'TypeScript', level: 95, years: 4, projects: ['All four'] },
      { name: 'Go', level: 85, years: 2, projects: ['NEXUS'] },
      { name: 'Rust', level: 80, years: 2, projects: ['ROUTEX', 'SYNCHRO'] },
      { name: 'JavaScript', level: 95, years: 5, projects: ['All four'] },
      { name: 'SQL', level: 85, years: 4, projects: ['All four'] },
    ],
    frontend: [
      { name: 'Next.js 15 / React 19', level: 95, projects: ['All four'] },
      { name: 'Tailwind CSS', level: 95, projects: ['All four'] },
      { name: 'Framer Motion', level: 90, projects: ['All four'] },
      { name: 'Three.js / R3F', level: 85, projects: ['Portfolio', 'ROUTEX'] },
      { name: 'WebGPU / WGSL', level: 85, projects: ['ROUTEX', 'APEX'] },
      { name: 'WebGL / Canvas', level: 90, projects: ['APEX', 'SYNCHRO'] },
      { name: 'Monaco Editor', level: 90, projects: ['SYNCHRO', 'NEXUS'] },
      { name: 'ProseMirror', level: 85, projects: ['SYNCHRO'] },
    ],
    backend: [
      { name: 'Spring Boot 3', level: 90, projects: ['APEX', 'SYNCHRO'] },
      { name: 'FastAPI', level: 90, projects: ['ROUTEX', 'NEXUS'] },
      { name: 'Node.js', level: 90, projects: ['All four'] },
      { name: 'gRPC / Protobuf', level: 85, projects: ['All four'] },
      { name: 'GraphQL', level: 85, projects: ['APEX', 'NEXUS'] },
      { name: 'WebSockets', level: 90, projects: ['APEX', 'SYNCHRO'] },
      { name: 'WebRTC', level: 85, projects: ['SYNCHRO', 'ROUTEX'] },
      { name: 'NATS JetStream', level: 80, projects: ['NEXUS'] },
    ],
    infrastructure: [
      { name: 'Docker / BuildKit', level: 90, projects: ['NEXUS', 'All four'] },
      { name: 'Kubernetes', level: 85, projects: ['NEXUS', 'APEX'] },
      { name: 'PostgreSQL / TimescaleDB', level: 85, projects: ['All four'] },
      { name: 'Redis Cluster', level: 85, projects: ['APEX', 'NEXUS'] },
      { name: 'Apache Kafka', level: 80, projects: ['APEX'] },
      { name: 'Prometheus / Grafana', level: 85, projects: ['All four'] },
      { name: 'OpenTelemetry / Jaeger', level: 80, projects: ['APEX', 'NEXUS'] },
      { name: 'Linux / eBPF', level: 75, projects: ['APEX', 'NEXUS'] },
    ],
    algorithms: [
      { name: 'Graph Algorithms (CH, ALT, A*)', level: 95, projects: ['ROUTEX'] },
      { name: 'Lock-free Programming', level: 90, projects: ['APEX'] },
      { name: 'CRDTs / Conflict-free Replication', level: 90, projects: ['SYNCHRO'] },
      { name: 'VRP / TSP / Optimization', level: 90, projects: ['ROUTEX'] },
      { name: 'GPU Computing (CUDA / WebGPU)', level: 85, projects: ['ROUTEX', 'APEX'] },
      { name: 'Distributed Systems', level: 90, projects: ['All four'] },
      { name: 'Compiler / WASM', level: 80, projects: ['NEXUS', 'SYNCHRO'] },
      { name: 'Networking (epoll, io_uring)', level: 85, projects: ['APEX', 'NEXUS'] },
    ],
  },
  achievements: [
    { title: 'Google DevFest 2024 Best Student Project', project: 'NeuroMesh', year: 2024 },
    { title: 'React Conf 2024 Demo Day Winner', project: 'Chronicle', year: 2024 },
    { title: 'SIGGRAPH 2024 Real-Time Live!', project: 'VoxelFlow', year: 2024 },
    { title: 'ACM ICPC Regional Qualifier', project: 'Competitive Programming', year: 2023 },
    { title: 'Dean\'s List (All 8 Semesters)', project: 'Academic', year: '2021-2025' },
    { title: '200+ Open Source PRs Merged', project: 'Yjs, Monaco, WebGPU Samples, Vite', year: '2023-2025' },
  ],
  funFacts: [
    'First code at 13: Python script to automate math homework',
    'Powered by 3+ cups of Indori filter coffee daily ☕',
    'Indore native — cleanest city in India 7 years running 🏆',
    'Graduating 2025 — open to full-time roles worldwide 🌍',
    'Dream: Build a browser-based OS that replaces native apps',
  ],
} as const;