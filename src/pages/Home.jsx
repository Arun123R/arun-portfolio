import About from "./About"
import Education from "./Education"
import Projects from "./Projects"
import Experience from "./Experience"
import Contact from "./Contact"
import Footer from "../components/Footer"
import { TypeAnimation } from "react-type-animation"

// This is for using AppStorys web SDK
import { useEffect } from 'react';
import { AppStorys, Story, Widget} from '@appstorys/react-web';

function Home() {

  // This is for Screen Capture using AppStorys web SDK
  useEffect(() => {
    AppStorys.trackScreen('Arun Home Page');
  }, []); // re-run whenever your route changes
  return (
    <>
    <section className="min-h-screen bg-[#050028] text-white pt-32 px-6">
      <div data-as-id="nav_Home_story">
        <Story />
      </div>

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
              data-as-id="Download_Resume_Button"
              href="/Arun_Kumar_Resume_A3.pdf"
              target="_blank"
              className="px-8 py-4 border border-purple-300 rounded-xl text-xl hover:bg-purple-300 hover:text-purple-900 hover:shadow-[0_0_25px_rgba(216,180,254,0.9)] hover:scale-105  transition duration-300"
            >
              Download Resume
            </a>

            {/* GitHub Button */}
            <a
              data-as-id="Visit_GitHub_Button"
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

    <section id="footer">
        <Footer />
    </section>
</>
  )
}

export default Home