import { useEffect, useRef, useState } from "react"
import { AppStorys, Story } from "@appstorys/react-web"
import {
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "../components/motion/MotionPrimitives"
import {
  ArrowUpRight,
  CarouselIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GridIcon,
} from "../components/Icons"

/* ---- Bespoke Interactive Mini UI Previews for Existing Projects ---- */

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function getWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line: [a, b, c] }
    }
  }
  return null
}

function TicTacToePreview() {
  const [board, setBoard] = useState([
    "X", null, "O",
    null, "X", null,
    "O", null, "X",
  ])
  const [xTurn, setXTurn] = useState(true)
  const result = getWinner(board)
  const isDraw = !result && board.every(Boolean)

  const handleCell = (idx) => {
    if (result || board[idx]) {
      // Quick restart on click after game over
      if (result || isDraw) {
        setBoard(Array(9).fill(null))
        setXTurn(true)
      }
      return
    }
    const next = [...board]
    next[idx] = xTurn ? "X" : "O"
    setBoard(next)
    setXTurn(!xTurn)
  }

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center bg-[#0d0d12] bg-dot-pattern p-6 select-none">
      <div className="flex items-center justify-between w-full max-w-[200px] mb-3 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-zinc-400">
          {result
            ? `${result.player} wins`
            : isDraw
              ? "Draw"
              : `Turn: ${xTurn ? "X" : "O"}`}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setBoard(Array(9).fill(null))
            setXTurn(true)
          }}
          className="text-violet-300/80 hover:text-violet-200 transition-colors cursor-pointer"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 w-full max-w-[200px]">
        {board.map((val, idx) => {
          const isWinning = result?.line.includes(idx)
          return (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleCell(idx)
              }}
              aria-label={`Tic Tac Toe cell ${idx + 1}`}
              className={`aspect-square rounded-lg border flex items-center justify-center font-mono text-xl font-semibold transition-all duration-200 cursor-pointer ${
                isWinning
                  ? "border-violet-300/70 bg-violet-300/20 text-violet-200 shadow-[0_0_20px_rgba(196,181,253,0.28)]"
                  : "border-white/[0.09] bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
              } ${val === "O" ? "text-sky-300/90" : "text-zinc-100"}`}
            >
              {val}
            </button>
          )
        })}
      </div>
      <span className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
        Interactive Preview
      </span>
    </div>
  )
}

function HotstarPreview() {
  return (
    <div className="relative h-full w-full flex flex-col justify-between bg-gradient-to-br from-[#0e1428] via-[#0c0d14] to-[#09090b] p-5 overflow-hidden select-none">
      {/* Subtle Top App Bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-md bg-gradient-to-tr from-blue-500 to-violet-400 flex items-center justify-center text-[10px] font-bold text-white">
            ★
          </span>
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-zinc-300">
            Stream UI
          </span>
        </div>
        {/* Search Input Mock */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.1] bg-white/[0.04] w-32 sm:w-40">
          <span className="w-2 h-2 rounded-full border border-zinc-400 shrink-0" />
          <span className="text-[10px] text-zinc-500 truncate">Search...</span>
        </div>
      </div>

      {/* Featured Banner */}
      <div className="my-4 rounded-xl border border-white/[0.08] bg-gradient-to-r from-indigo-500/20 via-violet-500/10 to-transparent p-4">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-sky-300/90">
          Featured · Responsive
        </span>
        <div className="mt-1.5 h-3 w-2/3 rounded bg-white/80" />
        <div className="mt-2 h-2 w-1/2 rounded bg-white/20" />
        <div className="mt-3 inline-flex items-center px-3 py-1 rounded-md bg-white/90 text-[#09090b] text-[9px] font-semibold uppercase tracking-wider">
          Watch Now
        </div>
      </div>

      {/* Poster Strip */}
      <div className="grid grid-cols-4 gap-2.5">
        {[
          "from-blue-500/30 to-indigo-900/40",
          "from-violet-500/30 to-purple-900/40",
          "from-sky-500/25 to-slate-900/50",
          "from-fuchsia-500/25 to-zinc-900/50",
        ].map((grad, idx) => (
          <div
            key={idx}
            className={`aspect-[3/4] rounded-lg border border-white/[0.08] bg-gradient-to-b ${grad} transition-transform duration-300 group-hover:translate-y-[-2px]`}
          />
        ))}
      </div>
    </div>
  )
}

