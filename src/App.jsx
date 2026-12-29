import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import About from "./pages/About"
import Education from "./pages/Education"
import Projects from "./pages/Projects"
import Experience from "./pages/Experience"
import Contact from "./pages/Contact"

import { Routes, Route } from "react-router-dom"

//This is import for using AppStorys web SDK 
import { useEffect } from 'react';
import { AppStorys, Banner, Pip, Floater, Tooltip, Survey, Csat, Modal } from '@appstorys/react-web';
import { useNavigate } from 'react-router-dom';

function App() {

  //this is for using AppStorys web SDK

    const navigate = useNavigate();
    const navigateToScreen = (screen) => {
      // your navigation logic, e.g. navigate(`/${name}`)
      navigate(`/${screen}`);
    };

    useEffect(() => {
      const initSDK = async () => {
        await AppStorys.initialize({
          // appId: '5aef05ef-955e-41e0-9e07-81618b11b124',
          // accountId: 'cb6fd78e-1266-4c75-baed-05a2942053f3',
          //my own ids
          appId: 'b30b8db1-df55-4cff-9299-c7939ae43339',
          accountId: 'e1dc097d-18b7-4322-ab44-6703536c5c07',
          userId: localStorage.getItem("user_id") || undefined,
          navigateToScreen: (screen) => {
            navigateToScreen(screen);
          },
        });
      };
      initSDK();
    }, []);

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

      // This is for using AppStorys web SDK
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