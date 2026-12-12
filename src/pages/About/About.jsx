
export default function About() {
  return (
    <section className="min-h-screen bg-[#081b29] text-white py-16 sm:py-20 pt-28 sm:pt-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Section Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-400 mt-3 sm:mt-4">
            Get to know me a little better.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Side - Image */}
          <div className="flex justify-center">
            <img
              src="/images/profile/profile.JPG"
              alt="Jerm Andrei B. Mc Carver"
              className="w-56 sm:w-72 md:w-80 max-w-full rounded-2xl border-4 border-cyan-400 shadow-[0_0_30px_#00e5ff] object-cover"
            />
          </div>

          {/* Right Side - About */}
          <div className="text-center md:text-left">

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
              Hi, I'm{" "}
              <span className="text-cyan-400">
                Jerm Andrei B. Mc Carver
              </span>
            </h3>

            <p className="mt-3 text-lg sm:text-xl text-cyan-400">
              BSIT Student
            </p>

            <p className="mt-6 sm:mt-8 text-gray-400 leading-7 sm:leading-8 text-sm sm:text-base lg:text-lg">
              I am currently pursuing a Bachelor of Science in Information
              Technology and enjoy developing responsive websites,
              database-driven applications, and software solutions.
            </p>

            <p className="mt-5 sm:mt-6 text-gray-400 leading-7 sm:leading-8 text-sm sm:text-base lg:text-lg">
              I continue to improve my skills in
              <span className="text-cyan-400 font-semibold">
                {" "}React
              </span>,
              <span className="text-cyan-400 font-semibold">
                {" "}JavaScript
              </span>,
              <span className="text-cyan-400 font-semibold">
                {" "}Java
              </span>,
              <span className="text-cyan-400 font-semibold">
                {" "}Python
              </span>,
              <span className="text-cyan-400 font-semibold">
                {" "}MySQL
              </span>, and modern web technologies while building personal
              and academic projects.
            </p>

            {/* CV Button */}
            <div className="mt-8 sm:mt-10">
              <button
                type="button"
                disabled
                className="w-full sm:w-auto bg-cyan-400 text-[#081b29] px-7 sm:px-8 py-3 rounded-lg font-semibold opacity-80 cursor-not-allowed"
              >
                Download CV (Coming Soon)
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
