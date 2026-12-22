"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Mail, 
  Github, 
  Linkedin, 
  Twitter, 
  Send, 
  MessageSquare, 
  Code2, 
  Briefcase, 
  Heart, 
  MapPin, 
  Phone, 
  Instagram 
} from "@/components/Icons"
import { cn } from "@/lib/utils"
import { PERSONAL } from "@/data/personal"

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: PERSONAL.contact.email,
    href: `mailto:${PERSONAL.contact.email}`,
    description: "Best way to reach me",
  },
  {
    icon: Phone,
    title: "Phone",
    value: PERSONAL.contact.phone,
    href: `tel:${PERSONAL.contact.phone}`,
    description: "Available 10AM–7PM IST",
  },
  {
    icon: Github,
    title: "GitHub",
    value: PERSONAL.social.github,
    href: PERSONAL.contact.github,
    description: "Open source & projects",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: PERSONAL.social.linkedin,
    href: PERSONAL.contact.linkedin,
    description: "Professional network",
  },
  {
    icon: Twitter,
    title: "Twitter",
    value: PERSONAL.social.twitter,
    href: PERSONAL.contact.twitter,
    description: "Thoughts & updates",
  },
  {
    icon: Instagram,
    title: "Instagram",
    value: PERSONAL.social.instagram,
    href: PERSONAL.contact.instagram,
    description: "Behind the scenes",
  },
]

const inquiryTypes = [
  { value: "freelance", label: "Freelance Project", icon: Briefcase, description: "Custom development, consulting" },
  { value: "fulltime", label: "Full-time Role", icon: Briefcase, description: "Senior/Lead positions (2025 grad)" },
  { value: "collaboration", label: "Open Source", icon: Code2, description: "Contributions, collaborations" },
  { value: "other", label: "Other", icon: Heart, description: "Coffee chat, speaking, etc." },
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "freelance",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("submitting")
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    // In production, replace with actual API call
    // const response = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
    
    setStatus("success")
    setFormData({ name: "", email: "", type: "freelance", message: "" })
    
    setTimeout(() => setStatus("idle"), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 lg:py-40 px-6 bg-gradient-to-b from-white/5 via-transparent to-transparent dark:from-white/5"
      aria-labelledby="contact-heading"
    >
      {/* Background Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_10%_50%,rgba(168,85,247,0.06),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_90%_60%,rgba(6,182,212,0.05),transparent)]" />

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
            Get In Touch
          </span>
          <h2
            id="contact-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
          >
            Let's Build{" "}
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
              Something Great
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/60">
            Have a project in mind? I'm always open to discussing new opportunities,
            interesting problems, or just having a chat about technology.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info & Form */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            {/* Contact Methods */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Direct Contact</h3>
              <div className="space-y-3">
                {contactInfo.map((item) => (
                  <motion.a
                    key={item.title}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 dark:bg-white/5 backdrop-blur border border-white/10 dark:border-white/5 hover:border-purple-500/30 hover:bg-white/10 dark:hover:bg-white/10 transition-all"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                  >
                    <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover:bg-purple-500/20 group-hover:border-purple-500/40 transition-all">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white group-hover:text-purple-400 transition-colors">
                        {item.title}
                      </p>
                      <p className="text-sm text-white/60 truncate">{item.value}</p>
                    </div>
                    <p className="text-xs text-white/40 whitespace-nowrap">{item.description}</p>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Inquiry Types */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">What's this about?</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {inquiryTypes.map((type) => (
                  <label
                    key={type.value}
                    className="group relative cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="type"
                      value={type.value}
                      checked={formData.type === type.value}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className={cn(
                      "relative p-4 rounded-xl bg-white/5 dark:bg-white/5 backdrop-blur border transition-all",
                      formData.type === type.value
                        ? "border-purple-500/50 bg-purple-500/10 shadow-lg shadow-purple-500/10"
                        : "border-white/10 hover:border-purple-500/30"
                    )}>
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "p-2 rounded-lg transition-all",
                          formData.type === type.value
                            ? "bg-purple-500/20 border border-purple-500/30 text-purple-400"
                            : "bg-white/5 border border-white/10 text-white/60 group-hover:border-purple-500/30 group-hover:text-purple-400"
                        )}>
                          <type.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium text-white">{type.label}</p>
                          <p className="text-xs text-white/50">{type.description}</p>
                        </div>
                      </div>
                      {/* Selected indicator */}
                      <motion.div
                        className="absolute inset-0 rounded-xl border-2 border-purple-500/50 pointer-events-none"
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: formData.type === type.value ? 1 : 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 border border-purple-500/20">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/20 border border-purple-500/30">
                  <MessageSquare className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">Currently Available</p>
                  <p className="text-sm text-white/60">Open for freelance & full-time opportunities (Graduating 2025)</p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <MapPin className="h-6 w-6 text-white/60" />
                </div>
                <div>
                  <p className="font-semibold text-white">Based In</p>
                  <p className="text-sm text-white/60">{PERSONAL.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="relative rounded-2xl bg-white/5 dark:bg-white/5 backdrop-blur-md border border-white/10 dark:border-white/5 p-6 lg:p-8 overflow-hidden">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5" />
              
              <form onSubmit={handleSubmit} className="relative space-y-6" noValidate>
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                    Your Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={cn(
                        "w-full px-4 py-3.5 rounded-xl bg-white/5 dark:bg-white/5 border transition-all",
                        "placeholder:text-white/30",
                        "focus:outline-none focus:ring-2 focus:ring-purple-500/50",
                        focusedField === "name"
                          ? "border-purple-500/50 bg-white/10 dark:bg-white/10"
                          : "border-white/10 hover:border-white/20",
                        formData.name && "bg-white/10 dark:bg-white/10"
                      )}
                      placeholder="Vinit Singh"
                    />
                    <motion.div
                      className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      animate={{ opacity: formData.name ? 1 : 0, scale: formData.name ? 1 : 0.5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <svg className="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={cn(
                        "w-full px-4 py-3.5 rounded-xl bg-white/5 dark:bg-white/5 border transition-all",
                        "placeholder:text-white/30",
                        "focus:outline-none focus:ring-2 focus:ring-purple-500/50",
                        focusedField === "email"
                          ? "border-purple-500/50 bg-white/10 dark:bg-white/10"
                          : "border-white/10 hover:border-white/20",
                        formData.email && "bg-white/10 dark:bg-white/10"
                      )}
                      placeholder="vinitsingh7477@gmail.com"
                    />
                    <motion.div
                      className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      animate={{ opacity: formData.email ? 1 : 0, scale: formData.email ? 1 : 0.5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <svg className="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      required
                      rows={5}
                      className={cn(
                        "w-full px-4 py-3.5 rounded-xl bg-white/5 dark:bg-white/5 border transition-all resize-none",
                        "placeholder:text-white/30",
                        "focus:outline-none focus:ring-2 focus:ring-purple-500/50",
                        focusedField === "message"
                          ? "border-purple-500/50 bg-white/10 dark:bg-white/10"
                          : "border-white/10 hover:border-white/20",
                        formData.message && "bg-white/10 dark:bg-white/10"
                      )}
                      placeholder="Tell me about your project, timeline, budget, or just say hi..."
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={status === "submitting"}
                  className={cn(
                    "relative w-full px-6 py-4 rounded-xl font-semibold text-white overflow-hidden",
                    "bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500",
                    "hover:from-purple-400 hover:via-pink-400 hover:to-cyan-400",
                    "focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#050810]",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "transition-all duration-300"
                  )}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {status === "submitting" ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : status === "success" ? (
                      <>
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Message Sent!
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-5 w-5" />
                      </>
                    )}
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 opacity-0 hover:opacity-100 transition-opacity" />
                </motion.button>

                {/* Success Toast */}
                <AnimatePresence>
                  {status === "success" && (
                    <motion.div
                      className="fixed bottom-6 right-6 z-50 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center gap-2 shadow-lg"
                      initial={{ opacity: 0, y: 20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Thanks! I'll get back to you within 24 hours.
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}