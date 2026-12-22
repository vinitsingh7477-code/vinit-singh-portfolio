"use client"

import { motion } from "framer-motion"
import { SkillsConstellation } from "./three/HeroObjects"
import { cn } from "@/lib/utils"
import { PERSONAL } from "@/data/personal"
import { PROJECTS, ProjectType } from "@/data/projects"
import { SthapatiSymbol, NirmanSymbol, MargSymbol, SetuSymbol } from "@/components/ProjectSymbols"

// Project Symbol Component
function ProjectSymbol({ project, size = 28 }: { project: ProjectType; size?: number }) {
  const symbols: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
    sthapati: SthapatiSymbol,
    nirman: NirmanSymbol,
    marg: MargSymbol,
    setu: SetuSymbol,
  }
  const Symbol = symbols[project.id]
  return Symbol ? <Symbol size={size} /> : null
}

const skillCategories = [
  {
    name: "Languages",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ),
    skills: PERSONAL.skills.languages,
    gradient: "from-[var(--color-primary-500)] to-[var(--color-brass-500)]",
    from: "var(--color-primary-500)",
    to: "var(--color-brass-500)",
  },
  {
    name: "Frontend",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 6v6l4 2"></path>
      </svg>
    ),
    skills: PERSONAL.skills.frontend,
    gradient: "from-[var(--color-steel-500)] to-[var(--color-copper-500)]",
    from: "var(--color-steel-500)",
    to: "var(--color-copper-500)",
  },
  {
    name: "Backend",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"></rect>
        <path d="M8 21h8"></path>
        <path d="M12 17v4"></path>
      </svg>
    ),
    skills: PERSONAL.skills.backend,
    gradient: "from-[var(--color-copper-500)] to-[var(--color-primary-500)]",
    from: "var(--color-copper-500)",
    to: "var(--color-primary-500)",
  },
  {
    name: "Infrastructure",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"></rect>
        <path d="M6 9h12"></path>
        <path d="M10 15h4"></path>
      </svg>
    ),
    skills: PERSONAL.skills.infrastructure,
    gradient: "from-[var(--color-brass-500)] to-[var(--color-steel-500)]",
    from: "var(--color-brass-500)",
    to: "var(--color-steel-500)",
  },
  {
    name: "Algorithms & Systems",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M12 1v2"></path>
        <path d="M12 21v2"></path>
        <path d="M4.22 4.22l1.42 1.42"></path>
        <path d="M18.36 18.36l1.42 1.42"></path>
        <path d="M1 12h2"></path>
        <path d="M21 12h2"></path>
        <path d="M4.22 19.78l1.42-1.42"></path>
        <path d="M18.36 5.64l1.42-1.42"></path>
      </svg>
    ),
    skills: PERSONAL.skills.algorithms,
    gradient: "from-[var(--color-primary-500)] to-[var(--color-copper-500)]",
    from: "var(--color-primary-500)",
    to: "var(--color-copper-500)",
  },
]

export function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 lg:py-28 px-6"
      aria-labelledby="skills-heading"
    >
      {/* Background Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_10%_50%,rgba(212,114,58,0.03),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_90%_60%,rgba(74,166,134,0.02),transparent)]" />

      <div className="mx-auto max-w-7xl">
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
            Technical Foundation
          </span>
          <h2
            id="skills-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4"
          >
            Structural <span className="text-gradient-primary">Elements</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/50">
            Deep expertise across the stack — from GPU compute shaders to distributed consensus. 
            Every skill battle-tested in production. Civil precision, code architecture.
          </p>
        </motion.div>

        {/* 3D Structural Constellation */}
        <motion.div
          className="relative mb-16 lg:mb-20"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 0.8 }}
          style={{ minHeight: "500px" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-500)]/3 via-transparent to-[var(--color-copper-500)]/3 rounded-3xl" />
          <SkillsConstellation />
        </motion.div>

        {/* Skills Grid — Structural Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.name}
              className="relative overflow-hidden rounded-xl surface-1 p-6 hover:border-[var(--color-primary-500)]/30 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.3 + catIndex * 0.1, duration: 0.6 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl surface-2 text-2xl">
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
                        <span className="text-sm font-semibold text-[var(--color-primary-400)]">{skill.level}%</span>
                      </div>
                      <div className="relative h-2 surface-3 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${category.from}, ${category.to})`,
                          }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ delay: 0.5 + catIndex * 0.1 + skillIndex * 0.05, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                        />
                        {/* Glow effect */}
                        <div
                          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{
                            background: `linear-gradient(90deg, ${category.from}00, ${category.from}40, ${category.from}00)`,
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
          ))}
        </div>

        {/* Skill-to-Project Mapping Table */}
        <motion.div
          className="relative rounded-2xl p-8 lg:p-12 overflow-hidden"
          style={{ 
            background: 'linear-gradient(135deg, rgba(212,114,58,0.05), rgba(74,166,134,0.03))',
            border: '1px solid rgba(212,114,58,0.15)'
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="mx-auto max-w-5xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase text-white/40 mb-4"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  Skill → Project Mapping
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  Where Each Skill Gets Demonstrated
                </h3>
                <p className="text-white/50">
                  Every skill listed above is proven in production across these four systems.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left py-3 px-4 font-semibold text-white/40 uppercase tracking-wider">Skill</th>
                    {PROJECTS.map((p) => (
                      <th key={p.id} className="text-center py-3 px-4 font-semibold text-white/70" style={{ color: p.color.primary }}>
                        <div className="flex items-center justify-center gap-1">
                          <ProjectSymbol project={p} size={28} />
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
                    <tr key={skill} className="border-b border-white/5 hover:bg-white/3 transition-colors">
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
          className="mt-16 rounded-2xl p-8 lg:p-12 text-center"
          style={{ 
            background: 'linear-gradient(135deg, rgba(74,166,134,0.05), rgba(212,114,58,0.03))',
            border: '1px solid rgba(74,166,134,0.15)'
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase text-white/40 mb-4"
            style={{ background: 'rgba(74,166,134,0.1)', border: '1px solid rgba(74,166,134,0.2)' }}>
            Currently Reinforcing
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Continuous Reinforcement
          </h3>
          <p className="mx-auto max-w-xl text-white/50 mb-6">
            Currently diving deeper into Rust for systems programming, WebGPU for next-gen graphics,
            and AI/ML integration for intelligent infrastructure.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {["Rust", "WebGPU", "WASM", "AI/ML", "Tauri", "Electron", "eBPF", "io_uring", "CUDA", "Verilog"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded text-sm text-white/70 transition-colors hover:text-white hover:border-[var(--color-primary-500)]/50"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.04)' }}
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