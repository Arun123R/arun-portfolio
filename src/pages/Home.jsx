import { useEffect } from "react"
import { TypeAnimation } from "react-type-animation"
import { AppStorys, Story, Widget } from "@appstorys/react-web"

import About from "./About"
import Education from "./Education"
import Projects from "./Projects"
import Experience from "./Experience"
import Contact from "./Contact"
import { ArrowUpRight, DownloadIcon, GithubIcon } from "../components/Icons"
import { FloatingSkillsBar } from "../components/TechIcons"

function Home() {
  useEffect(() => {
    AppStorys.trackScreen("Arun Home Page")
  }, [])

  return (
    <>
      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-[100svh] flex flex-col justify-between bg-[#09090b] text-zinc-100 pt-28 pb-10 px-6"
      >
        <div data-as-id="nav_Home_story">
          <Story />
        </div>

        <div className="max-w-6xl w-full mx-auto flex-1 flex items-center py-6 md:py-10">
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-10 items-center">
          {/* LEFT: Clear, direct introduction */}
          <div className="md:col-span-7">
            <p className="text-base sm:text-lg text-zinc-400 mb-3">
              Hi, my name is
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[1.05] text-white">
              Arun Kumar
            </h1>

            <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.02em] text-zinc-300 min-h-[1.35em]">
              <span className="text-zinc-500">I'm a </span>
              <span className="text-violet-300">
                <TypeAnimation
                  sequence={[
                    "Web Developer",
                    2000,
                    "",
                    450,
                    "Software Developer",
                    2000,
                    "",
                    450,
                    "React Developer",
                    2000,
                    "",
                    450,
                  ]}
                  wrapper="span"
                  speed={42}
                  repeat={Infinity}
                  cursor={true}
                />
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base sm:text-lg text-zinc-400 leading-relaxed">
              B.Tech Computer Science student and React Developer building
              clean, responsive web applications with React, TypeScript, and
              Tailwind CSS.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-9">
              <a
                data-as-id="Download_Resume_Button"
                href="/Arun_Kumar_Resume_A3.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-zinc-100 text-[#09090b] text-sm font-semibold hover:bg-white transition-colors"
              >
                <DownloadIcon className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              <a
                data-as-id="Visit_GitHub_Button"
                href="https://github.com/Arun123R"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/[0.14] text-zinc-200 text-sm font-medium hover:border-white/30 hover:text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Visit GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-500" />
              </a>
            </div>
          </div>

          {/* RIGHT: Clean standalone illustration */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <img
              src="/images/hero.png"
              alt="Arun Kumar developer illustration"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto object-contain"
            />
          </div>
          </div>
        </div>

        {/* Floating Frontend Skills Icons */}
        <FloatingSkillsBar />
      </section>

      {/* Widget after Home Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_after_home"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>

      <section id="about">
        <About />
      </section>

      {/* Widget after About Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_after_about"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>

      <section id="education">
        <Education />
      </section>

      {/* Widget after Education Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_after_education"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>

      <section id="projects">
        <Projects />
      </section>

      {/* Widget after Projects Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_after_projects"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>

      <section id="experience">
        <Experience />
      </section>

      {/* Widget after Experience Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_after_experience"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>

      <section id="contact">
        <Contact />
      </section>

      {/* Widget after Contact Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_after_contact"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>
    </>
  )
}

export default Home
