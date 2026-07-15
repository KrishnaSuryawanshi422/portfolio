import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import { FaLinkedin, FaGithub, FaEnvelope} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-24 md:mt-10"
    >
      <div className="relative overflow-hidden pt-28">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                  delayChildren: 0.15,
                },
              },
            }}
            className="grid md:grid-cols-2 gap-10 items-center"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
            >
              <h1 className="font-display text-3xl md:text-3xl font-medium pb-4">
                Hi👋, I'm Krishna Suryawanshi
              </h1>

              <h2 className="font-display text-xl md:text-xl text-gray-200 font-semibold">
                {" "}
                <span className="text-accent text-gray-200">
                  <ReactTyped
                    strings={["Data Analyst", "Power BI Developer", "Fast Learner"]}
                    typeSpeed={80}
                    backSpeed={40}
                    backDelay={1200}
                    loop
                  />
                </span>
              </h2>

              <p className="mt-4 text-subtext text-justify">
                Motivated and detail-oriented Data Analyst with a passion for analyzing data and uncovering actionable insights. 
                Skilled in SQL, Python, Excel, Power BI, and data visualization to solve business challenges and support informed decision-making.
                Eager to apply analytical, problem-solving, and critical-thinking skills to deliver impactful, data-driven solutions.
              </p>

              <motion.div
                className="mt-6 flex items-center gap-5"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.4 },
                  },
                }}
              >
                <motion.a
                  href="https://www.linkedin.com/in/krishna-suryawanshi-81b13b374"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15 }}
                  className="text-2xl text-subtext hover:text-accent transition"
                >
                  <FaLinkedin />
                </motion.a>

                <motion.a
                  href="https://github.com/KrishnaSuryawanshi422"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15 }}
                  className="text-2xl text-subtext hover:text-accent transition"
                >
                  <FaGithub />
                </motion.a>
                <motion.a
                  href="mailto:krishna.ksuryawanshi04@gmail.com"
                  whileHover={{ scale: 1.15 }}
                  className="text-2xl text-subtext hover:text-accent transition"
                >
                  <FaEnvelope />
                </motion.a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <div
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(79,209,197,0.35), transparent 70%)",
          }}
        />
      </div>
    </section>
  );
}
