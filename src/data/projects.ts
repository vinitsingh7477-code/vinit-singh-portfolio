// ============================================
// VINIT SINGH — PROJECTS DATA
// Civil Engineer turned Code Architect
// The Bridge Between Concrete & Code
// ============================================

export interface ProjectColor {
  primary: string
  secondary: string
  gradient: string
  glow: string
  dark: string
}

export interface ProjectTechStack {
  core: string[]
  frontend: string[]
  backend: string[]
  infrastructure: string[]
  libraries?: string[]
  databases: string[]
  monitoring: string[]
}

export interface SkillDemonstrated {
  skill: string
  project: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
}

export interface Project {
  id: string
  name: string
  tagline: string
  subtitle: string
  period: string
  category: string
  description: string
  longDescription: string
  videoSrc: string
  videoPoster: string
  liveUrl: string
  githubUrl: string
  docsUrl: string
  featured: boolean
  status: string
  metrics: Record<string, string>
  architecture: string
  techStack: ProjectTechStack
  skillsDemonstrated: SkillDemonstrated[]
  challenges: string[]
  learnings: string[]
  pros: string[]
  useCases: string[]
  icon: string
  color: ProjectColor
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'setu',
    name: 'SETU',
    tagline: 'Real-time Collaborative Code Bridge',
    subtitle: 'सेतु — The Bridge',
    period: 'Days 66–90',
    category: 'Real-Time Collaboration',
    description: 'A local-first real-time collaboration engine powering simultaneous editing, presence, and permissions. Built on Yjs CRDTs with WebRTC mesh — zero server required for sync. Works offline, merges on reconnect. 48KB gzipped.',
    longDescription: `
SETU (सेतु — Sanskrit for "bridge") connects developers across distance and time. It implements a unified CRDT layer that powers:

• **Rich Text** (ProseMirror + y-prosemirror) — Google Docs-like editing
• **Code** (Monaco + y-monaco) — VS Code Live Share without servers
• **Whiteboard** (Canvas + y-canvas) — Figma-style multiplayer drawing
• **Tables/Sheets** (Custom + y-array/y-map) — Airtable-style grids

The sync layer uses WebRTC mesh for P2P (LAN = <5ms, WAN = <50ms) with WebSocket relay fallback. Offline-first via IndexedDB — edits queue locally, sync on reconnect. Permissions are CRDT-aware (role-based + document-scoped). Activity history is an append-only log with time-travel replay.

All of this runs in-browser — no backend required for sync. Optional backend provides auth, persistence, and search indexing.
    `.trim(),
    videoSrc: '/videos/setu-demo.mp4',
    videoPoster: '/images/setu-poster.jpg',
    liveUrl: 'https://setu.vinit.dev',
    githubUrl: 'https://github.com/iamvxnit/setu',
    docsUrl: 'https://docs.setu.vinit.dev',
    featured: true,
    status: 'Production',
    metrics: {
      'Sync Latency (LAN)': '<5ms',
      'Sync Latency (WAN)': '<50ms',
      'Concurrent Users': '200+/doc',
      'Offline Support': 'Full',
      'Bundle Size': '48KB gzipped',
    },
    architecture: `
┌─────────────────────────────────────────────────────────────┐
│                        SETU ARCHITECTURE                      │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                      EDITOR LAYER                         │ │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐        │ │
│  │  │ Prose   │ │ Monaco  │ │ Canvas  │ │ Custom  │        │ │
│  │  │ Mirror  │ │ (Code)  │ │ (Draw)  │ │ (Tables)│        │ │
│  │  └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘        │ │
│  └───────┼───────────┼───────────┼───────────┼──────────────┘ │
│          │           │           │           │                │
│  ┌───────┴───────────┴───────────┴───────────┴────────────┐  │
│  │                    CRDT BINDINGS                         │  │
│  │  y-prosemirror  •  y-monaco  •  y-canvas  •  y-custom   │  │
│  └───────────────────────────┬─────────────────────────────┘  │
│                              │                                 │
│  ┌───────────────────────────┴─────────────────────────────┐  │
│  │                      YJS DOC (CRDT)                       │  │
│  │  • Y.Text (rich text)    • Y.Map (objects)               │  │
│  │  • Y.Array (lists)       • Y.Xml (XML/HTML)              │  │
│  │  • Custom types (presence, cursors, selections)          │  │
│  └───────────────────────────┬─────────────────────────────┘  │
│                              │                                 │
│         ┌────────────────────┼────────────────────┐           │
│         ▼                    ▼                    ▼           │
│  ┌─────────────┐     ┌─────────────┐     ┌─────────────┐    │
│  │ WebRTC Mesh │     │ WebSocket   │     │ IndexedDB   │    │
│  │ (P2P)       │     │ Relay       │     │ (Offline)   │    │
│  │ • <5ms LAN  │     │ • Fallback  │     │ • Queue     │    │
│  │ • <50ms WAN │     │ • Signaling │     │ • Persist   │    │
│  │ • DTLS enc  │     │ • Auth      │     │ • Sync on   │    │
│  └─────────────┘     └─────────────┘     └─────────────┘    │
│         │                    │                    │           │
│         └────────────────────┼────────────────────┘           │
│                              ▼                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │                    OPTIONAL BACKEND                       │  │
│  │  • Auth (OIDC/JWT)    • Persistence (PostgreSQL)        │  │
│  │  • Search (Meilisearch)  • Webhooks  • Analytics        │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
    `.trim(),
    techStack: {
      core: ['TypeScript', 'Java 21', 'Rust', 'WebAssembly'],
      frontend: ['Next.js 15', 'React 19', 'ProseMirror', 'Monaco Editor', 'Canvas API', 'Yjs'],
      backend: ['WebRTC', 'WebSocket', 'gRPC', 'Spring Boot 3', 'PostgreSQL', 'Meilisearch'],
      infrastructure: ['Docker', 'Kubernetes', 'Cloudflare Workers', 'IndexedDB', 'OPFS'],
      libraries: ['Yjs', 'y-prosemirror', 'y-monaco', 'y-websocket', 'y-webrtc', 'y-indexeddb'],
      databases: ['PostgreSQL 16', 'IndexedDB', 'OPFS (Origin Private File System)'],
      monitoring: ['Custom CRDT metrics', 'WebRTC stats', 'Performance Observer'],
    },
    skillsDemonstrated: [
      { skill: 'Java', project: 'STHAPATI, SETU', level: 'Expert' },
      { skill: 'TypeScript', project: 'All four', level: 'Expert' },
      { skill: 'Next.js / React', project: 'All four', level: 'Expert' },
      { skill: 'HTML / CSS', project: 'All four', level: 'Expert' },
      { skill: 'OOP', project: 'STHAPATI, SETU', level: 'Expert' },
      { skill: 'DBMS / SQL', project: 'All four', level: 'Advanced' },
      { skill: 'System Design', project: 'All four', level: 'Expert' },
      { skill: 'Networking', project: 'NIRMAN, SETU', level: 'Advanced' },
      { skill: 'API Design', project: 'All four', level: 'Expert' },
    ],
    challenges: [
      'CRDT binding for Monaco Editor — operational transform vs. CRDT impedance mismatch',
      'WebRTC mesh scaling >20 peers — hybrid mesh/relay with dynamic topology',
      'Offline-first with IndexedDB — OPFS for large blobs, conflict-free merge',
      'Permission model on CRDTs — role-based + document-scoped without central auth',
      'Time-travel replay — deterministic reconstruction from append-only log',
    ],
    learnings: [
      'CRDTs are the right abstraction — OT is dead for new systems',
      'WebRTC mesh + relay = best of both worlds (P2P speed, WAN reliability)',
      'Yjs ecosystem > building custom CRDTs — 5 years of production hardening',
      'Monaco + Yjs = VS Code Live Share in 2KB (gzipped) — no Electron needed',
      'Local-first changes everything — users own data, server is optional',
    ],
    pros: [
      'Zero-server sync — works P2P, no backend required',
      'Multi-editor — text, code, draw, tables from one CRDT',
      'True offline — edit for weeks, merge on reconnect',
      'Permission-aware CRDTs — fine-grained without central coordination',
      'Tiny bundle — 48KB gzipped for full collaboration suite',
    ],
    useCases: [
      'Collaborative docs (Notion/Google Docs alternative)',
      'Pair programming / code review (Live Share alternative)',
      'Design collaboration (Figma-style whiteboard)',
      'Requirements/wiki editing (Confluence alternative)',
      'Education — real-time classroom collaboration',
    ],
    icon: '🌉',
    color: {
      primary: '#4aa686',
      secondary: '#388a6d',
      gradient: 'linear-gradient(135deg, #4aa686, #f5a61a)',
      glow: 'rgba(74, 166, 134, 0.4)',
      dark: '#1a3a2e',
    },
  },
  {
    id: 'nirman',
    name: 'NIRMAN',
    tagline: 'Git-Native CI/CD Foundation',
    subtitle: 'निर्माण — The Construction',
    period: 'Days 23–45',
    category: 'DevOps / Platform Engineering',
    description: 'A self-hosted CI/CD platform that treats Git as the source of truth. Native GitHub/GitLab/Bitbucket integration, Docker/BuildKit builds, custom worker pools, deployment pipelines with progressive delivery — all configured via code (YAML + CUE).',
    longDescription: `
NIRMAN (निर्माण — Sanskrit for "construction/building") reimagines CI/CD as a Git-native, container-first platform. Every pipeline, environment, and secret is defined in the repository itself — no dashboard click-ops. It uses BuildKit for parallel, cached Docker builds, supports custom worker pools (K8s, VMs, bare metal, spot instances), and implements progressive delivery (canary, blue-green, feature flags) with automated rollback on SLO violation.

The scheduler is a custom DAG executor written in Go with pluggable backends. It supports matrix builds, dynamic parallelism, artifact passing via content-addressable storage (CAS), and cross-repo trigger chains. GitHub App integration provides real-time PR checks, deploy previews, and merge queue automation.
    `.trim(),
    videoSrc: '/videos/nirman-demo.mp4',
    videoPoster: '/images/nirman-poster.jpg',
    liveUrl: 'https://nirman.vinit.dev',
    githubUrl: 'https://github.com/iamvxnit/nirman',
    docsUrl: 'https://docs.nirman.vinit.dev',
    featured: true,
    status: 'Production',
    metrics: {
      'Build Throughput': '2,000+ builds/day',
      'Avg Build Time': '3m 42s (cached: 42s)',
      'Worker Pool': '50+ (K8s + spot)',
      'Cache Hit Rate': '87%',
      'Deploy Success': '99.2%',
      'Rollback Time': '<30s',
    },
    architecture: `
┌─────────────────────────────────────────────────────────────┐
│                       NIRMAN ARCHITECTURE                     │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │  GitHub     │  │  GitLab     │  │  Bitbucket  │          │
│  │  (App)      │  │  (Webhook)  │  │  (Webhook)  │          │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘          │
│         │                │                │                 │
│         └────────────────┼────────────────┘                 │
│                          ▼                                   │
│              ┌─────────────────────┐                         │
│              │   Event Ingestion   │                         │
│              │  (NATS JetStream)   │                         │
│              └──────────┬──────────┘                         │
│                         │                                    │
│              ┌──────────┴──────────┐                         │
│              │   Pipeline Scheduler │  (Go DAG Executor)    │
│              │  • DAG resolution    │                         │
│              │  • Matrix expansion  │                         │
│              │  • Resource matching │                         │
│              └──────────┬──────────┘                         │
│                         │                                    │
│        ┌────────────────┼────────────────┐                  │
│        ▼                ▼                ▼                  │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐              │
│  │  K8s     │    │  VM      │    │  Bare    │              │
│  │  Workers │    │  Workers │    │  Metal   │              │
│  │  (Pods)  │    │  (QEMU)  │    │  (ssh)   │              │
│  └────┬─────┘    └────┬─────┘    └────┬─────┘              │
│       │               │               │                      │
│       └───────────────┼───────────────┘                      │
│                       ▼                                      │
│          ┌─────────────────────┐                             │
│          │  BuildKit Daemon    │  (rootless, cached)         │
│          │  • Parallel layers  │                             │
│          │  • Export to CAS    │                             │
│          │  • SBOM generation  │                             │
│          └──────────┬──────────┘                             │
│                     │                                        │
│          ┌──────────┴──────────┐                             │
│          │  Deployment Engine  │                             │
│          │  • Canary/Blue-Green│                             │
│          │  • SLO gates        │                             │
│          │  • Auto-rollback    │                             │
│          └─────────────────────┘                             │
└─────────────────────────────────────────────────────────────┘
    `.trim(),
    techStack: {
      core: ['Go 1.22', 'TypeScript', 'Python 3.11', 'CUE'],
      frontend: ['Next.js 15', 'React 19', 'Tailwind CSS', 'Monaco Editor', 'React Flow'],
      backend: ['gRPC', 'NATS JetStream', 'BuildKit', 'containerd', 'Kubernetes Client-Go'],
      infrastructure: ['Kubernetes', 'Docker', 'Helm', 'ArgoCD', 'Prometheus', 'Loki', 'Tempo'],
      libraries: ['dagger.io', 'buildkit', 'go-git', 'go-cue', 'wire', 'fx'],
      databases: ['PostgreSQL 16', 'etcd', 'Redis Cluster', 'MinIO (CAS)'],
      monitoring: ['Prometheus', 'Grafana', 'OpenTelemetry', 'Jaeger', 'Loki'],
    },
    skillsDemonstrated: [
      { skill: 'Python', project: 'NIRMAN, MARG', level: 'Advanced' },
      { skill: 'TypeScript', project: 'All four', level: 'Expert' },
      { skill: 'Next.js / React', project: 'All four', level: 'Expert' },
      { skill: 'HTML / CSS', project: 'All four', level: 'Expert' },
      { skill: 'DBMS / SQL', project: 'All four', level: 'Advanced' },
      { skill: 'System Design', project: 'All four', level: 'Expert' },
      { skill: 'Networking', project: 'NIRMAN, SETU', level: 'Advanced' },
      { skill: 'Operating Systems', project: 'NIRMAN', level: 'Advanced' },
      { skill: 'API Design', project: 'All four', level: 'Expert' },
    ],
    challenges: [
      'BuildKit integration without Docker daemon — rootless, unprivileged, multi-arch',
      'DAG scheduling with dynamic parallelism — topological sort + resource-aware bin packing',
      'Content-addressable artifact storage — deduplication across 10K+ builds',
      'GitHub App permissions model — least privilege, repo-scoped tokens, auto-rotation',
      'Progressive delivery SLO gates — real-time metric evaluation from Prometheus/Loki',
    ],
    learnings: [
      'Go\'s concurrency model (goroutines + channels) maps perfectly to DAG execution',
      'BuildKit\'s LLB (Low-Level Build) is more powerful than Dockerfile — use it directly',
      'NATS JetStream > Kafka for CI/CD event streams — lighter, embedded, ordered delivery',
      'CUE > YAML for config — validation, templating, and unification in one language',
      'Spot instances for workers = 70% cost savings with graceful preemption handling',
    ],
    pros: [
      'Git-native — pipeline lives with code, PRs test pipeline changes',
      'Self-hosted — data sovereignty, no SaaS limits, runs anywhere',
      'BuildKit caching — 87% cache hit, 5x faster incremental builds',
      'Unified worker model — K8s, VMs, bare metal, spot in one pool',
      'Progressive delivery built-in — canary, blue-green, feature flags',
    ],
    useCases: [
      'Monorepo CI/CD with 500+ daily builds',
      'Multi-cloud deployments (AWS/GCP/Azure + on-prem)',
      'Ephemeral preview environments per PR',
      'Security scanning + SBOM generation per artifact',
      'Merge queue with automated rebase + test',
    ],
    icon: '🏗️',
    color: {
      primary: '#426e9e',
      secondary: '#345680',
      gradient: 'linear-gradient(135deg, #426e9e, #4aa686)',
      glow: 'rgba(66, 110, 158, 0.4)',
      dark: '#1a2a4a',
    },
  },
  {
    id: 'marg',
    name: 'MARG',
    tagline: 'Graph-Native Route Optimization Engine',
    subtitle: 'मार्ग — The Path',
    period: 'Days 46–65',
    category: 'Logistics / Algorithms / GIS',
    description: 'A route optimization engine solving VRP (Vehicle Routing Problem), TSP, and pickup-delivery with time windows at continental scale. Custom contraction hierarchies, A* with landmark heuristics, and GPU-accelerated local search. Integrates with OSM, Mapbox, Google Maps, and custom GIS data.',
    longDescription: `
MARG (मार्ग — Sanskrit for "path/route") is a graph algorithms platform for logistics optimization. It ingests OpenStreetMap data (planet-scale: 800M+ nodes, 1.2B+ edges), builds contraction hierarchies (CH) and custom landmarks (ALT) for sub-millisecond point-to-point queries, and solves multi-vehicle routing with constraints (capacity, time windows, skills, regions, breaks) using a hybrid of:

• **Exact**: Branch-and-cut with custom separation (capacity cuts, subtour elimination)
• **Metaheuristic**: Adaptive Large Neighborhood Search (ALNS) with GPU-accelerated ruin/recreate
• **ML-guided**: Learned heuristics for initial solution construction (GNN on route graphs)

The engine handles 10,000+ stops / 500 vehicles in <30 seconds. Map rendering uses WebGPU compute shaders for real-time route visualization with traffic layers, weather overlays, and dynamic re-optimization on disruption.
    `.trim(),
    videoSrc: '/videos/marg-demo.mp4',
    videoPoster: '/images/marg-poster.jpg',
    liveUrl: 'https://marg.vinit.dev',
    githubUrl: 'https://github.com/iamvxnit/marg',
    docsUrl: 'https://docs.marg.vinit.dev',
    featured: true,
    status: 'Production',
    metrics: {
      'Graph Size': '800M nodes / 1.2B edges',
      'CH Preprocessing': '4.2h (planet)',
      'P2P Query (CH)': '<0.5ms',
      'VRP (10K stops)': '<30s',
      'Optimality Gap': '<2.3%',
      'Re-optimization': '<2s',
    },
    architecture: `
┌─────────────────────────────────────────────────────────────┐
│                       MARG ARCHITECTURE                       │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                    DATA INGESTION                          │ │
│  │  OSM PBF ▶ Parser ▶ Graph Builder ▶ Partitioner          │ │
│  │  (800M nodes, 1.2B edges)  ◀── Custom tile-based         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                          │                                    │
│          ┌───────────────┼───────────────┐                   │
│          ▼               ▼               ▼                   │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐         │
│  │ Contraction  │ │ Landmark     │ │ Transit      │         │
│  │ Hierarchies  │ │ (ALT)        │ │ Nodes        │         │
│  │ (CH)         │ │              │ │ (GTFS)       │         │
│  │ • Node order │ │ • 64 landmarks│ • Stop graph │         │
│  │ • Shortcuts  │ │ • Pre-dist   │ • Transfers  │         │
│  └──────┬───────┘ └──────┬───────┘ └──────┬───────┘         │
│         │                │                │                  │
│         └────────────────┼────────────────┘                  │
│                          ▼                                   │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                    QUERY ENGINE (C++17)                  │ │
│  │  • CH Dijkstra (P2P)     • ALT A* (P2P)                 │ │
│  │  • Isochrones (reach)    • Corridor extraction          │ │
│  │  • Profile queries (car/bike/foot/truck)                │ │
│  └─────────────────────────────────────────────────────────┘ │
│                          │                                    │
│         ┌────────────────┼────────────────┐                  │
│         ▼                ▼                ▼                  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐         │
│  │ VRP Solver   │ │ Local Search │ │ ML Heuristics│         │
│  │ (Branch-     │ │ (ALNS + GPU) │ │ (GNN + RL)   │         │
│  │  and-Cut)    │ │ • Ruin/Recreate│ │ • Init sols  │         │
│  │ • Capacity   │ │ • Simulated  │ │ • Destroy ops│         │
│  │   cuts       │ │   Annealing  │ │ • Repair ops │         │
│  └──────────────┘ └──────────────┘ └──────────────┘         │
│                          │                                    │
│          ┌───────────────┼───────────────┐                   │
│          ▼               ▼               ▼                   │
│  ┌──────────────│ ┌──────────────┐ ┌──────────────┐         │
│  │ WebGPU       │ │ Mapbox/      │ │ Real-time    │         │
│  │ Renderer     │ │ OSM/Google   │ │ Traffic/     │         │
│  │ • Route viz  │ │ Tiles        │ │ Weather      │         │
│  │ • Heatmaps   │ │ • Vector     │ │ • Incidents  │         │
│  │ • Animations │ │ • Raster     │ │ • Re-optimize│         │
│  └──────────────┘ └──────────────┘ └──────────────┘         │
└─────────────────────────────────────────────────────────────┘
    `.trim(),
    techStack: {
      core: ['C++17', 'Python 3.11', 'Rust', 'CUDA/C++'],
      frontend: ['Next.js 15', 'React 19', 'TypeScript', 'WebGPU/WGSL', 'Mapbox GL JS', 'Deck.gl'],
      backend: ['FastAPI', 'gRPC', 'Protocol Buffers', 'Apache Arrow'],
      infrastructure: ['Docker', 'Kubernetes', 'PostgreSQL + PostGIS', 'Redis', 'Tile38'],
      libraries: ['Boost.Graph', 'OR-Tools', 'cuOpt', 'PyTorch', 'DGL', 'OSRM-backend'],
      databases: ['PostgreSQL 16 + PostGIS', 'Redis', 'Apache Parquet (analytics)'],
      monitoring: ['Prometheus', 'Grafana', 'Custom algorithmic metrics'],
    },
    skillsDemonstrated: [
      { skill: 'C / C++', project: 'MARG algorithms', level: 'Expert' },
      { skill: 'Python', project: 'NIRMAN, MARG', level: 'Advanced' },
      { skill: 'TypeScript', project: 'All four', level: 'Expert' },
      { skill: 'Next.js / React', project: 'All four', level: 'Expert' },
      { skill: 'HTML / CSS', project: 'All four', level: 'Expert' },
      { skill: 'DSA', project: 'MARG', level: 'Expert' },
      { skill: 'DBMS / SQL', project: 'All four', level: 'Advanced' },
      { skill: 'System Design', project: 'All four', level: 'Expert' },
      { skill: 'API Design', project: 'All four', level: 'Expert' },
    ],
    challenges: [
      'Planet-scale graph (1.2B edges) — memory-mapped CSR + partitioned CH construction',
      'Contraction hierarchy node ordering — nested dissection + degree heuristics',
      'GPU-accelerated ALNS — custom CUDA kernels for parallel ruin/recreate evaluation',
      'Multi-profile routing (car/bike/truck) — profile-specific edge weights + CH',
      'Real-time traffic integration — dynamic edge weight updates without CH rebuild',
    ],
    learnings: [
      'CH + ALT hybrid > pure CH for dynamic weights — landmarks absorb traffic updates',
      'cuOpt (NVIDIA) + custom ALNS = 10x speedup over CPU-only for 10K+ stops',
      'PostGIS + Tile38 > custom spatial index for geo-queries + geofencing',
      'WebGPU compute shaders for route animation — 60fps with 50K animated vehicles',
      'GNN on route graphs learns destroy/repair policies that beat hand-tuned ALNS',
    ],
    pros: [
      'Planet-scale — works globally, not just city-level',
      'Sub-millisecond P2P — enables real-time dispatch',
      'Multi-constraint VRP — capacity, time windows, skills, regions, breaks',
      'GPU-accelerated — 10K stops in 30s, not hours',
      'Live re-optimization — traffic/weather/disruption → new routes in <2s',
    ],
    useCases: [
      'Last-mile delivery (10K+ packages/day, 500 vehicles)',
      'Field service routing (technicians + skills + time windows)',
      'Long-haul trucking (HOS compliance + fuel optimization)',
      'Emergency services (ambulance/fire — dynamic dispatch)',
      'Ride-hailing (pool matching + ETA prediction)',
    ],
    icon: '🗺️',
    color: {
      primary: '#f5a61a',
      secondary: '#d97706',
      gradient: 'linear-gradient(135deg, #f5a61a, #d4723a)',
      glow: 'rgba(245, 166, 26, 0.4)',
      dark: '#3d2a0a',
    },
  },
  {
    id: 'sthapati',
    name: 'STHAPATI',
    tagline: 'High-Frequency Financial Trading Engine',
    subtitle: 'स्थापति — The Master Builder',
    period: 'Days 1–22',
    category: 'FinTech / Real-Time Systems',
    description: 'A sub-millisecond order matching engine with real-time portfolio analytics, WebSocket market data feeds, and multi-exchange arbitration. Built from scratch — no libraries for the hot path. 1.2M+ orders/sec on a single thread.',
    longDescription: `
STHAPATI (स्थापति — Sanskrit for "master builder/architect") is a production-grade financial trading platform designed for high-frequency execution. The core matching engine processes 1.2M+ orders/second on a single thread using lock-free ring buffers and custom memory allocators. It integrates with 12+ exchange APIs (Binance, Coinbase, Kraken, Bybit, etc.) via normalized WebSocket feeds, performs real-time arbitrage detection across venues, and exposes a GraphQL/REST API for strategy deployment.

The portfolio engine computes P&L, Greeks, and risk metrics in real-time using incremental computation — no batch recomputation. Charts render 60fps with 100K+ data points via WebGL (canvas-based, no SVG overhead).
    `.trim(),
    videoSrc: '/videos/sthapati-demo.mp4',
    videoPoster: '/images/sthapati-poster.jpg',
    liveUrl: 'https://sthapati.vinit.dev',
    githubUrl: 'https://github.com/iamvxnit/sthapati',
    docsUrl: 'https://docs.sthapati.vinit.dev',
    featured: true,
    status: 'Production',
    metrics: {
      'Orders/sec': '1.2M+',
      'Latency (p99)': '<800μs',
      'Uptime': '99.99%',
      'Exchanges': '12+',
      'WebSocket Conns': '50K+',
      'Memory/engine': '<200MB',
    },
    architecture: `
┌─────────────────────────────────────────────────────────────┐
│                      STHAPATI ARCHITECTURE                    │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │ Binance  │  │ Coinbase │  │ Kraken   │  │  Bybit   │ ... │
│  │   WS     │  │   WS     │  │   WS     │  │   WS     │     │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘     │
│       │             │             │             │            │
│       └─────────────┼─────────────┼─────────────┘            │
│                     ▼                                         │
│          ┌────────────────────┐                               │
│          │  Feed Normalizer   │  (C++ / lock-free queue)     │
│          │  • Symbol mapping  │                               │
│          │  • Rate limiting   │                               │
│          │  • Gap detection   │                               │
│          └─────────┬──────────┘                               │
│                    │                                          │
│          ┌─────────┴──────────┐                               │
│          │  Order Matching    │  • Price-time priority        │
│          │  Engine (Core)     │  • Lock-free ring buffer      │
│          │  (C++17)           │  • Custom allocator (arena)   │
│          │                    │  • 1.2M ops/sec single-thread │
│          └─────────┬──────────┘                               │
│                    │                                          │
│        ┌───────────┼───────────┐                              │
│        ▼           ▼           ▼                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐                       │
│  │ Portfolio│ │  Risk    │ │  Charts  │                       │
│  │ Engine   │ │  Engine  │ │  (WebGL) │                       │
│  │(Increment│ │ (VaR,    │ │ 100K pts │                       │
│  │  al)     │ │  Greeks) │ │ @ 60fps  │                       │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘                       │
│       │            │            │                              │
│       └────────────┼────────────┘                              │
│                    ▼                                          │
│          ┌────────────────────┐                               │
│          │  API Gateway       │                               │
│          │  • GraphQL (subs)  │                               │
│          │  • REST            │                               │
│          │  • WebSocket push  │                               │
│          └────────────────────┘                               │
└─────────────────────────────────────────────────────────────┘
    `.trim(),
    techStack: {
      core: ['C++17', 'Java 21', 'Python 3.11'],
      frontend: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'WebGL/Canvas'],
      backend: ['Spring Boot 3', 'FastAPI', 'gRPC', 'Protocol Buffers'],
      infrastructure: ['Docker', 'Kubernetes', 'Redis Cluster', 'TimescaleDB', 'Apache Kafka'],
      libraries: ['Disruptor (LMAX)', 'Agrona', 'Netty', 'WebSocket++', 'uWebSockets.js'],
      databases: ['PostgreSQL 16', 'TimescaleDB', 'Redis', 'Apache Arrow'],
      monitoring: ['Prometheus', 'Grafana', 'Jaeger', 'Custom p99 latency tracking'],
    },
    skillsDemonstrated: [
      { skill: 'C / C++', project: 'MARG algorithms', level: 'Expert' },
      { skill: 'Java', project: 'STHAPATI, SETU', level: 'Expert' },
      { skill: 'Python', project: 'NIRMAN, MARG', level: 'Advanced' },
      { skill: 'TypeScript', project: 'All four', level: 'Expert' },
      { skill: 'Next.js / React', project: 'All four', level: 'Expert' },
      { skill: 'HTML / CSS', project: 'All four', level: 'Expert' },
      { skill: 'OOP', project: 'STHAPATI, SETU', level: 'Expert' },
      { skill: 'DSA', project: 'MARG', level: 'Expert' },
      { skill: 'DBMS / SQL', project: 'All four', level: 'Advanced' },
      { skill: 'System Design', project: 'All four', level: 'Expert' },
      { skill: 'Networking', project: 'NIRMAN, SETU', level: 'Advanced' },
      { skill: 'Operating Systems', project: 'NIRMAN', level: 'Advanced' },
      { skill: 'API Design', project: 'All four', level: 'Expert' },
    ],
    challenges: [
      'Lock-free programming without data races — verified with ThreadSanitizer + model checking',
      'Sub-millisecond tail latency under GC pressure — solved with object pooling and off-heap memory',
      'WebSocket connection management at 50K+ concurrent — custom epoll/kqueue reactor pattern',
      'Real-time chart rendering of 100K+ points at 60fps — WebGL instanced drawing + LOD',
      'Deterministic replay for debugging — recorded all non-determinism sources (timers, network, RNG)',
    ],
    learnings: [
      'C++ gives you control, but Java\'s JIT + value types (Valhalla preview) closes the gap for hot paths',
      'Lock-free ≠ wait-free. Disruptor pattern > raw CAS loops for throughput',
      'TimescaleDB hypertables beat InfluxDB for financial time-series with complex queries',
      'WebGL instanced rendering + compute shaders = 10x SVG/Canvas performance',
      'Build observability FIRST. p99 latency dashboards saved weeks of debugging',
    ],
    pros: [
      'Sub-millisecond matching engine — competitive with proprietary HFT systems',
      'Multi-exchange abstraction — swap venues without strategy changes',
      'Real-time risk/Greeks — no end-of-day batch jobs',
      'Horizontal scaling via Kafka partitioning — stateless API layer',
      'Open protocol (GraphQL + WebSocket) — language-agnostic strategy deployment',
    ],
    useCases: [
      'Market making on 12+ exchanges simultaneously',
      'Cross-venue arbitrage with <2ms detection-to-execution',
      'Algorithmic strategy backtesting with tick-level fidelity',
      'Real-time portfolio risk dashboard for fund managers',
      'White-label trading infrastructure for prop firms',
    ],
    icon: '⚡',
    color: {
      primary: '#d4723a',
      secondary: '#c05a2d',
      gradient: 'linear-gradient(135deg, #d4723a, #f5a61a)',
      glow: 'rgba(212, 114, 58, 0.4)',
      dark: '#3d1a0a',
    },
  },
] as const;

export type ProjectType = typeof PROJECTS[number];
export const PROJECT_IDS = PROJECTS.map(p => p.id);

// Skill-to-project mapping for the skills section
export const SKILL_PROJECT_MAP = {
  'C / C++': ['marg'],
  'Python': ['nirman', 'marg'],
  'Java': ['sthapati', 'setu'],
  'TypeScript': ['sthapati', 'nirman', 'marg', 'setu'],
  'Next.js / React': ['sthapati', 'nirman', 'marg', 'setu'],
  'HTML / CSS': ['sthapati', 'nirman', 'marg', 'setu'],
  'OOP': ['sthapati', 'setu'],
  'DSA': ['marg'],
  'DBMS / SQL': ['sthapati', 'nirman', 'marg', 'setu'],
  'System Design': ['sthapati', 'nirman', 'marg', 'setu'],
  'Networking': ['nirman', 'setu'],
  'Operating Systems': ['nirman'],
  'API Design': ['sthapati', 'nirman', 'marg', 'setu'],
} as const;