const FRONTEND_SKILLS = [
  {
    name: "React",
    color: "#61DAFB",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="3.8"
          stroke="#61DAFB"
          strokeWidth="1.4"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="3.8"
          stroke="#61DAFB"
          strokeWidth="1.4"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    color: "#3178C6",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
        <text
          x="12.5"
          y="16.8"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          TS
        </text>
      </svg>
    ),
  },
  {
    name: "JavaScript",
    color: "#F7DF1E",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
        <text
          x="13"
          y="17"
          textAnchor="middle"
          fill="#09090B"
          fontSize="10.5"
          fontWeight="800"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: "HTML5",
    color: "#E34F26",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#E34F26" />
        <path d="M12 3.8v16.5l5.9-1.6L19.2 3.8H12z" fill="#EF652A" />
        <path
          d="M7.2 7.2h9.6l-.3 2.4H9.7l.2 2.2h6.4l-.6 5.6-3.7 1-3.7-1-.2-2.7h2.2l.1 1.2 1.6.4 1.6-.4.2-2H7.8l-.6-6.7z"
          fill="#FFF"
        />
      </svg>
    ),
  },
  {
    name: "CSS3",
    color: "#1572B6",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#1572B6" />
        <path d="M12 3.8v16.5l5.9-1.6L19.2 3.8H12z" fill="#33A9DC" />
        <path
          d="M7.2 7.2h9.6l-.5 5.4-4.3 1.4-4.1-1.4-.1-1.4h2.1l.1.6 2 .6 2-.6.2-1.8H7.4l-.2-2.8zm.4 7.4h2.1l.1 1.1 2.2.6 2.2-.6.2-2h2.2l-.4 3.7-4.2 1.2-4.2-1.2-.2-2.8z"
          fill="#FFF"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    color: "#38BDF8",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#38BDF8" aria-hidden="true">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    color: "#F4F4F5",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#18181B" stroke="#E4E4E7" strokeWidth="1.2" />
        <path d="M8.5 16V8l8.8 10.6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 8v4.8" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Redux",
    color: "#A78BFA",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="9" ry="4.4" stroke="#A78BFA" strokeWidth="1.4" transform="rotate(30 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="4.4" stroke="#A78BFA" strokeWidth="1.4" transform="rotate(-30 12 12)" />
        <circle cx="12" cy="12" r="2" fill="#A78BFA" />
        <circle cx="19.5" cy="8.5" r="1.5" fill="#A78BFA" />
        <circle cx="4.5" cy="15.5" r="1.5" fill="#A78BFA" />
      </svg>
    ),
  },
  {
    name: "React Router",
    color: "#F44250",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="6" cy="17" r="2.2" fill="#F44250" />
        <circle cx="18" cy="17" r="2.2" fill="#F44250" />
        <circle cx="12" cy="7" r="2.2" fill="#E4E4E7" />
        <path d="M7.8 15.5l2.7-6.6M16.2 15.5l-2.7-6.6M8.2 17h7.6" stroke="#A1A1AA" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Vite",
    color: "#BD34FE",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <path d="M21 4.5L12.6 20a.7.7 0 0 1-1.2 0L3 4.5a.6.6 0 0 1 .65-.86l8.35 1.5 8.35-1.5a.6.6 0 0 1 .65.86z" fill="#646CFF" />
        <path d="M16.6 2.8l-5.7 1.1-.4 6.2 2.4-.5-.6 3.9 2.2-.4-.8 4.4 4.8-8.2-2.7.5 1.4-5.4a.7.7 0 0 0-.6-1.6z" fill="#FFD62E" />
      </svg>
    ),
  },
  {
    name: "Git",
    color: "#F05032",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" />
        <circle cx="10.2" cy="8.2" r="1.3" fill="#FFF" />
        <circle cx="10.2" cy="14.5" r="1.3" fill="#FFF" />
        <circle cx="14.5" cy="11.5" r="1.3" fill="#FFF" />
        <path d="M10.2 8.2v6.3M10.2 9l4.3 2.5" stroke="#FFF" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    color: "#E4E4E7",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#E4E4E7" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    ),
  },
  {
    name: "Figma",
    color: "#F24E1E",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <path d="M9 2.5h3v6.33H9a3.17 3.17 0 0 1 0-6.33z" fill="#F24E1E" />
        <path d="M12 2.5h3a3.17 3.17 0 0 1 0 6.33h-3V2.5z" fill="#FF7262" />
        <path d="M12 8.83h3a3.17 3.17 0 0 1 0 6.34h-3V8.83z" fill="#1ABCFE" />
        <path d="M9 8.83h3v6.34H9a3.17 3.17 0 0 1 0-6.34z" fill="#A259FF" />
        <path d="M9 15.17h3v3.16a3.17 3.17 0 1 1-3-3.16z" fill="#0ACF83" />
      </svg>
    ),
  },
]

export function FloatingSkillsBar() {
  return (
    <div
      className="relative w-full max-w-6xl mx-auto pt-12 md:pt-16 pb-2"
      aria-label="Frontend development skills"
    >
      <div className="relative overflow-hidden py-3">
        {/* Soft horizontal edge fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-24 bg-gradient-to-r from-[#09090b] to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-24 bg-gradient-to-l from-[#09090b] to-transparent z-10"
          aria-hidden="true"
        />

        {/* Smooth floating horizontal track */}
        <div className="flex w-max animate-marquee items-center">
          {[...FRONTEND_SKILLS, ...FRONTEND_SKILLS].map((skill, idx) => (
            <div
              key={`${skill.name}-${idx}`}
              className="group flex items-center gap-2.5 px-5 sm:px-7 opacity-75 hover:opacity-100 transition-all duration-300"
              style={{
                animation: `icon-float ${3.4 + (idx % 5) * 0.45}s ease-in-out ${(idx % 7) * 0.25}s infinite`,
              }}
            >
              <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">
                {skill.icon}
              </span>
              <span className="text-sm font-medium text-zinc-400 group-hover:text-zinc-100 whitespace-nowrap transition-colors">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
