import { useParams, useNavigate } from "react-router-dom";
import { projects } from "./projectsData";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-10">
        <p className="text-red-400">Project not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-gray-400 hover:text-gray-300 transition"
      >
        <span className="text-xl">←</span>
        <span className="text-sm">Back to Projects</span>
      </button>

      <h1 className="text-3xl font-bold border-l-3 border-accent pl-2">{project.title}</h1>

      <p className="mt-4 text-subtext text-justify leading-relaxed">
        {project.fullDesc}
      </p>

      {project.responsibilities && (
        <div className="mt-6">
          <h3 className="font-semibold mb-2 text-xl">Key Responsibilities</h3>
          <ul className="list-disc list-inside space-y-2 text-subtext text-justify leading-relaxed">
            {project.responsibilities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Tech Stack</h3>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-md bg-white/10 border border-white/10 text-sm backdrop-blur-sm hover:bg-white/20 transition"

            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
