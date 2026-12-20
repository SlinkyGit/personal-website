import Link from "next/link"
import { Mail } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"

export function HeroSection() {
  return (
    <header className="pt-14 pb-10 md:pt-20 md:pb-12 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 duration-700">
      <h1 className="text-3xl md:text-4xl font-medium tracking-tight">Nikhil Solanki</h1>
      <div className="mt-6 space-y-4 text-base md:text-lg text-foreground/90 leading-relaxed">
        <p>
          I’m a software and machine learning engineer with a background in computer
          science and mathematics. I’m pursuing my M.S. in Computer Science at Georgia
          Tech, specializing in machine learning.
        </p>
        <p>
          At <Link href="#experience" className="text-accent hover:underline underline-offset-4">MIQA</Link>,
          I work on merchant intelligence, transaction classification, and backend
          infrastructure. Outside of work, I’m especially interested in how deep
          neural networks and language models learn and generalize.
        </p>
        <p className="text-muted-foreground italic">
          I’m exploring opportunities in software engineering, machine learning, and applied AI.
        </p>
      </div>
      <div className="mt-6 flex items-center gap-5 text-muted-foreground">
        <a href="https://github.com/SlinkyGit" target="_blank" rel="noopener noreferrer"
          className="hover:text-accent transition-colors" aria-label="GitHub">
          <FaGithub className="size-5" />
        </a>
        <a href="https://www.linkedin.com/in/nikhi1solanki/" target="_blank" rel="noopener noreferrer"
          className="hover:text-accent transition-colors" aria-label="LinkedIn">
          <FaLinkedin className="size-5" />
        </a>
        <a href="mailto:nikhil.u.solanki@gmail.com" className="hover:text-accent transition-colors" aria-label="Email">
          <Mail className="size-5" />
        </a>
      </div>
    </header>
  )
}
