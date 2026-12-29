// This is for using AppStorys web SDK
import { useEffect } from 'react';
import { AppStorys, Story} from '@appstorys/react-web';

function Projects() {
  
  // This is for Screen Capture using AppStorys web SDK
  useEffect(() => {
    AppStorys.trackScreen('Arun Projects Page');
  }, []); // re-run whenever your route changes
  return (
    <section className="min-h-screen bg-[#050028] text-white px-6 py-24">

      <div data-as-id="nav_Projects_story">
        <Story />
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <h1 className="text-5xl md:text-7xl font-bold text-purple-300">
            My Projects
          </h1>

          <p className="text-2xl text-gray-300 mt-6">
            Here are some of the projects I have worked on:
          </p>

        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Project 1 */}
          <div className="bg-[#1b0b7a] rounded-2xl p-4 hover:shadow-[0_0_25px_rgba(216,180,254,0.3)] hover:scale-105 transition-all duration-500">

            <h2 className="text-4xl font-bold text-purple-300 mb-6">
              🎮 Tic Tac Toe
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed">
              A two-player interactive Tic-Tac-Toe game with
              winning condition logic and restart functionality.
            </p>

            <p className="text-xl mt-6">
              <span className="font-bold">Skills Used:</span>
              {" "}HTML, CSS, JavaScript
            </p>

            {/* Buttons */}
            <div className="flex gap-4 mt-10">

              <a
                href="#"
                className="px-6 py-3 bg-purple-300 text-white rounded-xl hover:scale-105 hover:shadow-[0_0_20px_rgba(216,180,254,0.9)] transition-all duration-300"
              >
                View Code
              </a>

              <a
                href="#"
                className="px-6 py-3 bg-purple-300 text-white rounded-xl hover:scale-105 hover:shadow-[0_0_20px_rgba(216,180,254,0.9)] transition-all duration-300"
              >
                Visit Website
              </a>

            </div>

          </div>

          {/* Project 2 */}
          <div className="bg-[#1b0b7a] rounded-2xl p-4 hover:shadow-[0_0_25px_rgba(216,180,254,0.3)] hover:scale-105 transition-all duration-500">

            <h2 className="text-4xl font-bold text-purple-300 mb-6">
              📺 Hotstar Clone
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed">
              A Hotstar-like clone with responsive design and
              styled search functionality.
            </p>

            <p className="text-xl mt-6">
              <span className="font-bold">Skills Used:</span>
              {" "}HTML, CSS, JavaScript
            </p>

            {/* Buttons */}
            <div className="flex gap-4 mt-10">

              <a
                href="#"
                className="px-6 py-3 bg-purple-300 text-white rounded-xl hover:scale-105 hover:shadow-[0_0_20px_rgba(216,180,254,0.9)] transition-all duration-300"
              >
                View Code
              </a>

              <a
                href="#"
                className="px-6 py-3 bg-purple-300 text-white rounded-xl hover:scale-105 hover:shadow-[0_0_20px_rgba(216,180,254,0.9)] transition-all duration-300"
              >
                Visit Website
              </a>

            </div>

          </div>

          {/* Project 3 */}
          <div className="bg-[#1b0b7a] rounded-2xl p-4 hover:shadow-[0_0_25px_rgba(216,180,254,0.3)] hover:scale-105 transition-all duration-500">

            <h2 className="text-4xl font-bold text-purple-300 mb-6">
              💻 Portfolio Website
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed">
              This personal portfolio website showcasing my
              education, projects, and contact information.
            </p>

            <p className="text-xl mt-6">
              <span className="font-bold">Skills Used:</span>
              {" "}HTML, CSS, JavaScript
            </p>

            {/* Buttons */}
            <div className="flex gap-4 mt-10">

              <a
                href="#"
                className="px-6 py-3 bg-purple-300 text-white rounded-xl hover:scale-105 hover:shadow-[0_0_20px_rgba(216,180,254,0.9)] transition-all duration-300"
              >
                View Code
              </a>

              <a
                href="#"
                className="px-6 py-3 bg-purple-300 text-white rounded-xl hover:scale-105 hover:shadow-[0_0_20px_rgba(216,180,254,0.9)] transition-all duration-300"
              >
                Visit Website
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Projects