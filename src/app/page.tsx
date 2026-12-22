import { Hero } from "@/components/Hero"
import { Work } from "@/components/Work"
import { Skills } from "@/components/Skills"
import { About } from "@/components/About"
import { Contact } from "@/components/Contact"

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#050810]">
      <Hero />
      <Work />
      <Skills />
      <About />
      <Contact />
    </div>
  )
}