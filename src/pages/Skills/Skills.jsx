
import SkillCard from "../../components/SkillCard/SkillCard";

export default function Skills() {
  return (
    <section className="min-h-screen bg-[#081b29] text-white py-16 sm:py-20 pt-28 sm:pt-32">

      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Section Title */}
        <div className="text-center mb-12 sm:mb-16">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-400 mt-3 sm:mt-4 max-w-xl mx-auto">
            Technologies and tools that I use in my projects.
          </p>

        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">

          <SkillCard
            title="Frontend Development"
            skills={[
              "HTML5",
              "CSS3",
              "JavaScript",
              "React",
              "Tailwind CSS",
            ]}
          />

          <SkillCard
            title="Backend Development"
            skills={[
              "Java",
              "Python",
            ]}
          />

          <SkillCard
            title="Database & Tools"
            skills={[
              "MySQL",
              "Git",
              "VS Code",
              "XAMPP",
            ]}
          />

        </div>

      </div>

    </section>
  );
}
