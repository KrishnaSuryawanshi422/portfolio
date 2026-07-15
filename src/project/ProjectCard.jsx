import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <div className="glass rounded-xl p-5
                     transition-transform duration-300
                     hover:scale-[1.03]
                     active:scale-[0.97]"
    >

      <a
  href={project.image}
  target="_blank"
  rel="noopener noreferrer"
>
  <img
    src={project.image}
    alt={project.title}
    className="h-44 w-full object-cover mb-5 rounded cursor-pointer transition-transform duration-300 hover:scale-105"
  />
</a>

      <h3 className="text-xl text-gray-400 font-semibold">{project.title}</h3>

      <p className="mt-2 text-subtext line-clamp-3">
        {project.shortDesc}
      </p>

      <Link
        to={`/projects/${project.id}`}
        className="inline-block mt-4 px-4 py-2 mt-4 rounded-lg bg-gray-100/80 hover:bg-gray-300/100 text-sm font-medium text-black"
      >
        View Details
      </Link>
    </div>
  );
}
