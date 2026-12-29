// This is for using AppStorys web SDK
import { useEffect } from 'react';
import { AppStorys, Story, Widget} from '@appstorys/react-web';

function Experience() {

   // This is for Screen Capture using AppStorys web SDK
  useEffect(() => {
    AppStorys.trackScreen('Arun Experience Page');
  }, []); // re-run whenever your route changes
  return (
    <section className="min-h-screen bg-[#050028] text-white px-6 py-24">
      <div data-as-id="nav_Experience_story">
        <Story />
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-16">

          <h1 className="text-5xl md:text-6xl font-bold text-purple-300">
            Experience
          </h1>

          <div className="w-64 h-1 bg-purple-700 mt-6"></div>

        </div>

        {/* Experience Cards */}
        <div className="flex flex-col gap-10">

          {/* AppVersal */}
          <div className="bg-[#1b0b7a] rounded-2xl p-4 hover:shadow-[0_0_35px_rgba(216,180,254,0.4)] hover:scale-[1.01] transition-all duration-500">

            {/* Top Row */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

              <div>

                <h2 className="text-3xl font-bold">
                  AppVersal | Noida, India
                </h2>

                <h3 className="text-2xl text-purple-300 mt-3">
                  React Developer
                </h3>

              </div>

              <p className="text-xl text-purple-200 italic">
                December 2025 – Present
              </p>

            </div>

            {/* Points */}
            <ul className="list-disc pl-8 mt-8 space-y-5 text-xl text-gray-300 leading-relaxed">

              <li>
                Architect and optimize critical interactive web modules
                using React.js and TypeScript, establishing solid
                type-safety guidelines across features.
              </li>

              <li>
                Collaborate daily with UI/UX designers and backend
                developers to translate design mockups into
                pixel-perfect, accessible components.
              </li>

              <li>
                Enhance state management patterns and refactor legacy
                code to improve application stability and component
                reusability.
              </li>

            </ul>

          </div>

          {/* TechTok4U */}
          <div className="bg-[#1b0b7a] rounded-2xl p-4 hover:shadow-[0_0_35px_rgba(216,180,254,0.4)] hover:scale-[1.01] transition-all duration-500">

            {/* Top Row */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

              <div>

                <h2 className="text-3xl font-bold">
                  TechTok4U Pvt. Ltd. | Greater Noida, India
                </h2>

                <h3 className="text-2xl text-purple-300 mt-3">
                  Full Stack Web Developer – MERN Stack (Intern)
                </h3>

              </div>

              <p className="text-xl text-purple-200 italic">
                September 2025 – December 2025
              </p>

            </div>

            {/* Points */}
            <ul className="list-disc pl-8 mt-8 space-y-5 text-xl text-gray-300 leading-relaxed">

              <li>
                Developed end-to-end features utilizing the MERN stack
                (MongoDB, Express, React, Node.js) for scalable client
                use cases.
              </li>

              <li>
                Built lightweight, highly responsive interface
                structures, helping reduce code redundancy across
                multiple core modules.
              </li>

              <li>
                Maintained code consistency and team alignment by
                utilizing Git/GitHub workflows for daily version
                control and feature branching.
              </li>

            </ul>

          </div>

        </div>

      </div>

      {/* Widget Inside Experience Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_in_experience"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
      </div>      

    </section>
  )
}

export default Experience