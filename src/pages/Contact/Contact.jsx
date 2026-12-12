
import {
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="min-h-screen bg-[#081b29] text-white py-16 sm:py-20 pt-28 sm:pt-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-400 mt-3 sm:mt-4 max-w-xl mx-auto leading-relaxed">
            Have a question or want to collaborate? Feel free to reach out.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">

          {/* Contact Information */}
          <div className="bg-[#112e42] rounded-xl p-5 sm:p-8 border border-cyan-500">

            <h3 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-6 sm:mb-8">
              Get In Touch
            </h3>

            <div className="space-y-6">

              {/* Email */}
              <a
                href="mailto:andreimccarver16@gmail.com"
                className="flex items-start gap-4 min-w-0 group"
              >
                <FaEnvelope className="text-cyan-400 text-xl sm:text-2xl mt-1 shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold group-hover:text-cyan-400 transition">
                    Email
                  </p>
                  <p className="text-sm sm:text-base text-gray-400 break-all">
                    andreimccarver16@gmail.com
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/andreimc21"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 min-w-0 group"
              >
                <FaGithub className="text-cyan-400 text-xl sm:text-2xl mt-1 shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold group-hover:text-cyan-400 transition">
                    GitHub
                  </p>
                  <p className="text-sm sm:text-base text-gray-400 break-all">
                    github.com/andreimc21
                  </p>
                </div>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/Urban.Legend.Mcblow/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 min-w-0 group"
              >
                <FaFacebook className="text-cyan-400 text-xl sm:text-2xl mt-1 shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold group-hover:text-cyan-400 transition">
                    Facebook
                  </p>
                  <p className="text-sm sm:text-base text-gray-400 break-all">
                    Urban.Legend.Mcblow
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-cyan-400 text-xl sm:text-2xl mt-1 shrink-0" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-sm sm:text-base text-gray-400">
                    Philippines
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#112e42] rounded-xl p-5 sm:p-8 border border-cyan-500">

            <form
              className="space-y-4 sm:space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                aria-label="Full Name"
                autoComplete="name"
                required
                className="w-full min-w-0 px-4 py-3 text-sm sm:text-base rounded-lg bg-[#081b29] border border-cyan-500 outline-none focus:ring-2 focus:ring-cyan-400 placeholder:text-gray-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                aria-label="Email Address"
                autoComplete="email"
                required
                className="w-full min-w-0 px-4 py-3 text-sm sm:text-base rounded-lg bg-[#081b29] border border-cyan-500 outline-none focus:ring-2 focus:ring-cyan-400 placeholder:text-gray-400"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                aria-label="Subject"
                required
                className="w-full min-w-0 px-4 py-3 text-sm sm:text-base rounded-lg bg-[#081b29] border border-cyan-500 outline-none focus:ring-2 focus:ring-cyan-400 placeholder:text-gray-400"
              />

              <textarea
                name="message"
                rows="6"
                placeholder="Your Message"
                aria-label="Your Message"
                required
                className="w-full min-w-0 px-4 py-3 text-sm sm:text-base rounded-lg bg-[#081b29] border border-cyan-500 outline-none resize-y focus:ring-2 focus:ring-cyan-400 placeholder:text-gray-400"
              />

              <button
                type="submit"
                className="w-full bg-cyan-400 text-[#081b29] py-3 rounded-lg font-bold hover:bg-cyan-300 active:scale-[0.98] transition duration-300"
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
