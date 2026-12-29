import { useEffect } from "react"
import { AppStorys, Story, Widget } from "@appstorys/react-web"
import {
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "../components/motion/MotionPrimitives"

const EDUCATION_ITEMS = [
  {
    index: "01",
    degree: "B.Tech in Computer Science",
    institution: "Lloyd Institute of Engineering and Technology, Greater Noida",
    period: "2022 – 2026 (Expected)",
    meta: "AKTU · Undergraduate",
    logo: "/images/aktulogo.png",
    logoAlt: "AKTU logo",
    widgetAfter: "widget_in_education_middle_1",
    highlight: true,
  },
  {
    index: "02",
    degree: "12th (Intermediate)",
    institution: "Shri Ram Saraswati Vidya Mandir Inter College, Budaun",
    period: "Passed in 2021 – 80.4%",
    meta: "UP Board",
    logo: "/images/upmsplogo.png",
    logoAlt: "UP Board logo",
    widgetAfter: "widget_in_education_middle_2",
    highlight: false,
  },
  {
    index: "03",
    degree: "10th (High School)",
    institution: "Shri Krishna Inter College, Budaun",
    period: "Passed in 2019 – 83.4%",
    meta: "UP Board",
    logo: "/images/upmsplogo.png",
    logoAlt: "UP Board logo",
    widgetAfter: null,
    highlight: false,
  },
]

function Education() {
  useEffect(() => {
    AppStorys.trackScreen("Arun Education Page")
  }, [])

  return (
    <section className="relative bg-[#09090b] text-zinc-100 px-6 md:px-10 py-24 md:py-32 border-t border-white/[0.06]">
      <div data-as-id="nav_Education_story">
        <Story />
      </div>

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          index="02"
          eyebrow="Education"
          title="Academic"
          accentWord="foundation."
        />

        {/* Widget Inside Education Section start */}
        <div className="contents">
          {Widget ? (
            <Widget
              position="widget_in_education_start"
              leftPadding={60}
              rightPadding={60}
            />
          ) : null}
        </div>

        {/* Editorial Ledger List */}
        <div className="flex flex-col gap-5">
          {EDUCATION_ITEMS.map((item, idx) => (
            <div key={item.index} className="contents">
              <Reveal delay={idx * 90} y={20}>
                <SpotlightCard
                  className={`group rounded-2xl border bg-[#111114]/85 p-6 sm:p-8 md:p-10 transition-all duration-300 ${
                    item.highlight
                      ? "border-violet-300/20"
                      : "border-white/[0.08]"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                    {/* Left Info */}
                    <div className="flex items-start gap-5 sm:gap-7">
                      <span className="font-mono text-xs text-violet-300/80 pt-1.5 shrink-0">
                        {item.index}
                      </span>

                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                            {item.meta}
                          </span>
                          {item.highlight && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] bg-violet-300/10 text-violet-300 border border-violet-300/25">
                              Current
                            </span>
                          )}
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-zinc-100 group-hover:text-violet-200 transition-colors">
                          {item.degree}
                        </h3>

                        <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
                          {item.institution}
                        </p>

                        <p className="font-mono text-xs sm:text-sm text-violet-300/90 pt-1">
                          {item.period}
                        </p>
                      </div>
                    </div>

                    {/* Right Institution Emblem */}
                    <div className="shrink-0 pl-10 md:pl-0">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/95 p-2.5 flex items-center justify-center shadow-lg border border-white/10 transition-transform duration-500 group-hover:scale-105">
                        <img
                          src={item.logo}
                          alt={item.logoAlt}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>

              {item.widgetAfter && (
                <div className="contents">
                  {Widget ? (
                    <Widget
                      position={item.widgetAfter}
                      leftPadding={60}
                      rightPadding={60}
                    />
                  ) : null}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Widget Inside Education Section end */}
      <div>
        {Widget ? (
          <Widget
            position="widget_in_education_end"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>
    </section>
  )
}

export default Education
