"use client"

import { motion } from "framer-motion"
import { Code2, Award, Users, BookOpen, Zap, Heart, GraduationCap, MapPin, Coffee, Briefcase, Terminal, Building2, Layers } from "@/components/Icons"
import { cn } from "@/lib/utils"
import { PERSONAL } from "@/data/personal"

const values = [
  {
    icon: Zap,
    title: "Load Paths Matter",
    description: "In structures, forces follow the stiffest path. In systems, requests follow the fastest path. Design both intentionally.",
  },
  {
    icon: Layers,
    title: "Redundancy Isn't Waste",
    description: "A bridge has multiple load paths. A system has multiple replicas. Both survive single points of failure.",
  },
  {
    icon: Building2,
    title: "Foundations First",
    description: "You don't design the facade before the footings. You don't write the UI before the data model.",
  },
  {
    icon: Award,
    title: "Factor of Safety",
    description: "Civil uses 1.5–3.0. Software uses retries, timeouts, circuit breakers. Same concept, different math.",
  },
  {
    icon: Users,
    title: "Inspection Required",
    description: "Structures get inspected. Systems get monitored. Both need observability built in, not bolted on.",
  },
  {
    icon: Heart,
    title: "Craft & Delight",
    description: "Performance is a feature. Accessibility is non-negotiable. Details matter — micro-interactions, error states, loading sequences.",
  },
]

