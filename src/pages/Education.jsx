function Education() {
  return (
    <section className="min-h-screen bg-[#050028] text-white px-6 py-24">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-16">

          <h1 className="text-5xl md:text-6xl font-bold text-purple-300">
            Education
          </h1>

          <div className="w-64 h-1 bg-purple-700 mt-6"></div>

        </div>

        {/* Education Cards */}
        <div className="flex flex-col gap-10">

          {/* B.Tech */}
          <div className="bg-[#1b0b7a] rounded-2xl px-4 py-6 flex flex-col md:flex-row items-center justify-between hover:shadow-[0_0_35px_rgba(216,180,254,0.5)] hover:scale-[1.02] transition-all duration-500">

            {/* Left Content */}
            <div>

              <h2 className="text-3xl font-bold">
                B.Tech in Computer Science
              </h2>

              <p className="text-2xl text-gray-300 mt-4">
                Lloyd Institute of Engineering and Technology,
                Greater Noida
              </p>

              <p className="text-xl text-purple-200 mt-4">
                2022 – 2026 (Expected)
              </p>

            </div>

            {/* Right Logo */}
            <img
              src="/images/aktulogo.png"
              alt="aktu"
              className="w-32 h-32 object-contain mt-8 md:mt-0"
            />

          </div>

          {/* 12th */}
          <div className="bg-[#1b0b7a] rounded-2xl px-4 py-6 flex flex-col md:flex-row items-center justify-between hover:shadow-[0_0_25px_rgba(216,180,254,0.3)] hover:scale-[1.02] transition-all duration-500">

            {/* Left Content */}
            <div>

              <h2 className="text-3xl font-bold">
                12th (Intermediate)
              </h2>

              <p className="text-2xl text-gray-300 mt-4">
                Shri Ram Saraswati Vidya Mandir Inter College,
                Budaun
              </p>

              <p className="text-xl text-purple-200 mt-4">
                Passed in 2021 – 80.4%
              </p>

            </div>

            {/* Right Logo */}
            <img
              src="/images/upmsplogo.png"
              alt="upboard"
              className="w-28 h-28 object-contain mt-8 md:mt-0"
            />

          </div>

          {/* 10th */}
          <div className="bg-[#1b0b7a] rounded-2xl px-4 py-6 flex flex-col md:flex-row items-center justify-between hover:shadow-[0_0_25px_rgba(216,180,254,0.3)] hover:scale-[1.02] transition-all duration-500">

            {/* Left Content */}
            <div>

              <h2 className="text-3xl font-bold">
                10th (High School)
              </h2>

              <p className="text-2xl text-gray-300 mt-4">
                Shri Krishna Inter College, Budaun
              </p>

              <p className="text-xl text-purple-200 mt-4">
                Passed in 2019 – 83.4%
              </p>

            </div>

            {/* Right Logo */}
            <img
              src="/images/upmsplogo.png"
              alt="upboard"
              className="w-28 h-28 object-contain mt-8 md:mt-0"
            />

          </div>

        </div>

      </div>

    </section>
  )
}

export default Education