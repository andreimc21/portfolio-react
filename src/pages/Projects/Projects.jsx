
import ProjectCard from "../../components/ProjectCard/ProjectCard";

export default function Projects() {
  return (
    <section className="min-h-screen bg-[#081b29] text-white py-16 sm:py-20 pt-28 sm:pt-32">

      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-400 mt-3 sm:mt-4 max-w-xl mx-auto">
            Some of the projects I have built during my studies.
          </p>

        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">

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
