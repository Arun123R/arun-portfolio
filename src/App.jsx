import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import About from "./pages/About"
import Education from "./pages/Education"
import Projects from "./pages/Projects"
import Experience from "./pages/Experience"
import Contact from "./pages/Contact"

import { Routes, Route } from "react-router-dom"

function App() {
  return (
    <div className="bg-[#050028] min-h-screen overflow-x-hidden">

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </div>
  )
}

export default App