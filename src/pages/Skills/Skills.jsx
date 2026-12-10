import SkillCard from "../../components/SkillCard/SkillCard";

export default function Skills() {
  return (
    <section className="min-h-screen bg-[#081b29] text-white py-20">

      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Technologies and tools that I use in my projects.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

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