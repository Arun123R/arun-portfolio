import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  ArrowUpRight,
  CloseIcon,
  GithubIcon,
  LinkedinIcon,
  MenuIcon,
} from "./Icons"

const NAV_ITEMS = [
  { label: "Home", to: "/", asId: "Home_page_tab" },
  { label: "About", to: "/about", asId: "About_page_tab" },
  { label: "Education", to: "/education", asId: "Education_page_tab" },
  { label: "Projects", to: "/projects", asId: "Projects_page_tab" },
  { label: "Experience", to: "/experience", asId: "Experience_page_tab" },
  { label: "Contact", to: "/contact", asId: "Contact_page_tab" },
]

function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuPath, setMenuPath] = useState(null)
  const menuOpen = menuPath === location.pathname

  const setMenuOpen = (value) => {
    setMenuPath((prev) => {
      const currentlyOpen = prev === location.pathname
      const nextOpen = typeof value === "function" ? value(currentlyOpen) : value
      return nextOpen ? location.pathname : null
    })
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuPath(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-200 ${
          scrolled || menuOpen
            ? "bg-[#09090b]/85 backdrop-blur-md border-b border-white/[0.07]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav
          className="max-w-6xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between"
          aria-label="Primary Navigation"
        >
          {/* Clean Brand Name */}
          <Link
            to="/"
            className="text-lg font-semibold tracking-tight text-zinc-100 hover:text-white transition-colors"
          >
            Arun Kumar
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.to
              return (
                <li key={item.to} data-as-id={item.asId}>
                  <Link
                    to={item.to}
                    className={`text-sm transition-colors duration-200 ${
                      isActive
                        ? "text-white font-medium"
                        : "text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Desktop Resume Link */}
          <a
            href="/Arun_Kumar_Resume_A3.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/[0.1] text-zinc-200 hover:text-white transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-200 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className="absolute inset-0 bg-[#09090b]/98"
          onClick={() => setMenuOpen(false)}
        />

        <div className="relative z-10 h-full flex flex-col justify-between pt-24 pb-10 px-6 overflow-y-auto">
          <ul className="flex flex-col border-t border-white/[0.08]">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.to
              return (
                <li
                  key={item.to}
                  data-as-id={item.asId}
                  className="border-b border-white/[0.08]"
                >
                  <Link
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between py-4 text-xl font-medium transition-colors ${
                      isActive ? "text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-600" />
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="space-y-5 pt-8">
            <a
              href="/Arun_Kumar_Resume_A3.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-lg bg-zinc-100 text-[#09090b] font-medium text-sm hover:bg-white transition-colors"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="flex items-center justify-between text-sm text-zinc-400">
              <span>Noida, India</span>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/Arun123R"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com/in/arun-kumar-14nov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
