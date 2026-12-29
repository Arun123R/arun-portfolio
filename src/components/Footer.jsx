function Footer() {
  return (
    <footer className="bg-[#14004d] text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo */}
        <div>
          <h1 className="text-4xl font-['Pinyon_Script'] tracking-[4px] text-purple-300">
            Arun's Portfolio
          </h1>
        </div>

        {/* Column 1 */}
        <div className="flex flex-col gap-3 text-lg">

          <a
            href="#home"
            className="hover:text-purple-300 transition duration-300"
          >
            Home
          </a>

          <a
            href="#about"
            className="hover:text-purple-300 transition duration-300"
          >
            About
          </a>

          <a
            href="#projects"
            className="hover:text-purple-300 transition duration-300"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="hover:text-purple-300 transition duration-300"
          >
            Contact
          </a>

        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-3 text-lg">

          <a
            href="#education"
            className="hover:text-purple-300 transition duration-300"
          >
            Education
          </a>

          <a
            href="#experience"
            className="hover:text-purple-300 transition duration-300"
          >
            Experience
          </a>

          <a
            href="https://github.com/Arun123R"
            target="_blank"
            className="hover:text-purple-300 transition duration-300"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/arun-kumar-14nov"
            target="_blank"
            className="hover:text-purple-300 transition duration-300"
          >
            LinkedIn
          </a>

        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-3 text-lg">

          <p>Noida, India</p>

          <p>Frontend Developer</p>

          <p>React & Tailwind CSS</p>

          <p>Open to Opportunities</p>

        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-purple-900 py-6 text-center text-lg text-gray-300">

        © 2026 | www.arunkumarsportfolio.com | All rights reserved

      </div>

    </footer>
  )
}

export default Footer