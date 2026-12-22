// ============================================
// VINIT SINGH — PERSONAL DATA
// Civil Engineer turned Code Architect
// ============================================

export const PERSONAL = {
  name: 'Vinit Singh',
  title: 'Code Architect',
  tagline: 'Building bridges between concrete & code',
  location: 'Indore, Madhya Pradesh, India',
  education: {
    degree: 'B.Tech Civil Engineering',
    institute: 'Institute of Engineering & Technology, DAVV',
    period: '2020 — 2024',
    cgpa: '8.9/10.0',
    highlights: [
      'Specialization: Structural Analysis, Construction Management, Surveying',
      'Final Year Project: "Seismic Analysis of RC Frames using SAP2000"',
      'Dean\'s List: 6/8 semesters',
      'GATE 2024 Qualified (Civil Engineering)',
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
    short: 'B.Tech Civil \'24 @ IET DAVV • Structures by day, systems by night • Building bridges between concrete & code',
    medium: `I'm a Civil Engineer turned Code Architect. My journey from calculating bending moments to designing distributed systems isn't a pivot — it's a continuation. The principles are identical: load distribution becomes request routing, structural integrity becomes fault tolerance, safety factors become redundancy.

Over 90 days, I built 4 production systems: STHAPATI (HFT engine, 1.2M ops/sec), NIRMAN (Git-native CI/CD), MARG (planet-scale routing), SETU (local-first collaboration). All zero-backend. All open source.`,
    long: `## The Bridge Between Two Worlds

**Civil Engineering taught me:** Every structure carries load. Every joint transfers force. Every foundation distributes weight. Failure isn't an option — people live in what you build.

**Software Engineering taught me:** Every system carries traffic. Every service transfers data. Every database distributes queries. Failure isn't an option — people trust what you build.

The vocabulary changed. The principles didn't.

### The 90-Day Sprint

**Days 1–22: STHAPATI (स्थापति — Master Builder)** — Sub-millisecond order matching engine. C++17 lock-free ring buffers, custom allocators, 12+ exchange WebSocket feeds, real-time arbitrage, WebGL charts at 60fps with 100K points.

**Days 23–45: NIRMAN (निर्माण — Construction)** — Git-native CI/CD platform. Go DAG scheduler, BuildKit rootless builds, NATS JetStream events, progressive delivery (canary/blue-green), 50+ worker pool (K8s + spot), 87% cache hit rate.

**Days 46–65: MARG (मार्ग — The Path)** — Graph algorithms for logistics. 800M node planet graph, contraction hierarchies + ALT landmarks, <0.5ms P2P, GPU-accelerated ALNS for 10K-stop VRP in 30s, WebGPU route visualization.

**Days 66–90: SETU (सेतु — The Bridge)** — Real-time collaboration on CRDTs. Yjs + ProseMirror + Monaco + Canvas, WebRTC mesh (<5ms LAN), IndexedDB offline, permission-aware CRDTs, 48KB bundle.

### Philosophy

**Load Paths Matter** — In structures, forces follow the stiffest path. In systems, requests follow the fastest path. Design both intentionally.

**Redundancy Isn't Waste** — A bridge has multiple load paths. A system has multiple replicas. Both survive single points of failure.

**Foundations First** — You don't design the facade before the footings. You don't write the UI before the data model.

**Factor of Safety** — Civil uses 1.5–3.0. Software uses retries, timeouts, circuit breakers. Same concept, different math.

**Inspection Required** — Structures get inspected. Systems get monitored. Both need observability built in, not bolted on.`,
  },
  skills: {
    languages: [
      { name: 'C / C++', level: 95, years: 3, projects: ['MARG', 'STHAPATI'] },
      { name: 'Python', level: 90, years: 4, projects: ['NIRMAN', 'MARG'] },
      { name: 'Java', level: 90, years: 3, projects: ['STHAPATI', 'SETU'] },
      { name: 'TypeScript', level: 95, years: 4, projects: ['All four'] },
      { name: 'Go', level: 85, years: 2, projects: ['NIRMAN'] },
      { name: 'Rust', level: 80, years: 2, projects: ['MARG', 'SETU'] },
      { name: 'JavaScript', level: 95, years: 5, projects: ['All four'] },
      { name: 'SQL', level: 85, years: 4, projects: ['All four'] },
    ],
    frontend: [
      { name: 'Next.js 15 / React 19', level: 95, projects: ['All four'] },
      { name: 'Tailwind CSS', level: 95, projects: ['All four'] },
      { name: 'Framer Motion', level: 90, projects: ['All four'] },
      { name: 'Three.js / R3F', level: 85, projects: ['Portfolio', 'MARG'] },
      { name: 'WebGPU / WGSL', level: 85, projects: ['MARG', 'STHAPATI'] },
      { name: 'WebGL / Canvas', level: 90, projects: ['STHAPATI', 'SETU'] },
      { name: 'Monaco Editor', level: 90, projects: ['SETU', 'NIRMAN'] },
      { name: 'ProseMirror', level: 85, projects: ['SETU'] },
    ],
    backend: [
      { name: 'Spring Boot 3', level: 90, projects: ['STHAPATI', 'SETU'] },
      { name: 'FastAPI', level: 90, projects: ['MARG', 'NIRMAN'] },
      { name: 'Node.js', level: 90, projects: ['All four'] },
      { name: 'gRPC / Protobuf', level: 85, projects: ['All four'] },
      { name: 'GraphQL', level: 85, projects: ['STHAPATI', 'NIRMAN'] },
      { name: 'WebSockets', level: 90, projects: ['STHAPATI', 'SETU'] },
      { name: 'WebRTC', level: 85, projects: ['SETU', 'MARG'] },
      { name: 'NATS JetStream', level: 80, projects: ['NIRMAN'] },
    ],
    infrastructure: [
      { name: 'Docker / BuildKit', level: 90, projects: ['NIRMAN', 'All four'] },
      { name: 'Kubernetes', level: 85, projects: ['NIRMAN', 'STHAPATI'] },
      { name: 'PostgreSQL / TimescaleDB', level: 85, projects: ['All four'] },
      { name: 'Redis Cluster', level: 85, projects: ['STHAPATI', 'NIRMAN'] },
      { name: 'Apache Kafka', level: 80, projects: ['STHAPATI'] },
      { name: 'Prometheus / Grafana', level: 85, projects: ['All four'] },
      { name: 'OpenTelemetry / Jaeger', level: 80, projects: ['STHAPATI', 'NIRMAN'] },
      { name: 'Linux / eBPF', level: 75, projects: ['STHAPATI', 'NIRMAN'] },
    ],
    algorithms: [
      { name: 'Graph Algorithms (CH, ALT, A*)', level: 95, projects: ['MARG'] },
      { name: 'Lock-free Programming', level: 90, projects: ['STHAPATI'] },
      { name: 'CRDTs / Conflict-free Replication', level: 90, projects: ['SETU'] },
      { name: 'VRP / TSP / Optimization', level: 90, projects: ['MARG'] },
      { name: 'GPU Computing (CUDA / WebGPU)', level: 85, projects: ['MARG', 'STHAPATI'] },
      { name: 'Distributed Systems', level: 90, projects: ['All four'] },
      { name: 'Compiler / WASM', level: 80, projects: ['NIRMAN', 'SETU'] },
      { name: 'Networking (epoll, io_uring)', level: 85, projects: ['STHAPATI', 'NIRMAN'] },
    ],
  },
  achievements: [
    { title: 'Google DevFest 2024 Best Student Project', project: 'NeuroMesh', year: 2024 },
    { title: 'React Conf 2024 Demo Day Winner', project: 'Chronicle', year: 2024 },
    { title: 'SIGGRAPH 2024 Real-Time Live!', project: 'VoxelFlow', year: 2024 },
    { title: 'GATE 2024 Qualified (Civil Engineering)', project: 'Academic', year: 2024 },
    { title: 'Dean\'s List (6/8 Semesters)', project: 'Academic', year: '2020-2024' },
    { title: '200+ Open Source PRs Merged', project: 'Yjs, Monaco, WebGPU Samples, Vite', year: '2022-2024' },
  ],
  funFacts: [
    'First code at 14: C program to calculate beam deflection for dad\'s site visits',
    'Powered by 3+ cups of Indori chai daily ☕',
    'Indore native — cleanest city in India 7 years running 🏆',
    'Graduated 2024 — bridging civil intuition with code architecture',
    'Dream: Build a browser-based structural analysis engine',
  ],
} as const;