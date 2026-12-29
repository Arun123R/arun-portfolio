import { useLocation, useNavigate } from "react-router-dom"
import { ArrowUp, ArrowUpRight, GithubIcon, LinkedinIcon } from "./Icons"

function Footer() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleSectionLink = (e, sectionId, fallbackRoute) => {
    e.preventDefault()
    if (location.pathname === "/") {
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ behavior: "smooth" })
        return
      }
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    navigate(fallbackRoute)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative bg-[#09090b] text-zinc-100 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <h2 className="font-['Pinyon_Script'] text-4xl md:text-5xl text-zinc-100 tracking-wide">
              Arun's Portfolio
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Frontend Developer crafting responsive, accessible web interfaces
              with React and Tailwind CSS.
            </p>
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
                Open to Opportunities
              </span>
            </div>
          </div>

          {/* Navigation Column 1 */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Navigate
            </span>
            <a
              href="#home"
              onClick={(e) => handleSectionLink(e, "home", "/")}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors w-fit"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => handleSectionLink(e, "about", "/about")}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors w-fit"
            >
              About
            </a>
            <a
              href="#projects"
              onClick={(e) => handleSectionLink(e, "projects", "/projects")}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors w-fit"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => handleSectionLink(e, "contact", "/contact")}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors w-fit"
            >
              Contact
            </a>
          </div>

          {/* Navigation Column 2 */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Explore
            </span>
            <a
              href="#education"
              onClick={(e) => handleSectionLink(e, "education", "/education")}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors w-fit"
            >
              Education
            </a>
            <a
              href="#experience"
              onClick={(e) => handleSectionLink(e, "experience", "/experience")}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors w-fit"
            >
              Experience
            </a>
            <a
              href="https://github.com/Arun123R"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-violet-300 transition-colors w-fit"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-0.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </a>
            <a
              href="https://linkedin.com/in/arun-kumar-14nov"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-violet-300 transition-colors w-fit"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-0.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </a>
          </div>

          {/* Info Column */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Details
            </span>
            <p className="text-sm text-zinc-300">Noida, India</p>
            <p className="text-sm text-zinc-400">Frontend Developer</p>
            <p className="text-sm text-zinc-400">React & Tailwind CSS</p>
            <p className="text-sm text-zinc-400">Open to Opportunities</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-zinc-500 text-center sm:text-left">
            © 2026 | www.arunkumarsportfolio.com | All rights reserved
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 hover:text-violet-300 transition-colors"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/[0.1] group-hover:border-violet-300/50 group-hover:-translate-y-0.5 transition-all">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
