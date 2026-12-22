"use client"

import { motion } from "framer-motion"
import { SkillsConstellation } from "./three/HeroObjects"
import { cn } from "@/lib/utils"
import { PERSONAL } from "@/data/personal"
import { PROJECTS } from "@/data/projects"

const skillCategories = [
  {
    name: "Languages",
    icon: "💻",
    skills: PERSONAL.skills.languages,
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Frontend",
    icon: "⚛️",
    skills: PERSONAL.skills.frontend,
    color: "from-cyan-500 to-blue-500",
  },
  {
    name: "Backend",
    icon: "⚙️",
    skills: PERSONAL.skills.backend,
    color: "from-emerald-500 to-teal-500",
  },
  {
    name: "Infrastructure",
    icon: "☁️",
    skills: PERSONAL.skills.infrastructure,
    color: "from-amber-500 to-orange-500",
  },
  {
    name: "Algorithms & Systems",
    icon: "🧠",
    skills: PERSONAL.skills.algorithms,
    color: "from-pink-500 to-rose-500",
  },
]

// Helper to parse gradient colors
function parseGradient(color: string) {
  const parts = color.split(' ')
  const from = parts[0]?.replace('from-', '').replace('500', '400') || 'purple-400'
  const to = parts[1]?.replace('to-', '').replace('500', '400') || 'pink-400'
  return { from, to }
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 lg:py-40 px-6 bg-gradient-to-b from-white/5 via-transparent to-transparent dark:from-white/5"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-7xl">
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
            Expertise
          </span>
          <h2
            id="skills-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
          >
            Technical{" "}
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
              Stack
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/60">
            Deep expertise across the stack — from GPU compute shaders to distributed consensus. Every skill battle-tested in production.
          </p>
        </motion.div>

        {/* 3D Constellation */}
        <motion.div
          className="relative mb-20 lg:mb-24"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 0.8 }}
          style={{ minHeight: "500px" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5 rounded-3xl" />
          <SkillsConstellation />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {skillCategories.map((category, catIndex) => {
            const { from, to } = parseGradient(category.color)
            const gradientBg = `linear-gradient(90deg, ${from}, ${to})`
            const glowBg = `linear-gradient(90deg, ${from}00, ${from}40, ${from}00)`

            return (
              <motion.div
                key={category.name}
                className="relative overflow-hidden rounded-2xl bg-white/5 dark:bg-white/5 backdrop-blur-md border border-white/10 dark:border-white/5 p-6 hover:border-purple-500/30 transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.3 + catIndex * 0.1, duration: 0.6 }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-2xl">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{category.name}</h3>
                    <p className="text-sm text-white/50">{category.skills.length} technologies</p>
                  </div>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => {
                    // Find which projects use this skill
                    const projectIds = PROJECTS.filter(p => 
                      p.techStack.core.some(t => t.toLowerCase().includes(skill.name.toLowerCase())) ||
                      p.techStack.frontend.some(t => t.toLowerCase().includes(skill.name.toLowerCase())) ||
                      p.techStack.backend.some(t => t.toLowerCase().includes(skill.name.toLowerCase())) ||
                      p.techStack.infrastructure.some(t => t.toLowerCase().includes(skill.name.toLowerCase())) ||
                      p.techStack.libraries?.some(t => t.toLowerCase().includes(skill.name.toLowerCase()))
                    ).map(p => p.id)

                    return (
                      <motion.div
                        key={skill.name}
                        className="group"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + catIndex * 0.1 + skillIndex * 0.05, duration: 0.4 }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-white">{skill.name}</span>
                          <span className="text-sm font-semibold text-purple-400">{skill.level}%</span>
                        </div>
                        <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: `linear-gradient(90deg, ${from}, ${to})` }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: 0.5 + catIndex * 0.1 + skillIndex * 0.05, duration: 1, ease: "easeOut" }}
                          />
                          {/* Glow effect */}
                          <div
                            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            style={{
                              background: `linear-gradient(90deg, ${from}00, ${from}40, ${from}00)`,
                              filter: "blur(4px)",
                            }}
                          />
                        </div>
                        {/* Project tags */}
                        <div className="flex flex-wrap gap-1 mt-2">
                          {projectIds.slice(0, 3).map((pid) => {
                            const proj = PROJECTS.find(p => p.id === pid)
                            return proj ? (
                              <span
                                key={pid}
                                className="px-2 py-0.5 rounded text-[10px] font-medium text-white/60"
                                style={{ background: `${proj.color.primary}20`, borderColor: `${proj.color.primary}40` }}
                              >
                                {proj.name}
                              </span>
                            ) : null
                          })}
                          {projectIds.length > 3 && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-medium text-white/40">
                              +{projectIds.length - 3} more
                            </span>
                          )}
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Skill-to-Project Mapping Table */}
        <motion.div
          className="relative rounded-3xl bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 border border-purple-500/20 p-8 lg:p-12 overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="mx-auto max-w-5xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium mb-4">
                  Skill → Project Mapping
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  Where Each Skill Gets Demonstrated
                </h3>
                <p className="text-white/60">
                  Every skill listed above is proven in production across these four systems.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 font-semibold text-white/50 uppercase tracking-wider">Skill</th>
                    {PROJECTS.map((p) => (
                      <th key={p.id} className="text-center py-3 px-4 font-semibold text-white/70" style={{ color: p.color.primary }}>
                        <div className="flex items-center justify-center gap-1">
                          <span className="text-lg">{p.icon}</span>
                          {p.name}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    'C / C++', 'Python', 'Java', 'TypeScript', 'Go', 'Rust',
                    'Next.js / React', 'Tailwind CSS', 'WebGPU / WGSL', 'WebRTC',
                    'Spring Boot', 'FastAPI', 'gRPC', 'GraphQL',
                    'Docker / K8s', 'PostgreSQL', 'Redis', 'Kafka',
                    'Lock-free', 'CRDTs', 'Graph Algorithms', 'GPU Computing'
                  ].map((skill) => (
                    <tr key={skill} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-3 px-4 font-medium text-white">{skill}</td>
                      {PROJECTS.map((p) => {
                        const hasSkill = p.skillsDemonstrated.some(s => s.skill.toLowerCase() === skill.toLowerCase()) ||
                          p.techStack.core.some(t => t.toLowerCase().includes(skill.toLowerCase())) ||
                          p.techStack.frontend.some(t => t.toLowerCase().includes(skill.toLowerCase())) ||
                          p.techStack.backend.some(t => t.toLowerCase().includes(skill.toLowerCase())) ||
                          p.techStack.infrastructure.some(t => t.toLowerCase().includes(skill.toLowerCase()))
                        return (
                          <td key={p.id} className="text-center py-3 px-4">
                            {hasSkill ? (
                              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white text-xs font-bold" style={{ background: p.color.gradient }}>
                                ✓
                              </span>
                            ) : (
                              <span className="text-white/10">—</span>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Learning Section */}
        <motion.div
          className="mt-20 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 border border-cyan-500/20 p-8 lg:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-4">
            Currently Exploring
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Always Learning Something New
          </h3>
          <p className="mx-auto max-w-xl text-white/60 mb-6">
            Currently diving deeper into Rust for systems programming, WebGPU for next-gen graphics,
            and AI/ML integration for intelligent applications.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {["Rust", "WebGPU", "WASM", "AI/ML", "Tauri", "Electron", "eBPF", "io_uring", "CUDA", "Verilog"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/70 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}