import { Link } from "react-router-dom";
import TypingText from "../../../components/TypingText/TypingText";
import {
  FaGithub,
  FaFacebook,
  FaEnvelope,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-[90vh] bg-[#081b29] flex items-center">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <p className="text-2xl text-gray-300">
            Hello, It's Me 👋
          </p>

          <h1 className="text-6xl lg:text-7xl font-extrabold mt-4 leading-tight">
            Jerm Andrei
            <br />
            <span className="text-cyan-400">
              B. Mc Carver
            </span>
          </h1>

          <h2 className="mt-6 text-3xl font-semibold">
            <span className="text-white">
            I'm a{" "}
            </span>

            <TypingText
              words={[
              "BSIT Student",
              "React Developer",
              "Java Programmer",
              "Database Enthusiast",
              ]}
            />
          </h2>

          <p className="mt-8 text-lg text-gray-400 leading-8 max-w-xl">
            I am a BSIT student passionate about developing responsive web
            applications, database systems, and user-friendly interfaces using
            <span className="text-cyan-400 font-semibold"> React</span>,
            <span className="text-cyan-400 font-semibold"> Java</span>,
            <span className="text-cyan-400 font-semibold"> Python</span>, and
            <span className="text-cyan-400 font-semibold"> MySQL</span>.
          </p>

          {/* Buttons */}
          <div className="flex gap-5 mt-10">

            <Link
              to="/projects"
              className="px-8 py-3 rounded-lg bg-cyan-400 text-[#081b29] font-bold shadow-lg shadow-cyan-500/40 hover:scale-105 transition duration-300"
            >
              View Projects
            </Link>

            <Link
              to="/contact"
              className="px-8 py-3 rounded-lg border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-[#081b29] transition duration-300"
            >
              Contact Me
            </Link>

          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-10">

            <a
              href="#"
              className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-[#081b29] hover:scale-110 transition duration-300"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-[#081b29] hover:scale-110 transition duration-300"
            >
              <FaFacebook size={22} />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-[#081b29] hover:scale-110 transition duration-300"
            >
              <FaEnvelope size={22} />
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-cyan-400 blur-3xl opacity-20 animate-pulse"></div>

            <img
              src="/images/profile/profile.JPG"
              alt="Profile"
              className="relative w-80 md:w-96 rounded-full border-4 border-cyan-400 shadow-[0_0_50px_#00e5ff] hover:scale-105 transition duration-500"
            />

          </div>

        </div>

      </div>
    </section>
  );
}