function PortfolioPreview() {
  return (
    <div className="relative h-full w-full flex flex-col justify-between bg-[#0b0b0f] bg-grid-pattern p-5 overflow-hidden select-none">
      {/* Mini Browser Chrome */}
      <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-white/[0.08] bg-[#141418]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
        </div>
        <span className="font-mono text-[9px] text-zinc-500 truncate px-2">
          arun-portfolio-blush.vercel.app
        </span>
        <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
      </div>

      {/* Mini Hero Wireframe */}
      <div className="my-4 space-y-2.5 px-1">
        <span className="inline-block px-2 py-0.5 rounded-full border border-violet-300/25 bg-violet-300/10 font-mono text-[8px] uppercase tracking-[0.2em] text-violet-300">
          Developer Portfolio
        </span>
        <p className="text-2xl sm:text-3xl font-semibold tracking-tight leading-none text-zinc-100">
          Arun{" "}
          <span className="font-serif italic font-normal text-violet-300">
            Kumar
          </span>
        </p>
        <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
        <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
      </div>

      {/* Mini Section Cards */}
      <div className="grid grid-cols-3 gap-2">
        {["About", "Projects", "Contact"].map((label) => (
          <div
            key={label}
            className="rounded-lg border border-white/[0.08] bg-[#141419] px-2.5 py-3 flex flex-col gap-1.5"
          >
            <span className="w-3 h-[2px] bg-violet-300/60" />
            <span className="font-mono text-[9px] text-zinc-400">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const PROJECTS = [
  {
    index: "01",
    title: "Tic Tac Toe",
    category: "Interactive Game",
    description:
      "A two-player interactive Tic-Tac-Toe game with winning condition logic and restart functionality.",
    skills: ["HTML", "CSS", "JavaScript"],
    codeUrl: "#",
    liveUrl: "#",
    preview: <TicTacToePreview />,
  },
  {
    index: "02",
    title: "Hotstar Clone",
    category: "UI Clone · Frontend",
    description:
      "A Hotstar-like clone with responsive design and styled search functionality.",
    skills: ["HTML", "CSS", "JavaScript"],
    codeUrl: "#",
    liveUrl: "#",
    preview: <HotstarPreview />,
  },
  {
    index: "03",
    title: "Portfolio Website",
    category: "Personal Brand",
    description:
      "This personal portfolio website showcasing my education, projects, and contact information.",
    skills: ["HTML", "CSS", "JavaScript"],
    codeUrl: "#",
    liveUrl: "#",
    preview: <PortfolioPreview />,
  },
]

function Projects() {
  const [layout, setLayout] = useState("carousel") // "carousel" | "grid"
  const [activeIndex, setActiveIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const trackRef = useRef(null)
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false })

  useEffect(() => {
    AppStorys.trackScreen("Arun Projects Page")
  }, [])

  // Track active slide on scroll
  const handleTrackScroll = () => {
    const el = trackRef.current
    if (!el) return
    const firstCard = el.querySelector("[data-project-card]")
    if (!firstCard) return
    const cardWidth = firstCard.offsetWidth + 24
    const nextIdx = Math.round(el.scrollLeft / cardWidth)
    setActiveIndex(Math.max(0, Math.min(nextIdx, PROJECTS.length - 1)))
  }

  // Smooth mouse drag-to-scroll
  const handlePointerDown = (e) => {
    if (layout !== "carousel" || e.target.closest("button, a")) return
    const el = trackRef.current
    if (!el) return
    dragState.current = {
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
    setIsDragging(true)
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return
    const el = trackRef.current
    if (!el) return
    const x = e.pageX - el.offsetLeft
    const walk = (x - dragState.current.startX) * 1.15
    if (Math.abs(walk) > 4) dragState.current.moved = true
    el.scrollLeft = dragState.current.scrollLeft - walk
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  const handleTrackClickCapture = (e) => {
    if (dragState.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      dragState.current.moved = false
    }
  }

  const scrollToSlide = (idx) => {
    const el = trackRef.current
    if (!el) return
    const clamped = Math.max(0, Math.min(idx, PROJECTS.length - 1))
    const card = el.querySelectorAll("[data-project-card]")[clamped]
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 4, behavior: "smooth" })
    }
    setActiveIndex(clamped)
  }

  const handlePlaceholderLink = (e, url) => {
    if (url === "#") {
      e.preventDefault()
    }
  }

  return (
    <section className="relative bg-[#09090b] text-zinc-100 px-6 md:px-10 py-24 md:py-32 border-t border-white/[0.06] overflow-hidden">
      <div data-as-id="nav_Projects_story">
        <Story />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header Row with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-16">
          <SectionHeader
            index="03"
            eyebrow="Selected Work"
            title="My"
            accentWord="Projects."
            subtitle="Here are some of the projects I have worked on:"
            className="mb-0 md:mb-0"
          />

          {/* Interactive View Switch & Carousel Nav */}
          <Reveal delay={160} y={14}>
            <div className="flex items-center gap-3">
              {/* View Toggle */}
              <div className="inline-flex items-center p-1 rounded-full border border-white/[0.1] bg-white/[0.03]">
                <button
                  type="button"
                  onClick={() => setLayout("carousel")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                    layout === "carousel"
                      ? "bg-zinc-100 text-[#09090b]"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                  aria-pressed={layout === "carousel"}
                >
                  <CarouselIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Showcase</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayout("grid")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                    layout === "grid"
                      ? "bg-zinc-100 text-[#09090b]"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                  aria-pressed={layout === "grid"}
                >
                  <GridIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Grid</span>
                </button>
              </div>

              {/* Prev / Next arrows in Showcase mode */}
              {layout === "carousel" && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    className="w-9 h-9 rounded-full border border-white/[0.1] bg-white/[0.03] inline-flex items-center justify-center text-zinc-300 hover:border-violet-300/50 hover:text-violet-300 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                    aria-label="Previous project"
                  >
                    <ChevronLeftIcon />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeIndex + 1)}
                    disabled={activeIndex === PROJECTS.length - 1}
                    className="w-9 h-9 rounded-full border border-white/[0.1] bg-white/[0.03] inline-flex items-center justify-center text-zinc-300 hover:border-violet-300/50 hover:text-violet-300 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                    aria-label="Next project"
                  >
                    <ChevronRightIcon />
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Projects Track / Grid */}
        {layout === "carousel" ? (
          <>
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              onMouseDown={handlePointerDown}
              onMouseMove={handlePointerMove}
              onMouseUp={handlePointerUp}
              onMouseLeave={handlePointerUp}
              onClickCapture={handleTrackClickCapture}
              className={`flex gap-6 overflow-x-auto no-scrollbar pb-4 -mx-2 px-2 snap-x snap-mandatory ${
                isDragging ? "cursor-grabbing select-none" : "cursor-grab"
              }`}
            >
              {PROJECTS.map((project, idx) => (
                <div
                  key={project.title}
                  data-project-card
                  className="snap-start shrink-0 w-[86vw] sm:w-[440px] lg:w-[500px]"
                >
                  <Reveal delay={idx * 90} y={24} className="h-full">
                    <ProjectCard
                      project={project}
                      onPlaceholderLink={handlePlaceholderLink}
                    />
                  </Reveal>
                </div>
              ))}
            </div>

            {/* Carousel Progress Dots & Hint */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {PROJECTS.map((p, idx) => (
                  <button
                    key={p.title}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Show project ${p.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      activeIndex === idx
                        ? "w-8 bg-violet-300"
                        : "w-2 bg-white/15 hover:bg-white/30"
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Drag or scroll →
              </span>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, idx) => (
              <Reveal key={project.title} delay={idx * 90} y={24} className="h-full">
                <ProjectCard
                  project={project}
                  onPlaceholderLink={handlePlaceholderLink}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function ProjectCard({ project, onPlaceholderLink }) {
  return (
    <SpotlightCard className="group h-full flex flex-col rounded-2xl border border-white/[0.08] bg-[#111114]/90 overflow-hidden transition-colors duration-300">
      <div className="flex flex-col h-full">
        {/* Large Visual Preview Stage */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] bg-[#0b0b0f]">
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            {project.preview}
          </div>
          <span className="pointer-events-none absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-[#09090b]/80 backdrop-blur-md border border-white/[0.1] font-mono text-[10px] text-violet-300">
            {project.index}
          </span>
        </div>

        {/* Card Content */}
        <div className="flex flex-col flex-1 p-6 md:p-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 mb-2">
            {project.category}
          </span>

          <h3 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-100 group-hover:text-violet-200 transition-colors">
            {project.title}
          </h3>

          <p className="mt-3 text-sm sm:text-[15px] text-zinc-400 leading-relaxed flex-1">
            {project.description}
          </p>

          {/* Skills Labels */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="sr-only">Skills Used:</span>
            {project.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-full font-mono text-[11px] text-zinc-300 border border-white/[0.08] bg-white/[0.03]"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center gap-3">
            <a
              href={project.codeUrl}
              onClick={(e) => onPlaceholderLink(e, project.codeUrl)}
              className="group/btn flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-white/[0.12] bg-white/[0.03] text-xs font-medium text-zinc-200 hover:border-violet-300/60 hover:text-violet-200 transition-all duration-300"
            >
              <span>View Code</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>

            <a
              href={project.liveUrl}
              onClick={(e) => onPlaceholderLink(e, project.liveUrl)}
              className="group/btn flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-zinc-100 text-[#09090b] text-xs font-semibold hover:bg-violet-300 transition-all duration-300"
            >
              <span>Visit Website</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}

export default Projects
