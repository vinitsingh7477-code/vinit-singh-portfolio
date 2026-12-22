"use client"

import { motion } from "framer-motion"
import { Code2, Award, Users, BookOpen, Zap, Heart, GraduationCap, MapPin, Coffee, Briefcase, Terminal } from "@/components/Icons"
import { cn } from "@/lib/utils"
import { PERSONAL } from "@/data/personal"

const values = [
  {
    icon: Zap,
    title: "Browser-First",
    description: "The browser is the most capable cross-platform runtime. WebGPU, WebRTC, WebCodecs, WASM — I push them to their limits.",
  },
  {
    icon: Code2,
    title: "Local-First & Sovereign",
    description: "Software should work offline, sync P2P, and never require a central server. CRDTs + WebRTC = true ownership.",
  },
  {
    icon: Award,
    title: "Production Quality",
    description: "Not demos. Real systems with <1% overhead, 99.9% uptime, comprehensive testing, and zero-dependency deploys.",
  },
  {
    icon: BookOpen,
    title: "Learn by Building",
    description: "The best way to understand a platform is to build something that shouldn't be possible on it. Then ship it.",
  },
  {
    icon: Users,
    title: "Community Over Competition",
    description: "Open source everything. Share knowledge. Lift others. The web wins when we build together.",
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
      className="relative py-24 sm:py-32 lg:py-40 px-6 bg-gradient-to-b from-transparent via-white/5 to-transparent dark:via-white/5"
      aria-labelledby="about-heading"
    >
      {/* Background Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_10%_50%,rgba(168,85,247,0.06),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_90%_60%,rgba(6,182,212,0.05),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_50%_80%,rgba(236,72,153,0.04),transparent)]" />

      <div className="mx-auto max-w-7xl relative">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-400" />
            </span>
            About Me
          </span>
          <h2
            id="about-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
          >
            Hey, I'm{" "}
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
              {PERSONAL.name}
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/60">
            {PERSONAL.bio.short}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Bio & Journey */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6 text-white/70 leading-relaxed">
              <p>
                {PERSONAL.bio.medium}
              </p>
            </div>

            {/* The 90-Day Sprint */}
            <div className="space-y-4 pt-6 border-t border-white/10">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Terminal className="h-5 w-5 text-purple-400" />
                The 90-Day Sprint
              </h3>
              <div className="space-y-3 text-sm">
                {[
                  { days: "Days 1–22", project: "APEX", desc: "Sub-millisecond order matching engine. C++17 lock-free ring buffers, custom allocators, 12+ exchange WebSocket feeds, real-time arbitrage, WebGL charts at 60fps with 100K points.", color: "text-emerald-400" },
                  { days: "Days 23–45", project: "NEXUS", desc: "Git-native CI/CD platform. Go DAG scheduler, BuildKit rootless builds, NATS JetStream events, progressive delivery (canary/blue-green), 50+ worker pool (K8s + spot), 87% cache hit rate.", color: "text-indigo-400" },
                  { days: "Days 46–65", project: "ROUTEX", desc: "Graph algorithms for logistics. 800M node planet graph, contraction hierarchies + ALT landmarks, <0.5ms P2P, GPU-accelerated ALNS for 10K-stop VRP in 30s, WebGPU route visualization.", color: "text-amber-400" },
                  { days: "Days 66–90", project: "SYNCHRO", desc: "Real-time collaboration on CRDTs. Yjs + ProseMirror + Monaco + Canvas, WebRTC mesh (<5ms LAN), IndexedDB offline, permission-aware CRDTs, 48KB bundle.", color: "text-pink-400" },
                ].map((sprint, i) => (
                  <motion.div
                    key={sprint.project}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <div className="flex-shrink-0 w-24 text-right font-mono text-xs text-white/40">
                      {sprint.days}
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
            <div className="pt-6 border-t border-white/10">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                <GraduationCap className="h-5 w-5 text-cyan-400" />
                Education
              </h3>
              <motion.div
                className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                    <GraduationCap className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{PERSONAL.education.degree}</h4>
                    <p className="text-white/70">{PERSONAL.education.institute}</p>
                    <p className="text-white/50 text-sm mt-1">{PERSONAL.education.period} • CGPA: {PERSONAL.education.cgpa}</p>
                    <div className="mt-3 space-y-1 text-sm text-white/60">
                      {PERSONAL.education.highlights.map((h, i) => (
                        <p key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                          {h}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Fun Facts */}
            <div className="pt-6 border-t border-white/10">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                <Coffee className="h-5 w-5 text-amber-400" />
                Fun Facts
              </h3>
              <div className="flex flex-wrap gap-3">
                {PERSONAL.funFacts.map((fact, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm"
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
                <Briefcase className="h-6 w-6 text-purple-400" />
                Experience
              </h3>
              <div className="relative">
                <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/50 via-cyan-500/50 to-transparent" />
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
                    role: "B.Tech Computer Science",
                    company: "Institute of Engineering & Technology, DAVV",
                    period: "2021 — 2025",
                    description: "CGPA: 9.2/10. Focus: Distributed Systems, Computer Graphics, Compiler Design. Final year project: 'NeuroMesh — Distributed LLM Inference in Browser' (WebGPU + WebRTC).",
                    technologies: ["C++", "Rust", "Go", "Computer Graphics", "Distributed Systems", "Compilers", "WebGPU"],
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
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 border-4 border-[#050810] shadow-[0_0_0_2px_rgba(168,85,247,0.5)]" />
                    <div className="bg-white/5 dark:bg-white/5 backdrop-blur border border-white/10 dark:border-white/5 rounded-xl p-6 hover:border-purple-500/30 transition-all">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                        <h4 className="text-lg font-bold text-white">{job.role}</h4>
                        <span className="text-sm text-purple-400 font-medium whitespace-nowrap">{job.period}</span>
                      </div>
                      <p className="text-white/60 text-sm mb-3">{job.company}</p>
                      <p className="text-white/70 text-sm mb-4">{job.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {job.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/60 hover:text-purple-400 hover:border-purple-500/50 transition-colors"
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

            {/* Values */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
                <Heart className="h-6 w-6 text-pink-400" />
                Engineering Principles
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    className="group p-5 rounded-xl bg-white/5 dark:bg-white/5 backdrop-blur border border-white/10 dark:border-white/5 hover:border-purple-500/30 hover:bg-white/10 dark:hover:bg-white/10 transition-all"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.05, duration: 0.4 }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover:bg-purple-500/20 group-hover:border-purple-500/40 transition-all">
                        <value.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white group-hover:text-purple-400 transition-colors">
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