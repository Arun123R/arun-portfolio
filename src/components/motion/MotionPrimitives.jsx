import { useEffect, useRef, useState } from "react"

function prefersReducedMotion() {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/**
 * Scroll-triggered reveal animation (fade + subtle directional translate)
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  duration = 700,
  y = 24,
  x = 0,
  threshold = 0.12,
  as: Tag = "div",
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => prefersReducedMotion())

  useEffect(() => {
    const el = ref.current
    if (!el || visible) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, visible])

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translate3d(0, 0, 0)"
          : `translate3d(${x}px, ${y}px, 0)`,
        transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: visible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </Tag>
  )
}

/**
 * Masked editorial line reveal rising smoothly into view
 */
export function TextReveal({
  children,
  className = "",
  delay = 0,
  duration = 800,
  immediate = false,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => prefersReducedMotion())

  useEffect(() => {
    if (visible) return
    if (immediate) {
      const raf = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(raf)
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [immediate, visible])

  return (
    <span ref={ref} className={`block overflow-hidden ${className}`}>
      <span
        className="block"
        style={{
          transform: visible ? "translate3d(0, 0, 0)" : "translate3d(0, 108%, 0)",
          opacity: visible ? 1 : 0,
          transition: `transform ${duration}ms cubic-bezier(0.19, 1, 0.22, 1) ${delay}ms, opacity ${duration * 0.7}ms ease ${delay}ms`,
        }}
      >
        {children}
      </span>
    </span>
  )
}

/**
 * Magnetic hover wrapper for primary CTA buttons and links
 */
export function Magnetic({
  children,
  strength = 0.26,
  className = "inline-block",
}) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (prefersReducedMotion()) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    setOffset({ x: relX * strength, y: relY * strength })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 110ms ease-out",
      }}
    >
      {children}
    </div>
  )
}

/**
 * Dark editorial card with radial mouse-follow spotlight glow & border highlight
 */
export function SpotlightCard({
  children,
  className = "",
  onClick,
  as: Tag = "div",
  ...props
}) {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
  }

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card ${className}`}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  )
}

/**
 * Subtle scroll-linked parallax wrapper
 */
export function Parallax({ children, speed = 0.08, className = "" }) {
  const ref = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const el = ref.current
    if (!el) return

    let ticking = false

    const update = () => {
      const rect = el.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const elementCenter = rect.top + rect.height / 2
      const delta = (elementCenter - viewportCenter) * speed
      el.style.transform = `translate3d(0, ${delta.toFixed(1)}px, 0)`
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
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [speed])

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  )
}

/**
 * Ultra-thin top reading progress bar
 */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let ticking = false
    const update = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0)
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

  return (
    <div
      className="h-[1px] w-full bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-violet-400/70 via-purple-300 to-indigo-300/70 origin-left"
        style={{
          transform: `scaleX(${progress})`,
          transition: "transform 80ms linear",
        }}
      />
    </div>
  )
}

/**
 * Consistent editorial section heading with mono index, title, and optional subtitle
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  accentWord,
  subtitle,
  align = "left",
  className = "",
}) {
  const isCentered = align === "center"

  return (
    <div
      className={`mb-14 md:mb-20 ${isCentered ? "text-center max-w-2xl mx-auto" : "max-w-3xl"} ${className}`}
    >
      <Reveal delay={40} y={14}>
        <div
          className={`inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase text-zinc-400 mb-5 ${isCentered ? "justify-center" : ""}`}
        >
          <span className="text-violet-300/90">{index}</span>
          <span className="w-8 h-[1px] bg-white/15" />
          <span>{eyebrow}</span>
        </div>
      </Reveal>

      <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-zinc-100">
        <TextReveal delay={100}>
          {title}{" "}
          {accentWord && (
            <span className="font-serif italic font-normal text-violet-300 tracking-normal">
              {accentWord}
            </span>
          )}
        </TextReveal>
      </h2>

      {subtitle && (
        <Reveal delay={180} y={16}>
          <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  )
}
