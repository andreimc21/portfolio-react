import ProjectCard from "../../components/ProjectCard/ProjectCard";

export default function Projects() {
  return (
    <section className="min-h-screen bg-[#081b29] text-white py-20">

      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Some of the projects I have built during my studies.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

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

          <ProjectCard
            title="Visitor Log System"
            description="A visitor management application with local storage and XML export."
            technologies={[
              "HTML",
              "CSS",
              "JavaScript",
            ]}
            image="/images/projects/project1.jpg"
          />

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