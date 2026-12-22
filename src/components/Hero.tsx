"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Mouse, ChevronDown, Code2, Zap, Globe, Award, Coffee } from "@/components/Icons"
import { HeroScene } from "./three/HeroObjects"
import { cn } from "@/lib/utils"
import { PERSONAL } from "@/data/personal"

interface Particle {
  width: number
  height: number
  left: number
  top: number
  x1: number
  x2: number
  y1: number
  y2: number
  scale: number
  duration: number
  delay: number
}

function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const newParticles: Particle[] = []
    for (let i = 0; i < 25; i++) {
      newParticles.push({
        width: Math.random() * 4 + 2,
        height: Math.random() * 4 + 2,
        left: Math.random() * 100,
        top: Math.random() * 100,
        x1: (Math.random() - 0.5) * 200,
        x2: (Math.random() - 0.5) * 200,
        y1: (Math.random() - 0.5) * 200,
        y2: (Math.random() - 0.5) * 200,
        scale: Math.random() * 2 + 0.5,
        duration: Math.random() * 10 + 15,
        delay: Math.random() * 5,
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
          className="absolute rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 opacity-20 blur-sm"
          style={{
            width: `${p.width}px`,
            height: `${p.height}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
          }}
          animate={{
            x: [0, p.x1, p.x2, 0],
            y: [0, p.y1, p.y2, 0],
            scale: [1, p.scale, 1],
            opacity: [0.1, 0.3, 0.1],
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

export function Hero() {
  const scrollDown = () => {
    const workSection = document.getElementById("work")
    if (workSection) {
      workSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const highlights = [
    { icon: Code2, label: "Full-Stack", value: "C++ • Java • Python • TypeScript • Go • Rust" },
    { icon: Zap, label: "Web Platform", value: "WebGPU • WebRTC • WebCodecs • WASM • WebGL" },
    { icon: Globe, label: "Real-Time", value: "CRDTs • WebSockets • WebTransport • gRPC" },
    { icon: Award, label: "90 Days", value: "4 Systems • Production • Open Source" },
  ]

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <HeroScene />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-[#050810] dark:to-[#050810]" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_30%_20%,rgba(168,85,247,0.15),transparent)]" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_70%_80%,rgba(6,182,212,0.1),transparent)]" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(236,72,153,0.08),transparent)]" />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-6 py-32">
        <motion.div
          className="space-y-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Identity Badge */}
          <motion.div
            className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/5 dark:bg-white/5 backdrop-blur border border-white/10 dark:border-white/5"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-400" />
              </div>
              <span className="text-sm font-medium text-white/80">
                B.Tech CSE '25 • IET DAVV, Indore
              </span>
            </div>
            <div className="w-px h-6 bg-white/10 mx-2" />
            <span className="text-sm font-medium text-purple-400">Building the Impossible in the Browser</span>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.05]"
            >
              <span className="block">{PERSONAL.name}</span>
              <span className="block bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
                {PERSONAL.title}
              </span>
              <span className="block text-3xl sm:text-4xl md:text-5xl font-normal font-mono text-white/50">
                // web.platform.push(limits)
              </span>
            </motion.h1>

            <motion.p
              className="mx-auto max-w-3xl text-lg sm:text-xl text-white/70 leading-relaxed"
            >
              {PERSONAL.bio.medium}
            </motion.p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <a
              href="#contact"
              className={cn(
                "group relative inline-flex items-center justify-center gap-2 px-8 py-4",
                "text-base font-semibold text-white",
                "bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500",
                "rounded-full overflow-hidden",
                "hover:from-purple-400 hover:via-pink-400 hover:to-cyan-400",
                "transition-all duration-300",
                "shadow-lg shadow-purple-500/25",
                "hover:shadow-xl hover:shadow-purple-500/40"
              )}
            >
              <span className="relative z-10">Let's Build Something</span>
              <ArrowRight
                className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="#work"
              className={cn(
                "inline-flex items-center justify-center gap-2 px-8 py-4",
                "text-base font-semibold text-white/80",
                "bg-white/5 dark:bg-white/5",
                "backdrop-blur border border-white/10 dark:border-white/5",
                "rounded-full",
                "hover:bg-white/10 dark:hover:bg-white/10",
                "hover:border-white/20 dark:hover:border-white/20",
                "transition-all duration-300"
              )}
            >
              View Systems
            </a>
          </motion.div>

          {/* Highlights */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                className="group p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/10 transition-all"
                whileHover={{ y: -4 }}
              >
                <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-3">
                  <item.icon className="h-5 w-5" />
                </div>
                <p className="font-semibold text-white text-sm">{item.label}</p>
                <p className="text-white/50 text-xs mt-1">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex items-center justify-center gap-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <a
              href={PERSONAL.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/10 transition-all"
              aria-label="GitHub"
            >
              <svg className="h-6 w-6 text-white/70 group-hover:text-purple-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a
              href={PERSONAL.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 hover:bg-white/10 transition-all"
              aria-label="LinkedIn"
            >
              <svg className="h-6 w-6 text-white/70 group-hover:text-cyan-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227.792 24 22.222 0h.003z"/></svg>
            </a>
            <a
              href={PERSONAL.contact.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/30 hover:bg-white/10 transition-all"
              aria-label="Twitter"
            >
              <svg className="h-6 w-6 text-white/70 group-hover:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 9.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a
              href={PERSONAL.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-xl bg-white/5 border border-white/10 hover:border-pink-500/30 hover:bg-white/10 transition-all"
              aria-label="Instagram"
            >
              <svg className="h-6 w-6 text-white/70 group-hover:text-pink-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771-4.919 4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.446-10.807c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793 0 1.44.645 1.44 1.439z"/></svg>
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={scrollDown}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1, duration: 2, repeat: Infinity }}
          aria-label="Scroll down to see work"
        >
          <Mouse className="h-6 w-6" />
          <ChevronDown className="h-5 w-5 animate-bounce" />
          <span className="text-xs text-white/40 font-mono tracking-widest">SCROLL</span>
        </motion.button>
      </div>
    </section>
  )
}

const scrollDown = () => {
  const workSection = document.getElementById("work")
  if (workSection) {
    workSection.scrollIntoView({ behavior: "smooth" })
  }
}