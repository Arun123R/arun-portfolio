function Contact() {
  return (
    <section className="min-h-screen bg-[#050028] text-white px-6 py-24">

      <div className="max-w-4xl mx-auto">

        {/* Contact Card */}
        <div className="bg-[#1b0b7a] rounded-3xl px-8 md:px-6 py-8 hover:shadow-[0_0_40px_rgba(216,180,254,0.5)]">

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-bold text-purple-300 text-center mb-16">
            Contact
          </h1>

          {/* Contact Info */}
          <div className="space-y-10 text-xl md:text-2xl">

            {/* Email */}
            <div>
              <span className="font-bold text-purple-300">
                Email:
              </span>

              <a
                href="mailto:arunkumarbdn7@gmail.com"
                className="ml-3 hover:text-purple-300 transition duration-300"
              >
                arunkumarbdn7@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div>
              <span className="font-bold text-purple-300">
                Phone:
              </span>

              <a
                href="tel:+918267973047"
                className="ml-3 hover:text-purple-300 transition duration-300"
              >
                +91 8267973047
              </a>
            </div>

            {/* Address */}
            <div>
              <span className="font-bold text-purple-300">
                Address:
              </span>

              <span className="ml-3 text-gray-300">
                Village Rasoolpur Bilhari, Budaun,
                Uttar Pradesh, 243601
              </span>
            </div>

            {/* LinkedIn */}
            <div>
              <span className="font-bold text-purple-300">
                LinkedIn:
              </span>

              <a
                href="https://linkedin.com/in/arun-kumar-profile"
                target="_blank"
                className="ml-3 text-blue-400 hover:text-purple-300 transition duration-300"
              >
                linkedin.com/in/arun-kumar-profile
              </a>
            </div>

            {/* GitHub */}
            <div>
              <span className="font-bold text-purple-300">
                GitHub:
              </span>

              <a
                href="https://github.com/Arun123R"
                target="_blank"
                className="ml-3 text-blue-400 hover:text-purple-300 transition duration-300"
              >
                github.com/Arun123R
              </a>
            </div>

            {/* Portfolio */}
            <div>
              <span className="font-bold text-purple-300">
                Portfolio:
              </span>

              <a
                href="https://arun123r.github.io/Personal-Portfolio/"
                target="_blank"
                className="ml-3 text-blue-400 hover:text-purple-300 transition duration-300 break-all"
              >
                arun123r.github.io/Personal-Portfolio/
              </a>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact