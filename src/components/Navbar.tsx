"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Sun, Moon, Code } from "@/components/Icons"
import { useTheme } from "./ThemeProvider"
import { cn } from "@/lib/utils"
import { PERSONAL } from "@/data/personal"

const navItems = [
  { href: "#work", label: "Systems" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/80 dark:bg-[#050810]/80 backdrop-blur-md border-b border-white/10 dark:border-white/5"
          : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="mx-auto max-w-7xl px-6 py-4" aria-label="Main navigation">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="#"
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-white"
            aria-label="Go to homepage"
          >
            <Code className="h-7 w-7 text-purple-400" />
            <span className="hidden sm:block">{PERSONAL.name}</span>
          </Link>

          {/* Desktop Navigation - Clean */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-white/70 hover:text-white transition-colors after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-purple-400 after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}

            {/* CTA Button - Subtle */}
            <Link
              href="#contact"
              className="px-4 py-2 text-sm font-semibold text-white/80 bg-white/5 dark:bg-white/5 backdrop-blur border border-white/10 dark:border-white/5 rounded-full hover:bg-white/10 dark:hover:bg-white/10 hover:border-white/20 dark:hover:border-white/20 transition-all"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white/5 dark:bg-white/5"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="md:hidden overflow-hidden bg-white/5 dark:bg-white/5 backdrop-blur-md border-t border-white/10 dark:border-white/5 mt-4 rounded-lg"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-4 space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-3 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  {/* Theme Toggle in Mobile Menu */}
                  <button
                    onClick={toggleTheme}
                    className="flex items-center gap-2 px-3 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                  >
                    {theme === "dark" ? (
                      <>
                        <Sun className="h-5 w-5 text-yellow-400" />
                        <span>Light</span>
                      </>
                    ) : (
                      <>
                        <Moon className="h-5 w-5 text-blue-400" />
                        <span>Dark</span>
                      </>
                    )}
                  </button>
                  <Link
                    href="#contact"
                    className="px-4 py-2 text-sm font-semibold text-white bg-purple-500/20 border border-purple-500/50 rounded-full hover:bg-purple-500/30 hover:border-purple-500 transition-all text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}