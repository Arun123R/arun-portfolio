import { useEffect, useRef } from "react"
import { Routes, Route, useNavigate, useLocation } from "react-router-dom"
import {
  AppStorys,
  Banner,
  Pip,
  Floater,
  Tooltip,
  Survey,
  Csat,
  Modal,
} from "@appstorys/react-web"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import About from "./pages/About"
import Education from "./pages/Education"
import Projects from "./pages/Projects"
import Experience from "./pages/Experience"
import Contact from "./pages/Contact"

function App() {
  const navigate = useNavigate()
  const navigateRef = useRef(navigate)
  const location = useLocation()

  useEffect(() => {
    navigateRef.current = navigate
  }, [navigate])

  useEffect(() => {
    const initSDK = async () => {
      await AppStorys.initialize({
        appId: "b30b8db1-df55-4cff-9299-c7939ae43339",
        accountId: "e1dc097d-18b7-4322-ab44-6703536c5c07",
        userId: localStorage.getItem("user_id") || undefined,
        navigateToScreen: (screen) => {
          navigateRef.current(`/${screen}`)
        },
      })
    }
    initSDK()
  }, [])

  // Smooth scroll to top (or hash target) when route changes
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [location.pathname, location.hash])

  return (
    <div className="relative bg-[#09090b] text-zinc-100 min-h-screen overflow-x-clip flex flex-col">
      {/* Subtle fixed editorial film-grain overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] noise-overlay opacity-[0.028]"
        aria-hidden="true"
      />

      <Navbar />

      <main className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/education" element={<Education />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <section id="footer" className="relative z-10">
        <Footer />
      </section>

      {/* AppStorys web SDK overlays */}
      <Banner />
      <Pip />
      <Floater />
      <Tooltip />
      <Survey />
      <Csat />
      <Modal />
    </div>
  )
}

export default App
