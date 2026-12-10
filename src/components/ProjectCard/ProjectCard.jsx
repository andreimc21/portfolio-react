export default function ProjectCard({
  title,
  description,
  technologies,
  image,
}) {
  return (
    <div className="group bg-[#112e42] rounded-2xl overflow-hidden border border-cyan-500 shadow-lg hover:-translate-y-2 hover:shadow-[0_0_35px_#00e5ff] transition-all duration-300">

      {/* Project Image */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-6">

        <h3 className="text-2xl font-bold text-cyan-400">
          {title}
        </h3>

        <p className="mt-4 text-gray-400 leading-7">
          {description}
        </p>

        {/* Technology Badges */}
        <div className="flex flex-wrap gap-2 mt-6">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="bg-cyan-500/20 border border-cyan-400 text-cyan-300 px-3 py-1 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">

          <button
            className="flex-1 py-3 rounded-lg bg-cyan-400 text-[#081b29] font-bold hover:scale-105 transition duration-300"
          >
            View Project
          </button>

          <button
            className="flex-1 py-3 rounded-lg border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-[#081b29] transition duration-300"
          >
            GitHub
          </button>

        </div>

      </div>

    </div>
  );
}