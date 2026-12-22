import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Navbar } from "@/components/Navbar"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Vinit Singh — Creative Engineer",
    template: "%s | Vinit Singh",
  },
  description: "B.Tech CSE '25 @ IET DAVV. Building browser-native systems: APEX (HFT), NEXUS (CI/CD), ROUTEX (Routing), SYNCHRO (CRDTs). WebGPU, WebRTC, WASM, CRDTs.",
  keywords: [
    "Vinit Singh",
    "Creative Engineer",
    "Full Stack Developer",
    "WebGPU",
    "WebRTC",
    "WASM",
    "CRDTs",
    "Distributed Systems",
    "High Frequency Trading",
    "CI/CD",
    "Route Optimization",
    "Real-time Collaboration",
  ],
  authors: [{ name: "Vinit Singh", url: "https://vinit.dev" }],
  creator: "Vinit Singh",
  publisher: "Vinit Singh",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vinit.dev",
    siteName: "Vinit Singh — Creative Engineer",
    title: "Vinit Singh — Creative Engineer",
    description: "Building browser-native systems that shouldn't exist. APEX, NEXUS, ROUTEX, SYNCHRO.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vinit Singh Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinit Singh — Creative Engineer",
    description: "Building browser-native systems that shouldn't exist.",
    images: ["/og-image.png"],
    creator: "@iamvxnit",
  },
  verification: {
    google: "google-site-verification-code",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050810" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
      </head>
      <body className="min-h-full flex flex-col bg-[#050810] text-white">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-white/10 py-8 px-6">
            <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
              <p>Built with Next.js 15, React 19, Three.js, Framer Motion & Tailwind CSS</p>
              <div className="flex items-center gap-6">
                <a href="https://github.com/iamvxnit" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">GitHub</a>
                <a href="https://linkedin.com/in/iamvxnit" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">LinkedIn</a>
                <a href="https://twitter.com/iamvxnit" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">Twitter</a>
                <a href="https://instagram.com/iamvxnit" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">Instagram</a>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}