
import { Link } from "react-router-dom";
import TypingText from "../../../components/TypingText/TypingText";
import {
  FaGithub,
  FaFacebook,
  FaEnvelope,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#081b29] flex items-center pt-24 pb-12 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* Left Side */}
        <div className="text-center md:text-left order-2 md:order-1">

          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300">
            Hello, It's Me 👋
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold mt-4 leading-tight">
            Jerm Andrei
            <br />
            <span className="text-cyan-400">
              B. Mc Carver
            </span>
          </h1>

          <h2 className="mt-5 text-xl sm:text-2xl lg:text-3xl font-semibold text-white">
            I'm a{" "}
            <TypingText
              words={[
                "BSIT Student",
                "React Developer",
                "Java Programmer",
                "Database Enthusiast",
              ]}
            />
          </h2>

          <p className="mt-6 sm:mt-8 text-sm sm:text-base lg:text-lg text-gray-400 leading-7 sm:leading-8 max-w-xl mx-auto md:mx-0">
            I am a BSIT student passionate about developing responsive web
            applications, database systems, and user-friendly interfaces using
            <span className="text-cyan-400 font-semibold"> React</span>,
            <span className="text-cyan-400 font-semibold"> Java</span>,
            <span className="text-cyan-400 font-semibold"> Python</span>, and
            <span className="text-cyan-400 font-semibold"> MySQL</span>.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-8 sm:mt-10">

            <Link
              to="/projects"
              className="w-full sm:w-auto text-center px-7 py-3 rounded-lg bg-cyan-400 text-[#081b29] font-bold shadow-lg shadow-cyan-500/40 hover:scale-105 transition duration-300"
            >
              View Projects
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto text-center px-7 py-3 rounded-lg border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-[#081b29] transition duration-300"
            >
              Contact Me
            </Link>

          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start gap-5 mt-8 sm:mt-10">

            {/* GitHub */}
            <a
              href="https://github.com/andreimc21"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-[#081b29] hover:scale-110 transition duration-300"
            >
              <FaGithub size={22} />
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/Urban.Legend.Mcblow/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-[#081b29] hover:scale-110 transition duration-300"
            >
              <FaFacebook size={22} />
            </a>

            {/* Email */}
            <a
              href="mailto:andreimccarver16@gmail.com"
              aria-label="Email"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-[#081b29] hover:scale-110 transition duration-300"
            >
              <FaEnvelope size={22} />
            </a>

          </div>

        </div>

        {/* Right Side - Profile Image */}
        <div className="flex justify-center items-center order-1 md:order-2">

          <div className="relative w-56 sm:w-72 md:w-80 lg:w-96 max-w-full">

            <div className="absolute inset-0 rounded-full bg-cyan-400 blur-3xl opacity-20 animate-pulse"></div>

            <img
              src="/images/profile/profile.JPG"
              alt="Jerm Andrei B. Mc Carver"
              className="relative w-full aspect-square object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_50px_#00e5ff] hover:scale-105 transition duration-500"
            />

          </div>

        </div>

      </div>
    </section>
  );
}
