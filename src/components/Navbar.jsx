import { Link } from "react-router-dom"
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#14004d] text-white z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-['Pinyon_Script'] tracking-[5px] text-purple-300">
          Arun's Portfolio
        </h1>

        {/* Nav Links */}
        <ul className="hidden md:flex gap-10 text-lg font-medium">
          <li className="hover:text-purple-300 cursor-pointer transition duration-300"
          data-as-id="Home_page_tab">
            <Link to="/">Home</Link>
          </li>

          <li className="hover:text-purple-300 cursor-pointer transition duration-300"
          data-as-id="About_page_tab">
            <Link to="/about">About</Link>
          </li>

          <li className="hover:text-purple-300 cursor-pointer transition duration-300"
          data-as-id="Education_page_tab">
            <Link to="/education">Education</Link>
          </li>

          <li className="hover:text-purple-300 cursor-pointer transition duration-300"
          data-as-id="Projects_page_tab">
            <Link to="/projects">Projects</Link>
          </li>

          <li className="hover:text-purple-300 cursor-pointer transition duration-300"
          data-as-id="Experience_page_tab">
            <Link to="/experience">Experience</Link>
          </li>

          <li className="hover:text-purple-300 cursor-pointer transition duration-300"
          data-as-id="Contact_page_tab">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

      </div>
    </nav>
  )
}

export default Navbar