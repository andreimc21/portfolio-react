
import ProjectCard from "../../components/ProjectCard/ProjectCard";

export default function Projects() {
  return (
    <section className="min-h-screen bg-[#081b29] text-white py-20">

      <div className="max-w-7xl mx-auto px-8">

        {/* Section Header */}
        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Some of the projects I have built during my studies.
          </p>

        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Library Management System */}
          <ProjectCard
            title="Library Management System"
            description="A system for managing books, borrowing records, and student transactions."
            technologies={[
              "HTML",
              "CSS",
              "JavaScript",
              "MySQL",
            ]}
            image="/images/projects/project1.jpg"
          />

          {/* Visitor Log System */}
          <ProjectCard
            title="Visitor Log System"
            description="A web-based visitor logging system designed to record, manage, and monitor visitor information through a digital logbook."
            technologies={[
              "HTML",
              "CSS",
              "JavaScript",
              "Local Storage",
              "XML",
            ]}
            image="/images/projects/visitor-log.webp"
            link="https://vistors-log.vercel.app/katawan.html"
            github="https://github.com/andreimc21/Vistors-log"
          />

          {/* Product Inventory System */}
          <ProjectCard
            title="Product Inventory System"
            description="A web-based inventory system for managing products and stock."
            technologies={[
              "JavaScript",
              "MySQL",
              "React",
            ]}
            image="/images/projects/project2.jpg"
          />

        </div>

      </div>

    </section>
  );
}
