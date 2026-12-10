import { FaEnvelope, FaFacebook, FaGithub, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="min-h-screen bg-[#081b29] text-white py-20">
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Have a question or want to collaborate? Feel free to reach out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Side */}
          <div className="bg-[#112e42] rounded-xl p-8 border border-cyan-500">

            <h3 className="text-3xl font-bold text-cyan-400 mb-8">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400 text-2xl" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-400">
                    your_email@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaGithub className="text-cyan-400 text-2xl" />
                <div>
                  <p className="font-semibold">GitHub</p>
                  <p className="text-gray-400">
                    github.com/yourusername
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaFacebook className="text-cyan-400 text-2xl" />
                <div>
                  <p className="font-semibold">Facebook</p>
                  <p className="text-gray-400">
                    facebook.com/yourprofile
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-gray-400">
                    Philippines
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="bg-[#112e42] rounded-xl p-8 border border-cyan-500">

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-lg bg-[#081b29] border border-cyan-500 outline-none focus:ring-2 focus:ring-cyan-400"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-lg bg-[#081b29] border border-cyan-500 outline-none focus:ring-2 focus:ring-cyan-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-3 rounded-lg bg-[#081b29] border border-cyan-500 outline-none focus:ring-2 focus:ring-cyan-400"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full px-4 py-3 rounded-lg bg-[#081b29] border border-cyan-500 outline-none resize-none focus:ring-2 focus:ring-cyan-400"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-cyan-400 text-[#081b29] py-3 rounded-lg font-bold hover:bg-cyan-300 transition duration-300"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}