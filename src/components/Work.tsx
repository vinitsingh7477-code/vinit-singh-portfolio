"use client"

import { useState } from "react"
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
  Check
} from "@/components/Icons"
import { ProjectPreview } from "./three/HeroObjects"
import { cn } from "@/lib/utils"
import { PROJECTS, Project } from "@/data/projects"

export function Work() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null)

  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 lg:py-40 px-6 bg-gradient-to-b from-transparent via-transparent to-white/5 dark:to-white/5"
      aria-labelledby="work-heading"
    >
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(168,85,247,0.08),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_100%,rgba(6,182,212,0.06),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_20%_60%,rgba(236,72,153,0.05),transparent)]" />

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
            90 Days • 4 Systems • Zero Templates
          </span>
          <h2
            id="work-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
          >
            Systems That{" "}
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
              Ship
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/60">
            Each built in a focused sprint. Production-grade. Open source. No dashboards, no click-ops — just code that runs.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isExpanded={expandedProject === project.id}
              onToggle={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
            />
          ))}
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
          className="relative rounded-3xl bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 border border-purple-500/20 p-8 lg:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium mb-6">
              Philosophy
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Build Things That Shouldn't Exist in a Browser
            </h3>
            <p className="text-white/60 leading-relaxed mb-8">
              Every system above runs in the browser — no backend required for core functionality.
              WebGPU, WebRTC, WebCodecs, WebAssembly, WebTransport. The web platform has quietly become
              the most capable cross-platform runtime in existence. I build to prove it.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
              {["WebGPU", "WebRTC", "WebCodecs", "WASM", "WebTransport", "CRDTs", "IndexedDB", "Service Workers", "BuildKit", "NATS", "eBPF", "io_uring"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 hover:border-purple-500/50 hover:text-purple-400 transition-colors"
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

function ProjectCard({
  project,
  index,
  isExpanded,
  onToggle,
}: {
  project: Project
  index: number
  isExpanded: boolean
  onToggle: () => void
}) {
  const [hovered, setHovered] = useState(false)

  const previewTypeMap: Record<string, "ecommerce" | "dashboard" | "mobile" | "api" | "realtime" | "design"> = {
    apex: "dashboard",
    nexus: "api",
    routex: "realtime",
    synchro: "design",
  }

  return (
    <motion.article
      className={cn(
        "relative group overflow-hidden rounded-2xl",
        "bg-white/5 dark:bg-white/5 backdrop-blur-md",
        "border border-white/10 dark:border-white/5",
        "hover:border-purple-500/30",
        "transition-all duration-500",
        project.featured && "ring-1 ring-purple-500/20",
        isExpanded && "z-50"
      )}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={isExpanded ? { position: "fixed", inset: 0, zIndex: 50, borderRadius: 0 } : undefined}
    >
      {/* Color Accent Bar */}
      <div 
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: project.color.gradient }}
      />

      {/* 3D Preview */}
      <div className="relative aspect-[4/3] overflow-hidden cursor-pointer" onClick={onToggle}>
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${project.color.primary}15, ${project.color.secondary}15)` }} />
        <ProjectPreview type={previewTypeMap[project.id]} className="w-full h-full" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur border border-white/10 text-xs font-medium">
          <span className="text-lg">{project.icon}</span>
          <span>{project.category}</span>
        </div>

        {/* Featured Badge */}
        {project.featured && (
          <motion.div
            className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-400 text-xs font-medium flex items-center gap-1"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            <Award className="h-3.5 w-3.5" />
            Featured
          </motion.div>
        )}

        {/* Period Badge */}
        <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur border border-white/10 text-xs font-medium text-white/70">
          {project.period}
        </div>

        {/* Video Play Overlay */}
        <motion.button
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`Watch ${project.name} demo`}
        >
          <div className="p-4 rounded-full bg-black/60 backdrop-blur border border-white/20 text-white group-hover:bg-purple-500/50 group-hover:border-purple-500/50 transition-all">
            <Play className="h-8 w-8 ml-1" />
          </div>
        </motion.button>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-around text-xs flex-wrap gap-2">
          {Object.entries(project.metrics).slice(0, 4).map(([key, value]) => (
            <div key={key} className="text-center group-hover:scale-110 transition-transform">
              <div className="font-bold text-white" style={{ background: project.color.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {value}
              </div>
              <div className="text-white/50 text-[10px] uppercase tracking-wide">{key}</div>
            </div>
          ))}
        </div>

        {/* Expand Indicator */}
        {!isExpanded && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            <div className="p-3 rounded-full bg-white/10 backdrop-blur border border-white/20">
              <ChevronRight className="h-6 w-6 text-white/80" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors pr-4 flex items-center gap-2">
              <span className="text-2xl">{project.icon}</span>
              {project.name}
            </h3>
            <p className="text-sm font-medium mt-1" style={{ color: project.color.primary }}>
              {project.tagline}
            </p>
          </div>
        </div>

        <p className="text-white/60 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
          {project.techStack.core.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/60 hover:text-purple-400 hover:border-purple-500/50 transition-colors"
            >
              {tech}
            </span>
          ))}
          {project.techStack.core.length > 4 && (
            <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/50">
              +{project.techStack.core.length - 4} more
            </span>
          )}
        </div>

        {/* Skills Demonstrated */}
        <div className="pt-2 border-t border-white/10">
          <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Skills Demonstrated</p>
          <div className="flex flex-wrap gap-1.5">
            {project.skillsDemonstrated.slice(0, 5).map((skill) => (
              <span
                key={skill.skill}
                className="px-2 py-0.5 rounded text-[10px] font-medium bg-white/5 border border-white/10 text-white/60"
                style={{ borderColor: `${project.color.primary}40` }}
              >
                {skill.skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Glow */}
      {project.featured && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `linear-gradient(90deg, ${project.color.primary}10, transparent, ${project.color.secondary}10)` }}
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      )}

      {/* Expand Animation Overlay */}
      {isExpanded && (
        <motion.div
          className="absolute inset-0 bg-black/50 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.article>
  )
}

// ============================================
// PROJECT DETAIL MODAL
// ============================================

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'tech' | 'challenges' | 'pros' | 'video'>('overview')
  const [videoPlaying, setVideoPlaying] = useState(false)

  const tabs: Array<{ id: 'overview' | 'architecture' | 'tech' | 'challenges' | 'pros' | 'video'; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Overview', icon: Code },
    { id: 'architecture', label: 'Architecture', icon: Database },
    { id: 'tech', label: 'Tech Stack', icon: Cpu },
    { id: 'challenges', label: 'Challenges', icon: Zap },
    { id: 'pros', label: 'Pros & Use Cases', icon: Award },
    { id: 'video', label: 'Live Demo', icon: Play },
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
        className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#050810] border border-white/10"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.98 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 border-b border-white/10 bg-[#050810]/95 backdrop-blur">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-3" style={{ background: `${project.color.primary}20`, borderColor: `${project.color.primary}40`, color: project.color.primary }}>
              {project.category}
            </span>
            <h2 id="project-detail-title" className="text-3xl lg:text-4xl font-bold text-white mb-2 flex items-center gap-3">
              <span className="text-3xl">{project.icon}</span>
              {project.name}
            </h2>
            <p className="text-lg font-medium" style={{ color: project.color.primary }}>
              {project.tagline}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-all"
              aria-label="Live demo"
            >
              <Globe className="h-5 w-5" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-all"
              aria-label="Source code"
            >
              <Github className="h-5 w-5" />
            </a>
            <motion.button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-all"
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
          <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                  activeTab === tab.id
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/5"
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
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                  {project.videoPoster && !videoPlaying && (
                    <img
                      src={project.videoPoster}
                      alt={`${project.name} demo`}
                      className="w-full h-full object-cover"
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
                      className="absolute inset-0 flex items-center justify-center bg-black/50 hover:bg-black/30 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="p-6 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white">
                        <Play className="h-10 w-10 ml-1" />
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
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r text-white font-medium text-sm hover:opacity-90 transition-opacity"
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
                <div className="grid md:grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-white/50 text-sm mb-1">Status</p>
                    <p className="font-semibold text-white">{project.status}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-white/50 text-sm mb-1">Period</p>
                    <p className="font-semibold text-white">{project.period}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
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
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 font-mono text-sm text-white/80 overflow-x-auto whitespace-pre">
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
                    <div key={category} className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                        <span className="text-lg">{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {techs.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/70 hover:text-purple-400 hover:border-purple-500/50 transition-colors"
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
                      className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 text-white/70"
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

                <div className="pt-6 border-t border-white/10">
                  <h4 className="text-lg font-bold text-white mb-4">Key Learnings</h4>
                  <ul className="space-y-3">
                    {project.learnings.map((learning, i) => (
                      <motion.li
                        key={i}
                        className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 text-white/70"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <div className="flex-shrink-0 mt-0.5 text-emerald-400">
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
                        className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 text-white/70"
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
                        className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 text-white/70"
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
          <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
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
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 hover:border-white/20 transition-all"
            >
              <Github className="h-5 w-5" />
              Source Code
            </a>
            <a
              href={project.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 font-semibold text-sm hover:bg-white/10 hover:border-white/20 transition-all"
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