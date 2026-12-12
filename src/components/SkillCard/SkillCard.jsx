
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaPython,
  FaGitAlt,
  FaDatabase,
} from "react-icons/fa";

import { RiTailwindCssFill } from "react-icons/ri";

const iconMap = {
  HTML5: <FaHtml5 className="text-orange-500 text-2xl sm:text-3xl" />,
  CSS3: <FaCss3Alt className="text-blue-500 text-2xl sm:text-3xl" />,
  JavaScript: <FaJs className="text-yellow-400 text-2xl sm:text-3xl" />,
  React: <FaReact className="text-cyan-400 text-2xl sm:text-3xl" />,
  "Tailwind CSS": (
    <RiTailwindCssFill className="text-sky-400 text-2xl sm:text-3xl" />
  ),
  Java: <FaJava className="text-red-500 text-2xl sm:text-3xl" />,
  Python: <FaPython className="text-yellow-300 text-2xl sm:text-3xl" />,
  MySQL: <FaDatabase className="text-blue-400 text-2xl sm:text-3xl" />,
  Git: <FaGitAlt className="text-orange-600 text-2xl sm:text-3xl" />,
  "VS Code": "💻",
  XAMPP: "🖥️",
};

export default function SkillCard({ title, skills }) {
  return (
    <div className="h-full bg-[#112e42] border border-cyan-500 rounded-2xl p-5 sm:p-6 md:p-8 hover:-translate-y-2 hover:shadow-[0_0_30px_#00e5ff] transition duration-300">

      <h3 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-6 sm:mb-8">
        {title}
      </h3>

      <div className="space-y-4 sm:space-y-5">
        {skills.map((skill) => (
          <div
            key={skill}
            className="flex items-center gap-3 sm:gap-4 text-base sm:text-lg"
          >
            <div className="flex items-center justify-center min-w-8">
              {iconMap[skill]}
            </div>

            <span className="text-gray-300 break-words">
              {skill}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
