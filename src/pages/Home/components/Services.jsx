import {
  FaCode,
  FaDatabase,
  FaLaptopCode,
} from "react-icons/fa";

export default function Services() {
  return (
    <section className="bg-[#0a2235] py-20 text-white">
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            My <span className="text-cyan-400">Services</span>
          </h2>

          <p className="mt-4 text-gray-400">
            Here are some areas where I can apply my skills and knowledge.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-[#112e42] p-8 rounded-2xl border border-cyan-500 hover:-translate-y-2 hover:shadow-[0_0_25px_#00e5ff] transition duration-300">

            <FaCode className="text-5xl text-cyan-400 mb-6" />

            <h3 className="text-2xl font-bold mb-4">
              Frontend Development
            </h3>

            <p className="text-gray-400 leading-7">
              Creating responsive and modern websites using React, HTML, CSS, JavaScript, and Tailwind CSS.
            </p>

          </div>

          {/* Card 2 */}
          <div className="bg-[#112e42] p-8 rounded-2xl border border-cyan-500 hover:-translate-y-2 hover:shadow-[0_0_25px_#00e5ff] transition duration-300">

            <FaDatabase className="text-5xl text-cyan-400 mb-6" />

            <h3 className="text-2xl font-bold mb-4">
              Database Management
            </h3>

            <p className="text-gray-400 leading-7">
              Designing and managing relational databases using MySQL with proper normalization and SQL queries.
            </p>

          </div>

          {/* Card 3 */}
          <div className="bg-[#112e42] p-8 rounded-2xl border border-cyan-500 hover:-translate-y-2 hover:shadow-[0_0_25px_#00e5ff] transition duration-300">

            <FaLaptopCode className="text-5xl text-cyan-400 mb-6" />

            <h3 className="text-2xl font-bold mb-4">
              Software Development
            </h3>

            <p className="text-gray-400 leading-7">
              Building desktop and web applications using Java, Python, React, and other programming technologies.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}