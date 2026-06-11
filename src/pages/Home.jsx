import About from "./About"
import Education from "./Education"
import Projects from "./Projects"
import Experience from "./Experience"
import Contact from "./Contact"
import Footer from "../components/Footer"
import { TypeAnimation } from "react-type-animation"
function Home() {
  return (
    <>
    <section className="min-h-screen bg-[#050028] text-white pt-32 px-6">

      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-16">

        {/* LEFT SIDE */}
        <div className="flex-1">

          <h2 className="text-5xl md:text-7xl font-semibold leading-tight">
            Hi ! My name is
          </h2>

          <h1 className="text-6xl md:text-8xl text-purple-300 font-['Pinyon_Script'] mt-4">
            Arun Kumar
          </h1>

          <h2 className="text-5xl md:text-7xl font-semibold mt-6 leading-tight">
            and I am a
          </h2>

          <h2 className="text-5xl md:text-6xl font-semibold text-purple-300 mt-4 min-h-20">
            <TypeAnimation
              sequence={[
                "Web Developer",
                2000,
                "",
                500,

                "Software Developer",
                2000,
                "",
                500,

                "React Developer",
                2000,
                "",
                500,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
              cursor={true}
            />
          </h2>

          {/* Buttons */}
          <div className="flex flex-wrap gap-6 mt-12">

            {/* Resume Button */}
            <a
              href="/ArunKumar Dev Resume-v0.6.pdf"
              target="_blank"
              className="px-8 py-4 border border-purple-300 rounded-xl text-xl hover:bg-purple-300 hover:text-purple-900 hover:shadow-[0_0_25px_rgba(216,180,254,0.9)] hover:scale-105  transition duration-300"
            >
              Download Resume
            </a>

            {/* GitHub Button */}
            <a
              href="https://github.com/Arun123R"
              target="_blank"
              className="px-8 py-4 border border-purple-300 rounded-xl text-xl hover:bg-purple-300 hover:text-purple-900 hover:shadow-[0_0_25px_rgba(216,180,254,0.9)] hover:scale-105  transition duration-300"
            >
              Visit GitHub
            </a>

          </div>

        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="flex-1 flex justify-center">

          <img
            src="/images/hero.png"
            alt="hero"
            className="w-full max-w-xl object-contain"
          />

        </div>

      </div>

    </section>

    <section id="about">
        <About />
    </section>

    <section id="education">
        <Education />
    </section>

    <section id="projects">
        <Projects />
    </section>

    <section id="experience">
        <Experience />
    </section>

    <section id="contact">
        <Contact />
    </section>

    <section id="footer">
        <Footer />
    </section>
</>
  )
}

export default Home