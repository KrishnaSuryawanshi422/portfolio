import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "../project/ProjectCard";
import TechStack from "../project/TechStack";
import { projects } from "../project/projectsData";

export default function Projects() {
  const [active, setActive] = useState("projects");

  return (
    <section
      id="about"
      className="scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-display mb-6 font-semibold text-gray-400">Projects & Skills</h2>

        <div className="grid md:grid-cols-2 gap-6 mb-10">


          <button
            onClick={() => setActive("projects")}
            className={`p-6 rounded-xl text-lg font-medium transition-all duration-300
    backdrop-blur-md bg-white/5 border border-white/10
    ${active === "projects"
                ? "shadow-[0_10px_35px_rgba(168,85,247,0.35)]"
                : "shadow-[0_4px_15px_rgba(0,0,0,0.25)]"}
    hover:scale-[1.02]
    hover:border-white/20
    hover:shadow-[0_10px_35px_rgba(168,85,247,0.35)]`}
          >
            Projects
          </button>

          <button
            onClick={() => setActive("tech")}
            className={`p-6 rounded-xl text-lg font-medium transition-all duration-300
    backdrop-blur-md bg-white/5 border border-white/10
    ${active === "tech"
                ? "shadow-[0_10px_35px_rgba(168,85,247,0.35)]"
                : "shadow-[0_4px_15px_rgba(0,0,0,0.25)]"}
    hover:scale-[1.02]
    hover:border-white/20
    hover:shadow-[0_10px_35px_rgba(168,85,247,0.35)]`}
          >
            Skills
          </button>

        </div>

        <AnimatePresence mode="wait">
          {active === "projects" && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {projects.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <ProjectCard project={p} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {active === "tech" && (
            <motion.div
              key="tech"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
            >
              <TechStack />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
