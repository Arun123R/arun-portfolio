import { useEffect, useState } from "react"
import { AppStorys, Story, Widget } from "@appstorys/react-web"
import {
  Magnetic,
  Reveal,
  SpotlightCard,
  TextReveal,
} from "../components/motion/MotionPrimitives"
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "../components/Icons"

const EMAIL = "arunkumarbdn7@gmail.com"

const CONTACT_ITEMS = [
  {
    label: "Email",
    value: "arunkumarbdn7@gmail.com",
    href: "mailto:arunkumarbdn7@gmail.com",
    external: false,
    icon: MailIcon,
  },
  {
    label: "Phone",
    value: "+91 8267973047",
    href: "tel:+918267973047",
    external: false,
    icon: PhoneIcon,
  },
  {
    label: "Address",
    value: "Greater Noida, Sector 1, Uttar Pradesh, 201318",
    href: null,
    external: false,
    icon: MapPinIcon,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/arun-kumar-14nov",
    href: "https://linkedin.com/in/arun-kumar-14nov",
    external: true,
    icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    value: "github.com/Arun123R",
    href: "https://github.com/Arun123R",
    external: true,
    icon: GithubIcon,
  },
  {
    label: "Portfolio",
    value: "arun-portfolio-blush.vercel.app/",
    href: "https://arun-portfolio-blush.vercel.app/",
    external: true,
    icon: GlobeIcon,
  },
]

function Contact() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    AppStorys.trackScreen("Arun Contact Page")
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea")
      textarea.value = EMAIL
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }

  return (
    <section className="relative bg-[#09090b] text-zinc-100 px-6 md:px-10 py-24 md:py-32 border-t border-white/[0.06] overflow-hidden">
      {/* Subtle Ambient Closing Glow */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[680px] h-[360px] rounded-full bg-violet-500/[0.09] blur-[140px]"
        aria-hidden="true"
      />

      <div data-as-id="nav_contact_story">
        <Story />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Impactful Closing CTA Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <Reveal delay={40} y={14}>
            <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase text-zinc-400 mb-6">
              <span className="text-violet-300/90">05</span>
              <span className="w-8 h-[1px] bg-white/15" />
              <span>Contact</span>
            </div>
          </Reveal>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.035em] leading-[1.02] text-zinc-50">
            <TextReveal delay={100}>
              Let's build something{" "}
              <span className="font-serif italic font-normal text-violet-300 tracking-normal">
                together.
              </span>
            </TextReveal>
          </h2>

          <Reveal delay={200} y={18}>
            <p className="mt-6 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl mx-auto">
              Open to frontend developer roles, React opportunities, and
              collaborative web projects. Reach out directly anytime.
            </p>
          </Reveal>

          {/* Primary CTAs */}
          <Reveal delay={280} y={20}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.22}>
                <a
                  href={`mailto:${EMAIL}`}
                  className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-zinc-100 text-[#09090b] text-sm font-semibold tracking-wide hover:bg-violet-300 transition-colors duration-300 shadow-[0_0_30px_rgba(196,181,253,0.14)] hover:shadow-[0_0_45px_rgba(196,181,253,0.3)]"
                >
                  <MailIcon className="w-4 h-4" />
                  <span>Email Me</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-white/[0.14] bg-white/[0.03] text-zinc-200 text-sm font-mono tracking-wide hover:border-violet-300/60 hover:text-violet-200 transition-all duration-300 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-300">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-4 h-4 text-zinc-400" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        {/* Clean Contact Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CONTACT_ITEMS.map((item, idx) => {
            const Icon = item.icon
            const cardInner = (
              <div className="flex flex-col justify-between h-full gap-5 p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/[0.09] bg-white/[0.03] text-violet-300">
                    <Icon className="w-4 h-4" />
                  </span>
                  {item.href && (
                    <ArrowUpRight className="w-4 h-4 text-zinc-500 transition-all duration-300 group-hover:text-violet-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    {item.label}
                  </p>
                  <p className="text-sm sm:text-[15px] text-zinc-200 font-medium break-words group-hover:text-white transition-colors">
                    {item.value}
                  </p>
                </div>
              </div>
            )

            return (
              <Reveal key={item.label} delay={idx * 65 + 120} y={18}>
                {item.href ? (
                  <SpotlightCard
                    as="a"
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group block h-full rounded-2xl border border-white/[0.08] bg-[#111114]/85 transition-colors duration-300"
                  >
                    {cardInner}
                  </SpotlightCard>
                ) : (
                  <SpotlightCard className="group block h-full rounded-2xl border border-white/[0.08] bg-[#111114]/85 transition-colors duration-300">
                    {cardInner}
                  </SpotlightCard>
                )}
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* Widget Inside Contact Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_in_contact"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>
    </section>
  )
}

export default Contact
