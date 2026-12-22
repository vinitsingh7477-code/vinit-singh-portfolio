"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Github, 
  ExternalLink, 
  Play, 
  X, 
  Code, 
  Database, 
  Cpu, 
  Globe, 
  Users, 
  Award, 
  Zap, 
  ChevronRight,
  Check,
  Video,
  Loader2
} from "@/components/Icons"
import { SthapatiSymbol, NirmanSymbol, MargSymbol, SetuSymbol } from "@/components/ProjectSymbols"
import { ProjectPreview } from "./three/HeroObjects"
import { cn } from "@/lib/utils"
import { PROJECTS, ProjectType } from "@/data/projects"

// Project Symbol Component - Maps project ID to custom SVG symbol
function ProjectSymbol({ project, size = 40 }: { project: ProjectType; size?: number }) {
  const symbols: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
    sthapati: SthapatiSymbol,
    nirman: NirmanSymbol,
    marg: MargSymbol,
    setu: SetuSymbol,
  }
  const Symbol = symbols[project.id]
  return Symbol ? <Symbol size={size} /> : null
}

export function Work() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null)

  return (
    <section
      id="work"
      className="relative py-20 lg:py-28 px-6"
      aria-labelledby="work-heading"
    >
      {/* Background Atmosphere — Subtle */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_-10%,rgba(212,114,58,0.04),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_80%_100%,rgba(74,166,134,0.03),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_20%_60%,rgba(245,166,26,0.02),transparent)]" />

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
            90-Day Sprint • 4 Systems
          </span>
          <h2
            id="work-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4"
          >
            The <span className="text-gradient-primary">Roadmap</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/50">
            Each system built in a focused sprint. Production-grade. Open source. 
            Civil engineering principles applied to code architecture.
          </p>
        </motion.div>

        {/* Roadmap Timeline */}
        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b" 
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(212,114,58,0.3), transparent)' }} 
          />
          
          {/* Projects as Timeline Nodes */}
          <div className="space-y-16 lg:space-y-20">
            {PROJECTS.map((project, index) => (
              <ProjectRoadmapNode
                key={project.id}
                project={project}
                index={index}
                isLast={index === PROJECTS.length - 1}
                onOpen={() => setExpandedProject(project.id)}
              />
            ))}
          </div>
        </div>

        {/* Expanded Project Detail Modal */}
        <AnimatePresence>
          {expandedProject && (
            <ProjectDetail
              project={PROJECTS.find(p => p.id === expandedProject)!}
              onClose={() => setExpandedProject(null)}
            />
          )}
        </AnimatePresence>

        {/* Philosophy Section */}
        <motion.div
          className="relative rounded-2xl mt-20 lg:mt-28 p-8 lg:p-12 text-center"
          style={{ 
            background: 'linear-gradient(135deg, rgba(212,114,58,0.05), rgba(74,166,134,0.03))',
            border: '1px solid rgba(212,114,58,0.15)'
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase text-white/40 mb-4"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              Philosophy
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Load Paths <span className="text-gradient-primary">Matter</span>
            </h3>
            <p className="text-white/50 leading-relaxed mb-6">
              In structures, forces follow the stiffest path. In systems, requests follow the fastest path. 
              Design both intentionally. Every system above runs in the browser — no backend required for core functionality.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              {["WebGPU", "WebRTC", "WebCodecs", "WASM", "WebTransport", "CRDTs", "IndexedDB", "Service Workers", "BuildKit", "NATS", "eBPF", "io_uring"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded text-white/50 transition-colors hover:text-white/80"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.04)' }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

interface ProjectRoadmapNodeProps {
  project: ProjectType
  index: number
  isLast: boolean
  onOpen: () => void
}

function ProjectRoadmapNode({ project, index, isLast, onOpen }: ProjectRoadmapNodeProps) {
  const [hovered, setHovered] = useState(false)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const isEven = index % 2 === 0

  return (
    <motion.div
      className={cn(
        "relative flex gap-6 lg:gap-8",
        isEven ? "flex-row" : "flex-row-reverse"
      )}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
    >
      {/* Content Card — Left or Right */}
      <div className={cn(
        "relative flex-1 min-w-0 lg:w-1/2",
        isEven ? "lg:pr-8 text-right" : "lg:pl-8 text-left"
      )}>
        <motion.article
          className={cn(
            "relative group p-6 lg:p-8 rounded-2xl",
            "surface-1",
            "overflow-hidden",
            "transition-all duration-500"
          )}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          whileHover={{ y: -4 }}
        >
          {/* Phase Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase mb-4"
            style={{ background: 'rgba(212,114,58,0.1)', border: '1px solid rgba(212,114,58,0.2)', color: 'var(--color-primary-400)' }}>
            {project.period}
          </div>

          {/* Title & Tagline */}
          <div className="mb-4">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 flex items-center justify-end lg:justify-start gap-3">
              <ProjectSymbol project={project} size={40} />
              <span>{project.name}</span>
            </h3>
            <p className="text-sm font-medium" style={{ color: project.color.primary }}>
              {project.tagline}
            </p>
            <p className="text-white/60 text-sm mt-1">{project.subtitle}</p>
          </div>

          {/* Description */}
          <p className="text-white/60 leading-relaxed mb-6 line-clamp-4">
            {project.description}
          </p>

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 pt-4 border-t border-white/5">
            {Object.entries(project.metrics).slice(0, 4).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="font-bold text-white text-lg" style={{ background: project.color.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {value}
                </div>
                <div className="text-[10px] text-white/40 uppercase tracking-wide">{key}</div>
              </div>
            ))}
          </div>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.core.slice(0, 5).map((tech) => (
              <span key={tech} className="tag" style={{ borderColor: 'rgba(212,114,58,0.3)' }}>
                {tech}
              </span>
            ))}
            {project.techStack.core.length > 5 && (
              <span className="tag text-white/40">+{project.techStack.core.length - 5} more</span>
            )}
          </div>

          {/* Skills Demonstrated */}
          <div className="pt-4 border-t border-white/5">
            <p className="text-[10px] text-white/30 uppercase tracking-wider mb-2">Skills Demonstrated</p>
            <div className="flex flex-wrap gap-1.5">
              {project.skillsDemonstrated.slice(0, 5).map((skill) => (
                <span
                  key={skill.skill}
                  className="px-2 py-0.5 rounded text-[10px] font-medium text-white/50"
                  style={{ border: '1px solid rgba(212,114,58,0.2)', background: 'rgba(212,114,58,0.05)' }}
                >
                  {skill.skill}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex gap-3 pt-4">
            <motion.button
              onClick={onOpen}
              className="btn-secondary flex-1 text-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Video className="h-4 w-4 mr-2" />
              Explore Deep Dive
            </motion.button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-2"
              aria-label="View source code"
            >
              <Github className="h-4 w-4" />
              Code
            </a>
          </div>
        </motion.article>
      </div>

      {/* Visual Column — Video + Timeline Node */}
      <div className={cn(
        "relative flex-1 min-w-0 lg:w-1/2 flex flex-col",
        isEven ? "" : ""
      )}>
        {/* Timeline Connector & Node */}
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px z-10" 
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(212,114,58,0.3), transparent)' }} 
        >
          {/* Timeline Node */}
          <div className="absolute top-8 lg:top-12 -translate-x-1/2 z-20">
            <motion.div
              className="relative flex items-center justify-center"
              style={{ width: '48px', height: '48px' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.1 }}
            >
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border-2" 
                style={{ borderColor: project.color.primary, boxShadow: `0 0 20px ${project.color.primary}40` }} 
              />
              {/* Inner Dot */}
              <div className="absolute inset-4 rounded-full" style={{ background: project.color.primary }} />
              {/* Pulse Ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2" 
                style={{ borderColor: project.color.primary }}
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
              {/* Icon - Custom Symbol */}
              <div className="relative z-10">
                <ProjectSymbol project={project} size={36} />
              </div>
            </motion.div>
            
            {/* Project Label on Node */}
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 whitespace-nowrap text-right lg:text-left">
              <div className="font-bold text-white text-sm">{project.name}</div>
              <div className="text-[10px] text-white/40 uppercase tracking-wide">{project.subtitle}</div>
            </div>
          </div>
        </div>

        {/* Video Preview */}
        <div className="relative flex-1 min-h-[300px] lg:min-h-[400px] rounded-xl overflow-hidden surface-1">
          {project.videoPoster && (
            <div className="video-container">
              <img 
                src={project.videoPoster} 
                alt={`${project.name} demo`}
                className="video-poster w-full h-full object-cover"
                loading="lazy"
              />
              {project.videoSrc && (
                <video
                  ref={videoRef}
                  src={project.videoSrc}
                  className="absolute inset-0 w-full h-full object-cover"
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedData={() => setVideoLoaded(true)}
                  onError={(e) => console.error(`Video load error for ${project.name}:`, e)}
                />
              )}
              {project.videoSrc && (
                <motion.button
                  onClick={() => {
                    if (videoRef.current) {
                      if (videoPlaying) {
                        videoRef.current.pause()
                        setVideoPlaying(false)
                      } else {
                        videoRef.current.play().catch(() => {})
                        setVideoPlaying(true)
                      }
                    }
                  }}
                  className="video-play-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={`Play ${project.name} demo`}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </motion.button>
              )}
              {!project.videoSrc && (
                <div className="absolute inset-0 flex items-center justify-center text-white/30">
                  <Video className="h-12 w-12" />
                </div>
              )}
            </div>
          )}

          {/* Skeleton while video loads */}
          {!videoLoaded && project.videoSrc && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="skeleton w-16 h-16 rounded-full" />
            </div>
          )}

          {/* Hover Play Overlay */}
          {!videoPlaying && project.videoSrc && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              animate={{ opacity: hovered ? 1 : 0 }}
            >
              <motion.div
                className="p-4 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Play className="h-10 w-10 ml-1" />
              </motion.div>
            </motion.div>
          )}

          {/* Video Playing Controls */}
          {videoPlaying && project.videoSrc && (
            <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2 z-10">
              <motion.button
                onClick={() => { videoRef.current?.pause(); setVideoPlaying(false) }}
                className="p-3 rounded-full bg-white/20 backdrop-blur border border-white/30 text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Pause video"
              >
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// PROJECT DETAIL MODAL
// ============================================

function ProjectDetail({ project, onClose }: { project: ProjectType; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'tech' | 'challenges' | 'pros' | 'video'>('overview')
  const [videoPlaying, setVideoPlaying] = useState(false)

  const tabs: Array<{ id: 'overview' | 'architecture' | 'tech' | 'challenges' | 'pros' | 'video'; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Overview', icon: Code },
    { id: 'architecture', label: 'Architecture', icon: Database },
    { id: 'tech', label: 'Tech Stack', icon: Cpu },
    { id: 'challenges', label: 'Challenges', icon: Zap },
    { id: 'pros', label: 'Pros & Use Cases', icon: Award },
    { id: 'video', label: 'Video Demo', icon: Video },
  ]

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <motion.div
        className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl surface-1"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.98 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 border-b border-white/5 bg-[var(--color-surface-1)]/95 backdrop-blur">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-3" 
              style={{ background: `${project.color.primary}20`, borderColor: `${project.color.primary}40`, color: project.color.primary }}>
              {project.category}
            </span>
            <h2 id="project-detail-title" className="text-3xl lg:text-4xl font-bold text-white mb-2 flex items-center gap-3">
              <ProjectSymbol project={project} size={48} />
              {project.name}
            </h2>
            <p className="text-lg font-medium" style={{ color: project.color.primary }}>
              {project.tagline}
            </p>
            <p className="text-white/50 text-sm mt-1">{project.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl surface-2 text-white/70 hover:text-white hover:bg-white/5 transition-all"
              aria-label="Live demo"
            >
              <Globe className="h-5 w-5" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl surface-2 text-white/70 hover:text-white hover:bg-white/5 transition-all"
              aria-label="Source code"
            >
              <Github className="h-5 w-5" />
            </a>
            <motion.button
              onClick={onClose}
              className="p-2 rounded-xl surface-2 text-white/70 hover:text-white hover:bg-white/5 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Close project detail"
            >
              <X className="h-6 w-6" />
            </motion.button>
          </div>
        </div>

        <div className="p-6 lg:p-8">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-white/5 pb-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                  activeTab === tab.id
                    ? "bg-white/5 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/3"
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'video' && (
              <motion.div
                key="video"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="video-container">
                  {project.videoPoster && !videoPlaying && (
                    <img
                      src={project.videoPoster}
                      alt={`${project.name} demo`}
                      className="video-poster w-full h-full object-cover"
                    />
                  )}
                  {videoPlaying && project.videoSrc && (
                    <video
                      src={project.videoSrc}
                      className="w-full h-full object-cover"
                      controls
                      autoPlay
                      playsInline
                    />
                  )}
                  {!videoPlaying && (
                    <motion.button
                      onClick={() => setVideoPlaying(true)}
                      className="video-play-btn"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="p-6 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white">
                        <Play className="h-12 w-12 ml-1" />
                      </div>
                    </motion.button>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-white">Live Video Demo</h3>
                    <p className="text-white/50 text-sm">Real-time recording of {project.name} in action</p>
                  </div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-white font-medium text-sm hover:opacity-90 transition-opacity"
                    style={{ background: project.color.gradient }}
                  >
                    Try It Live
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            )}

            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 prose prose-invert max-w-none"
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">The System</h3>
                  <p className="text-white/70 leading-relaxed">{project.longDescription}</p>
                </div>
                <div className="grid md:grid-cols-3 gap-4 pt-6 border-t border-white/5">
                  <div className="p-4 rounded-xl surface-2">
                    <p className="text-white/50 text-sm mb-1">Status</p>
                    <p className="font-semibold text-white">{project.status}</p>
                  </div>
                  <div className="p-4 rounded-xl surface-2">
                    <p className="text-white/50 text-sm mb-1">Period</p>
                    <p className="font-semibold text-white">{project.period}</p>
                  </div>
                  <div className="p-4 rounded-xl surface-2">
                    <p className="text-white/50 text-sm mb-1">Category</p>
                    <p className="font-semibold text-white">{project.category}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'architecture' && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold text-white mb-4">System Architecture</h3>
                <div className="p-4 rounded-xl surface-2 font-mono text-sm text-white/80 overflow-x-auto whitespace-pre">
                  {project.architecture}
                </div>
              </motion.div>
            )}

            {activeTab === 'tech' && (
              <motion.div
                key="tech"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold text-white mb-4">Technology Stack</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(Object.entries(project.techStack) as [string, string[]][]).map(([category, techs]) => (
                    <div key={category} className="p-4 rounded-xl surface-2">
                      <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                        <span className="text-lg">{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {techs.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded surface-3 text-xs text-white/70 hover:text-white hover:border-white/10 transition-all border border-white/5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'challenges' && (
              <motion.div
                key="challenges"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Zap className="h-5 w-5" style={{ color: project.color.primary }} />
                  Hard Problems Solved
                </h3>
                <ul className="space-y-3">
                  {project.challenges.map((challenge, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start gap-3 p-4 rounded-xl surface-2 text-white/70"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div className="flex-shrink-0 mt-0.5" style={{ color: project.color.primary }}>
                        <Zap className="h-5 w-5" />
                      </div>
                      <span>{challenge}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-white/5">
                  <h4 className="text-lg font-bold text-white mb-4">Key Learnings</h4>
                  <ul className="space-y-3">
                    {project.learnings.map((learning, i) => (
                      <motion.li
                        key={i}
                        className="flex items-start gap-3 p-4 rounded-xl surface-2 text-white/70"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <div className="flex-shrink-0 mt-0.5 text-[var(--color-copper-500)]">
                          <Check className="h-5 w-5" />
                        </div>
                        <span>{learning}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'pros' && (
              <motion.div
                key="pros"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-6"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Award className="h-5 w-5" style={{ color: project.color.primary }} />
                    Why It Works
                  </h3>
                  <ul className="space-y-3">
                    {project.pros.map((pro, i) => (
                      <motion.li
                        key={i}
                        className="flex items-start gap-3 p-4 rounded-xl surface-2 text-white/70"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <div className="flex-shrink-0 mt-0.5" style={{ color: project.color.primary }}>
                          <Award className="h-5 w-5" />
                        </div>
                        <span>{pro}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Globe className="h-5 w-5" style={{ color: project.color.primary }} />
                    Real Use Cases
                  </h3>
                  <ul className="space-y-3">
                    {project.useCases.map((useCase, i) => (
                      <motion.li
                        key={i}
                        className="flex items-start gap-3 p-4 rounded-xl surface-2 text-white/70"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <div className="flex-shrink-0 mt-0.5" style={{ color: project.color.primary }}>
                          <Globe className="h-5 w-5" />
                        </div>
                        <span>{useCase}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-6 border-t border-white/5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-sm hover:opacity-90 transition-opacity"
              style={{ background: project.color.gradient }}
            >
              <Globe className="h-5 w-5" />
              Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl surface-2 text-white font-semibold text-sm hover:bg-white/5 hover:border-white/10 transition-all border border-white/5"
            >
              <Github className="h-5 w-5" />
              Source Code
            </a>
            <a
              href={project.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl surface-2 text-white/70 font-semibold text-sm hover:bg-white/5 hover:border-white/10 transition-all border border-white/5"
            >
              <Code className="h-5 w-5" />
              Documentation
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}