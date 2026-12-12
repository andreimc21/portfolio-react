
export default function ProjectCard({
  title,
  description,
  technologies,
  image,
  link,
  github,
}) {
  return (
    <div className="group h-full flex flex-col bg-[#112e42] rounded-2xl overflow-hidden border border-cyan-500 shadow-lg hover:-translate-y-2 hover:shadow-[0_0_35px_#00e5ff] transition-all duration-300">

      {/* Project Image */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-48 sm:h-52 md:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">

        <h3 className="text-xl sm:text-2xl font-bold text-cyan-400">
          {title}
        </h3>

        <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-400 leading-6 sm:leading-7">
          {description}
        </p>

        {/* Technology Badges */}
        <div className="flex flex-wrap gap-2 mt-5 sm:mt-6">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="bg-cyan-500/20 border border-cyan-400 text-cyan-300 px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-auto pt-6">

          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-3 px-3 rounded-lg bg-cyan-400 text-[#081b29] text-sm sm:text-base font-bold hover:scale-105 transition duration-300"
            >
              View Project
            </a>
          ) : (
            <button
              disabled
              className="flex-1 py-3 px-3 rounded-lg bg-gray-500 text-gray-300 text-sm sm:text-base font-bold cursor-not-allowed"
            >
              Coming Soon
            </button>
          )}

          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-3 px-3 rounded-lg border border-cyan-400 text-cyan-400 text-sm sm:text-base hover:bg-cyan-400 hover:text-[#081b29] transition duration-300"
            >
              GitHub
            </a>
          ) : (
            <button
              disabled
              className="flex-1 py-3 px-3 rounded-lg border border-gray-500 text-gray-500 text-sm sm:text-base cursor-not-allowed"
            >
              GitHub
            </button>
          )}

        </div>
      </div>
    </div>
  );
}
