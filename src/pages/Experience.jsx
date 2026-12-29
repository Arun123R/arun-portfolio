import { useEffect, useRef, useState } from "react"
import { AppStorys, Story, Widget } from "@appstorys/react-web"
import {
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "../components/motion/MotionPrimitives"
import { ChevronDownIcon } from "../components/Icons"

const EXPERIENCES = [
  {
    id: "appversal",
    index: "01",
    company: "AppVersal | Noida, India",
    role: "React Developer",
    period: "December 2025 – Present",
    current: true,
    tags: ["React.js", "TypeScript", "UI/UX", "Accessibility"],
    points: [
      "Architect and optimize critical interactive web modules using React.js and TypeScript, establishing solid type-safety guidelines across features.",
      "Collaborate daily with UI/UX designers and backend developers to translate design mockups into pixel-perfect, accessible components.",
      "Enhance state management patterns and refactor legacy code to improve application stability and component reusability.",
    ],
  },
  {
    id: "techtok4u",
    index: "02",
    company: "TechTok4U Pvt. Ltd. | Greater Noida, India",
    role: "Full Stack Web Developer – MERN Stack (Intern)",
    period: "September 2025 – December 2025",
    current: false,
    tags: ["MongoDB", "Express", "React", "Node.js", "Git/GitHub"],
    points: [
      "Developed end-to-end features utilizing the MERN stack (MongoDB, Express, React, Node.js) for scalable client use cases.",
      "Built lightweight, highly responsive interface structures, helping reduce code redundancy across multiple core modules.",
      "Maintained code consistency and team alignment by utilizing Git/GitHub workflows for daily version control and feature branching.",
    ],
  },
]

function Experience() {
  const [expandedIds, setExpandedIds] = useState(() =>
    EXPERIENCES.map((e) => e.id)
  )
  const timelineRef = useRef(null)
  const [lineProgress, setLineProgress] = useState(0)

  useEffect(() => {
    AppStorys.trackScreen("Arun Experience Page")
  }, [])

  // Scroll-linked progressive timeline line
  useEffect(() => {
    let ticking = false
    const update = () => {
      const el = timelineRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const start = window.innerHeight * 0.8
      const total = rect.height + window.innerHeight * 0.25
      const current = start - rect.top
      const pct = Math.max(0, Math.min(1, current / Math.max(total, 1)))
      setLineProgress(pct)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const toggleItem = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section className="relative bg-[#09090b] text-zinc-100 px-6 md:px-10 py-24 md:py-32 border-t border-white/[0.06]">
      <div data-as-id="nav_Experience_story">
        <Story />
      </div>

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          index="04"
          eyebrow="Experience"
          title="Career"
          accentWord="progression."
        />

        {/* Interactive Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12 md:pl-16">
          {/* Base Track Line */}
          <div
            className="absolute left-[11px] sm:left-[15px] md:left-[19px] top-3 bottom-3 w-[1px] bg-white/[0.08]"
            aria-hidden="true"
          />

          {/* Scroll-linked Progressive Beam */}
          <div
            className="absolute left-[11px] sm:left-[15px] md:left-[19px] top-3 bottom-3 w-[1px] bg-gradient-to-b from-violet-300 via-purple-400 to-indigo-400 origin-top"
            style={{
              transform: `scaleY(${lineProgress})`,
              transition: "transform 120ms linear",
            }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-8">
            {EXPERIENCES.map((exp, idx) => {
              const isOpen = expandedIds.includes(exp.id)
              return (
                <div key={exp.id} className="relative">
                  {/* Timeline Node */}
                  <div
                    className="absolute -left-8 sm:-left-12 md:-left-16 top-8 flex items-center justify-center w-6 sm:w-8 md:w-10"
                    aria-hidden="true"
                  >
                    {exp.current ? (
                      <span className="relative flex h-3.5 w-3.5">
                        <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-violet-300/70" />
                        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-violet-300 ring-4 ring-[#09090b]" />
                      </span>
                    ) : (
                      <span className="h-3 w-3 rounded-full bg-[#09090b] border-2 border-zinc-500 ring-4 ring-[#09090b]" />
                    )}
                  </div>

                  <Reveal delay={idx * 110} y={22}>
                    <SpotlightCard
                      className={`rounded-2xl border bg-[#111114]/85 transition-colors duration-300 ${
                        exp.current
                          ? "border-violet-300/20"
                          : "border-white/[0.08]"
                      }`}
                    >
                      {/* Clickable Header */}
                      <button
                        type="button"
                        onClick={() => toggleItem(exp.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left p-6 sm:p-8 flex flex-col md:flex-row md:items-start justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono text-xs text-violet-300/80">
                              {exp.index}
                            </span>
                            {exp.current && (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] bg-emerald-400/10 text-emerald-300 border border-emerald-400/25">
                                Present
                              </span>
                            )}
                          </div>

                          <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-zinc-100">
                            {exp.company}
                          </h3>

                          <p className="text-base sm:text-lg text-violet-300 font-medium">
                            {exp.role}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 md:flex-col md:items-end shrink-0">
                          <span className="font-mono text-xs sm:text-sm text-zinc-400 px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03]">
                            {exp.period}
                          </span>
                          <span
                            className={`inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/[0.1] text-zinc-400 transition-transform duration-300 ${
                              isOpen ? "rotate-180 text-violet-300" : ""
                            }`}
                          >
                            <ChevronDownIcon />
                          </span>
                        </div>
                      </button>

                      {/* Smooth Expandable Details */}
                      <div
                        className="grid transition-all duration-400 ease-out"
                        style={{
                          gridTemplateRows: isOpen ? "1fr" : "0fr",
                        }}
                      >
                        <div className="overflow-hidden">
                          <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 border-t border-white/[0.06]">
                            <ul className="space-y-4 mt-5">
                              {exp.points.map((point, pIdx) => (
                                <li
                                  key={pIdx}
                                  className="flex items-start gap-3.5 text-sm sm:text-base text-zinc-300 leading-relaxed"
                                >
                                  <span
                                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-violet-300/70 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex flex-wrap gap-2 mt-7">
                              {exp.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-3 py-1 rounded-full font-mono text-[11px] text-zinc-300 border border-white/[0.08] bg-white/[0.03]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Widget Inside Experience Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_in_experience"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>
    </section>
  )
}

export default Experience
