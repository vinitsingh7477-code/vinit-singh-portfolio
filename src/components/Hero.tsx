"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Mouse, ChevronDown, Code2, Zap, Globe, Award, Coffee, Building2, Terminal } from "@/components/Icons"
import { HeroScene } from "./three/HeroObjects"
import { cn } from "@/lib/utils"
import { PERSONAL } from "@/data/personal"

export function Hero() {
  const scrollDown = () => {
    const workSection = document.getElementById("work")
    if (workSection) {
      workSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const highlights = [
    { icon: Building2, label: "Civil Engineer", value: "B.Tech '24 • IET DAVV" },
    { icon: Code2, label: "Code Architect", value: "Systems • Distributed • Real-time" },
    { icon: Zap, label: "90-Day Sprint", value: "4 Systems • Production • Open Source" },
    { icon: Globe, label: "Web Platform", value: "WebGPU • WebRTC • WASM • CRDTs" },
  ]

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* 3D Canvas Background — Structural Wireframe */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <HeroScene />
      </div>

      {/* Gradient Overlays — Rich, Subtle */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-[#0a0d12]" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_20%_10%,rgba(212,114,58,0.08),transparent)]" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_80%_90%,rgba(74,166,134,0.06),transparent)]" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(245,166,26,0.03),transparent)]" />

      {/* Subtle Grid Pattern — Blueprint Feel */}
      <div className="absolute inset-0 z-10 opacity-5 pointer-events-none" style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px'
      }} />

      {/* Floating Particles — Dust/Specs */}
      <FloatingParticles />

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-6 py-20 lg:py-32">
        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Identity Badge — Subtle */}
          <motion.div
            className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="flex items-center gap-2">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full" style={{ background: 'var(--color-primary-500)', opacity: 0.6 }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: 'var(--color-primary-500)' }} />
              </div>
              <span className="text-sm font-medium text-white/70 tracking-wide">
                Civil Engineer → Code Architect
              </span>
            </div>
            <div className="w-px h-5 bg-white/10 mx-2" />
            <span className="text-sm font-medium text-white/50 tracking-wide">
              Building bridges between concrete & code
            </span>
          </motion.div>

          {/* Main Narrative */}
          <motion.div
            className="space-y-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.02]"
              style={{ fontFeatureSettings: '"cv02","cv03","cv04","cv11"' }}
            >
              <span className="block text-white/90">Vinit Singh</span>
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal font-mono text-white/40 tracking-widest mt-2">
                // structural.load_path() → code.architecture()
              </span>
            </motion.h1>

            <motion.p
              className="mx-auto max-w-2xl text-lg sm:text-xl text-white/60 leading-relaxed"
              style={{ fontSize: 'clamp(1.125rem, 2vw, 1.25rem)' }}
            >
              Civil Engineer turned Code Architect. 
              <span className="text-white/80">Structural intuition</span> applied to distributed systems.
              <span className="text-white/80">Load paths</span> become request routing. 
              <span className="text-white/80">Safety factors</span> become redundancy.
            </motion.p>
          </motion.div>

          {/* CTA Buttons — Clean */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-start gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <a
              href="#work"
              className="btn-primary group"
            >
              <span className="relative z-10">Explore the Systems</span>
              <ArrowRight className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="btn-secondary"
            >
              Get in Touch
            </a>
          </motion.div>

          {/* Highlights — Clean Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                className="group p-4 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}
                whileHover={{ y: -3, borderColor: 'rgba(212,114,58,0.3)' }}
                transition={{ duration: 0.3 }}
              >
                <div className="p-2 rounded-lg mb-2" style={{ background: 'rgba(212,114,58,0.1)', border: '1px solid rgba(212,114,58,0.15)' }}>
                  <item.icon className="h-5 w-5" style={{ color: 'var(--color-primary-500)' }} />
                </div>
                <p className="font-medium text-white text-sm">{item.label}</p>
                <p className="text-white/40 text-xs mt-0.5 tracking-wide">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Timeline Indicators — The 90-Day Journey */}
          <motion.div
            className="mt-16 pt-8 border-t border-white/5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <p className="text-xs font-medium text-white/40 tracking-widest uppercase mb-4">The 90-Day Sprint</p>
            <div className="flex items-center gap-4 overflow-x-auto pb-4 -mx-6 px-6">
              {[
                { day: '1–22', name: 'STHAPATI', desc: 'HFT Engine', color: 'var(--color-primary-500)' },
                { day: '23–45', name: 'NIRMAN', desc: 'CI/CD Platform', color: 'var(--color-steel-500)' },
                { day: '46–65', name: 'MARG', desc: 'Route Engine', color: 'var(--color-copper-500)' },
                { day: '66–90', name: 'SETU', desc: 'Collaboration', color: 'var(--color-brass-500)' },
              ].map((phase, i) => (
                <motion.div
                  key={phase.name}
                  className="flex-shrink-0 w-40 sm:w-48 text-center group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                >
                  <div className="text-xs font-mono text-white/30 mb-1">{phase.day}</div>
                  <div className="font-bold text-white text-sm mb-0.5">{phase.name}</div>
                  <div className="text-xs text-white/40">{phase.desc}</div>
                  <div className="h-px mt-3 bg-gradient-to-r" style={{ background: `linear-gradient(90deg, ${phase.color}00, ${phase.color})` }} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={scrollDown}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/50 transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 1.2, duration: 2.5, repeat: Infinity }}
          aria-label="Scroll down to explore"
        >
          <Mouse className="h-5 w-5" />
          <ChevronDown className="h-4 w-4 animate-bounce" />
          <span className="text-[10px] font-mono tracking-widest text-white/20">SCROLL</span>
        </motion.button>
      </div>
    </section>
  )
}

function FloatingParticles() {
  const [particles, setParticles] = useState<Array<{
    width: number; height: number; left: number; top: number;
    x1: number; x2: number; y1: number; y2: number;
    scale: number; duration: number; delay: number;
  }>>([])

  useEffect(() => {
    const newParticles = []
    for (let i = 0; i < 15; i++) {
      newParticles.push({
        width: Math.random() * 2 + 1,
        height: Math.random() * 2 + 1,
        left: Math.random() * 100,
        top: Math.random() * 100,
        x1: (Math.random() - 0.5) * 100,
        x2: (Math.random() - 0.5) * 100,
        y1: (Math.random() - 0.5) * 100,
        y2: (Math.random() - 0.5) * 100,
        scale: Math.random() * 1.5 + 0.5,
        duration: Math.random() * 15 + 20,
        delay: Math.random() * 8,
      })
    }
    setParticles(newParticles)
  }, [])

  if (particles.length === 0) return null

  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-30 blur-sm"
          style={{
            width: `${p.width}px`,
            height: `${p.height}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: i % 3 === 0 ? 'var(--color-primary-500)' : i % 3 === 1 ? 'var(--color-copper-500)' : 'var(--color-brass-500)',
          }}
          animate={{
            x: [0, p.x1, p.x2, 0],
            y: [0, p.y1, p.y2, 0],
            scale: [1, p.scale, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  )
}

function scrollDown() {
  const workSection = document.getElementById("work")
  if (workSection) {
    workSection.scrollIntoView({ behavior: "smooth" })
  }
}