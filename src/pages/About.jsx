import { useEffect } from "react"
import { AppStorys, Story, Widget } from "@appstorys/react-web"
import {
  Parallax,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "../components/motion/MotionPrimitives"

const QUICK_FACTS = [
  { label: "Current Role", value: "React Developer @ AppVersal" },
  { label: "Education", value: "B.Tech CSE · AKTU (2022–2026)" },
  { label: "Location", value: "Greater Noida, India" },
  { label: "Status", value: "Open to Opportunities" },
]

const SKILL_CATEGORIES = [
  {
    index: "01",
    category: "Frontend",
    description: "Building responsive, type-safe, accessible user interfaces.",
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Responsive Design",
    ],
  },
  {
    index: "02",
    category: "Backend & Data",
    description: "Full-stack MERN fundamentals for scalable web modules.",
    skills: ["Node.js", "Express.js", "MongoDB", "MERN Stack"],
  },
  {
    index: "03",
    category: "Workflow & Craft",
    description: "Clean collaboration, architecture, and maintainable systems.",
    skills: [
      "Git",
      "GitHub",
      "Component Architecture",
      "State Management",
      "UI/UX Collaboration",
      "Accessibility",
    ],
  },
]

function About() {
  useEffect(() => {
    AppStorys.trackScreen("Arun About Page")
  }, [])

  return (
    <section className="relative bg-[#09090b] text-zinc-100 px-6 md:px-10 py-24 md:py-32 border-t border-white/[0.06]">
      <div data-as-id="nav_About_story">
        <Story />
      </div>

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Crafting interfaces with"
          accentWord="clarity & intent."
        />

        {/* Editorial Two-Column Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Narrative & Facts */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal delay={80} y={20}>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-zinc-100">
                Hi, I'm Arun Kumar <span aria-hidden="true">👋</span>
              </h3>
            </Reveal>

            <Reveal delay={140} y={20}>
              <p className="text-lg sm:text-xl leading-[1.75] text-zinc-300 font-normal">
                I am a B.Tech Computer Science student at Lloyd Institute of
                Engineering and Technology (AKTU), passionate about full-stack
                development and building modern responsive web applications
                using React and Tailwind CSS.
              </p>
            </Reveal>

            <Reveal delay={200} y={20}>
              <p className="text-lg sm:text-xl leading-[1.75] text-zinc-400">
                I enjoy creating interactive user interfaces, solving real-world
                frontend problems, and continuously learning modern technologies
                to improve my development skills.
              </p>
            </Reveal>

            {/* Structured Key Facts */}
            <Reveal delay={260} y={20}>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 mt-8 border-t border-white/[0.08]">
                {QUICK_FACTS.map((fact) => (
                  <div key={fact.label} className="space-y-1.5">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                      {fact.label}
                    </dt>
                    <dd className="text-sm sm:text-base text-zinc-200 font-medium">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* RIGHT: Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <Reveal delay={180} y={24} className="w-full max-w-sm">
              <Parallax speed={0.04}>
                <figure className="group relative rounded-2xl border border-white/[0.1] bg-[#111114] p-3 overflow-hidden shadow-2xl">
                  {/* Subtle corner registration marks */}
                  <span
                    className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-violet-300/40 z-20"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute bottom-14 right-3 w-3 h-3 border-b border-r border-violet-300/40 z-20"
                    aria-hidden="true"
                  />

                  <div className="relative overflow-hidden rounded-xl aspect-[4/5] bg-zinc-900">
                    <img
                      src="/images/Arun_PassportImage.jpeg"
                      alt="Arun Kumar portrait"
                      className="w-full h-full object-cover object-top grayscale-[25%] contrast-[1.03] brightness-[0.94] transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.03]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/60 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <figcaption className="flex items-center justify-between pt-3.5 pb-1 px-1.5 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-zinc-300">Arun Kumar</span>
                    <span className="text-zinc-500">Noida, IN</span>
                  </figcaption>
                </figure>
              </Parallax>
            </Reveal>
          </div>
        </div>

        {/* Structured Skills & Technologies */}
        <div className="mt-24 md:mt-28 pt-16 border-t border-white/[0.06]">
          <Reveal delay={60} y={16}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
                  Capabilities &amp; Stack
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-zinc-100 mt-2">
                  Technologies I work with
                </h3>
              </div>
              <p className="font-mono text-xs text-zinc-500">
                Frontend-focused · Full-stack capable
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SKILL_CATEGORIES.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 90 + 100} y={20}>
                <SpotlightCard className="h-full rounded-2xl border border-white/[0.08] bg-[#111114]/80 p-6 md:p-7 transition-colors duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-zinc-100 tracking-tight">
                      {group.category}
                    </h4>
                    <span className="font-mono text-xs text-violet-300/80">
                      {group.index}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {group.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-full text-xs font-mono text-zinc-300 border border-white/[0.08] bg-white/[0.03] hover:border-violet-300/40 hover:text-violet-200 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Widget Inside About Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_in_about"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>
    </section>
  )
}

export default About
