// This is for using AppStorys web SDK
import { useEffect } from 'react';
import { AppStorys, Story, Widget} from '@appstorys/react-web';

function About() {
  
  // This is for Screen Capture using AppStorys web SDK
  useEffect(() => {
    AppStorys.trackScreen('Arun About Page');
  }, []); // re-run whenever your route changes
  return (
    <section className="min-h-screen bg-[#050028] text-white px-6 py-24">

      <div data-as-id="nav_About_story">
        <Story />
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-20">

          <h1 className="text-5xl md:text-6xl font-bold text-purple-300">
            About Me
          </h1>

          <div className="w-52 h-1 bg-purple-700 mt-6"></div>

        </div>

        {/* Content */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-20">

          {/* LEFT SIDE */}
          <div className="flex-1">

            <h2 className="text-4xl font-bold mb-8">
              Hi, I'm Arun Kumar 👋
            </h2>

            <p className="text-2xl leading-relaxed text-gray-300">
              I am a B.Tech Computer Science student at Lloyd Institute
              of Engineering and Technology (AKTU), passionate about
              full-stack development and building modern responsive web
              applications using React and Tailwind CSS.
            </p>

            <p className="text-2xl leading-relaxed text-gray-300 mt-10">
              I enjoy creating interactive user interfaces, solving
              real-world frontend problems, and continuously learning
              modern technologies to improve my development skills.
            </p>

          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="flex-1 flex justify-center">

            <div className="p-2 bg-purple-400 rounded-[50%] shadow-[0_0_20px_rgba(216,180,254,0.9)] hover:shadow-[0_0_40px_rgba(216,180,254,0.9)] hover:scale-105 transition duration-300">

                <img
                src="/images/Arun_PassportImage.jpeg"
                alt="about"
                // className="w-[320px] h-100 md:w-90 md:h-140 object-cover rounded-[50%] border-4 border-purple-300"
                className="w-62.5 h-95 md:w-72.5 md:h-110 object-cover rounded-[50%] border-4 border-purple-300"
                />

            </div>

          </div>

        </div>

      </div>

      {/* Widget Inside About Section */}
      <div>
        {Widget ? (
          <Widget
            position="widget_in_about"
            leftPadding={60}
            rightPadding={60}
          />
        ) : null}
    </div>

    </section>
  )
}

export default About