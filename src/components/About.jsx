import { motion } from "framer-motion";

export default function About() {

  const handleDownload = () => {
    const newCount = downloads + 1;
    localStorage.setItem("resumeDownloads", newCount);
    setDownloads(newCount);
  };

  return (
    <section
      id="about"
      className="scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          variants={{
            hidden: { opacity: 0, y: 28 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
          className=" rounded-xl max-w-4xl"
        >
          <h2 className="font-display text-3xl font-semibold text-gray-400">About</h2>

          <p className="mt-3 text-subtext text-justify leading-relaxed">
            I am a passionate Data Analyst with practical experience in data analysis, visualization, and reporting. 
            Skilled in SQL, Python, Excel, and Power BI, I transform raw data into meaningful insights, build interactive dashboards, and uncover trends that help organizations make informed business decisions.

            
            <br></br>
            <br />
            Passionate about using data to solve real-world business challenges, I enjoy analyzing trends, identifying opportunities, and delivering actionable insights.
            I am eager to contribute to data-driven decision-making while continuously enhancing my analytical and technical skills in a dynamic work environment.
            
            <br></br>
          </p>

          <div className="mt-6">
            <a
              href="/resume.pdf "
              download="resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleDownload}
              className="inline-block mt-4 px-4 py-2 rounded-lg bg-gray-100/80 hover:bg-gray-300/100 text-sm font-medium text-black hover:scale-105"
            >
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