export function About() {
  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 px-6"
      aria-labelledby="about-heading"
    >
      {/* Background Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_10%_50%,rgba(212,114,58,0.03),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_90%_60%,rgba(74,166,134,0.02),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_50%_80%,rgba(245,166,26,0.02),transparent)]" />

      <div className="mx-auto max-w-7xl relative">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase text-white/40 mb-6"
            style={{ background: 'rgba(212,114,58,0.1)', border: '1px solid rgba(212,114,58,0.2)' }}>
            About Me
          </span>
          <h2
            id="about-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4"
          >
            Hey, I'm <span className="text-gradient-primary">{PERSONAL.name}</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/50">
            {PERSONAL.bio.short}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Bio & Narrative */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6 text-white/60 leading-relaxed">
              <p>
                {PERSONAL.bio.medium}
              </p>
            </div>

            {/* The 90-Day Sprint */}
            <div className="space-y-4 pt-6 border-t border-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Terminal className="h-5 w-5 text-[var(--color-primary-500)]" />
                The 90-Day Sprint
              </h3>
              <div className="space-y-3 text-sm">
                {[
                  { day: "Days 1–22", project: "STHAPATI", desc: "Sub-millisecond order matching engine. C++17 lock-free ring buffers, custom allocators, 12+ exchange WebSocket feeds, real-time arbitrage, WebGL charts at 60fps with 100K points.", color: "text-[var(--color-primary-400)]" },
                  { day: "Days 23–45", project: "NIRMAN", desc: "Git-native CI/CD platform. Go DAG scheduler, BuildKit rootless builds, NATS JetStream events, progressive delivery (canary/blue-green), 50+ worker pool (K8s + spot), 87% cache hit rate.", color: "text-[var(--color-steel-400)]" },
                  { day: "Days 46–65", project: "MARG", desc: "Graph algorithms for logistics. 800M node planet graph, contraction hierarchies + ALT landmarks, <0.5ms P2P, GPU-accelerated ALNS for 10K-stop VRP in 30s, WebGPU route visualization.", color: "text-[var(--color-brass-400)]" },
                  { day: "Days 66–90", project: "SETU", desc: "Real-time collaboration on CRDTs. Yjs + ProseMirror + Monaco + Canvas, WebRTC mesh (<5ms LAN), IndexedDB offline, permission-aware CRDTs, 48KB bundle.", color: "text-[var(--color-copper-400)]" },
                ].map((sprint, i) => (
                  <motion.div
                    key={sprint.project}
                    className="flex items-start gap-3 p-4 rounded-xl surface-1 hover:border-[var(--color-primary-500)]/30 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <div className="flex-shrink-0 w-20 text-right font-mono text-xs text-white/30">
                      {sprint.day}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-white flex items-center gap-2">
                        <span className="text-lg">{sprint.project}</span>
                      </p>
                      <p className="text-white/60 mt-1">{sprint.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="pt-6 border-t border-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                <GraduationCap className="h-5 w-5 text-[var(--color-copper-500)]" />
                Education
              </h3>
              <motion.div
                className="p-5 rounded-xl surface-1 hover:border-[var(--color-primary-500)]/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-xl" style={{ background: 'rgba(74,166,134,0.1)', border: '1px solid rgba(74,166,134,0.2)' }}>
                    <GraduationCap className="h-6 w-6" style={{ color: 'var(--color-copper-500)' }} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{PERSONAL.education.degree}</h4>
                    <p className="text-white/70">{PERSONAL.education.institute}</p>
                    <p className="text-white/50 text-sm mt-1">{PERSONAL.education.period} • CGPA: {PERSONAL.education.cgpa}</p>
                    <div className="mt-3 space-y-1 text-sm text-white/60">
                      {PERSONAL.education.highlights.map((h, i) => (
                        <p key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--color-primary-500)' }} />
                          {h}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Origin Story */}
            <div className="pt-6 border-t border-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                <Building2 className="h-5 w-5 text-[var(--color-primary-500)]" />
                Origin Story
              </h3>
              <motion.div
                className="p-5 rounded-xl surface-1 hover:border-[var(--color-primary-500)]/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-white/60 leading-relaxed">
                  First code at 14: a C program to calculate beam deflection for my dad's site visits in Indore. 
                  That's when I realized — the logic is the same. Whether it's a cantilever beam or a distributed system, 
                  you're tracing load paths. The materials changed from concrete to code, but the engineering mindset stayed.
                </p>
              </motion.div>
            </div>

            {/* Fun Facts */}
            <div className="pt-6 border-t border-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                <Coffee className="h-5 w-5 text-[var(--color-brass-500)]" />
                Site Notes
              </h3>
              <div className="flex flex-wrap gap-2">
                {PERSONAL.funFacts.map((fact, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-2 px-3 py-2 rounded-full surface-2 text-white/60 text-sm"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <span>{fact}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Experience Timeline & Values */}
          <motion.div
            className="space-y-10"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {/* Experience Timeline */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
                <Briefcase className="h-6 w-6 text-[var(--color-primary-500)]" />
                Experience
              </h3>
              <div className="relative">
                <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-primary-500)]/50 via-[var(--color-steel-500)]/50 to-transparent" />
                {[
                  {
                    role: "Research Intern — Web Platform",
                    company: "Google Summer of Code / Chrome DevRel",
                    period: "Summer 2024",
                    description: "Contributed to WebGPU developer tooling. Built WASM-accelerated shader debugger for Chrome DevTools. Implemented PIX-style GPU capture replay in-browser.",
                    technologies: ["WebGPU", "WASM (Rust)", "TypeScript", "Chrome Extensions", "WGSL", "Debug Adapter Protocol"],
                  },
                  {
                    role: "Full-Stack Developer (Freelance)",
                    company: "Various Startups & Open Source",
                    period: "2022 — Present",
                    description: "Built production systems: real-time collab editors, analytics dashboards, e-commerce platforms. Specialized in React/Next.js, WebSockets, and browser-native APIs.",
                    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "WebSockets", "Docker", "Vercel"],
                  },
                  {
                    role: "B.Tech Civil Engineering",
                    company: "Institute of Engineering & Technology, DAVV",
                    period: "2020 — 2024",
                    description: "CGPA: 8.9/10. Focus: Structural Analysis, Construction Management, Surveying. Final year project: 'Seismic Analysis of RC Frames using SAP2000'.",
                    technologies: ["Structural Analysis", "Construction Mgmt", "Surveying", "SAP2000", "AutoCAD", "MATLAB"],
                  },
                  {
                    role: "Open Source Contributor",
                    company: "Yjs • Monaco • WebGPU Samples • Vite",
                    period: "2023 — Present",
                    description: "200+ merged PRs. Major contributions: Yjs WebRTC provider optimization, Monaco WASM language server hosting, WebGPU compute shader examples.",
                    technologies: ["TypeScript", "Rust", "WASM", "CRDTs", "WebRTC", "LSP", "WebGPU"],
                  },
                ].map((job, index) => (
                  <motion.div
                    key={job.role}
                    className="relative pl-10 pb-10 last:pb-0"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-gradient-to-br from-[var(--color-primary-500)] to-[var(--color-copper-500)] border-4 border-[#0a0d12] shadow-[0_0_0_2px_rgba(212,114,58,0.4)]" />
                    <div className="surface-1 p-6 hover:border-[var(--color-primary-500)]/30 transition-all">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                        <h4 className="text-lg font-bold text-white">{job.role}</h4>
                        <span className="text-sm text-[var(--color-primary-400)] font-medium whitespace-nowrap">{job.period}</span>
                      </div>
                      <p className="text-white/60 text-sm mb-3">{job.company}</p>
                      <p className="text-white/70 text-sm mb-4">{job.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {job.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded surface-3 text-xs text-white/60 hover:text-[var(--color-primary-400)] hover:border-[var(--color-primary-500)]/50 transition-colors border border-white/5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Values — Engineering Principles */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
                <Layers className="h-6 w-6 text-[var(--color-copper-500)]" />
                Engineering Principles
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    className="group p-5 rounded-xl surface-1 hover:border-[var(--color-primary-500)]/30 hover:bg-white/3 transition-all"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.05, duration: 0.4 }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-lg" style={{ background: 'rgba(212,114,58,0.1)', border: '1px solid rgba(212,114,58,0.2)' }}>
                        <value.icon className="h-5 w-5" style={{ color: 'var(--color-primary-500)' }} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white group-hover:text-[var(--color-primary-400)] transition-colors">
                          {value.title}
                        </h4>
                        <p className="text-sm text-white/60 mt-1">{value.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}