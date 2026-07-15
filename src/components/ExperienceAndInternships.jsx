import { motion } from "framer-motion";
import InternshipCertificateImg from "../assets/Internship Certificate.jpeg";

export default function Experience() {
  return (
    <section
      id="about"
      className="scroll-mt-24"
    >
      <section className="mx-auto max-w-6xl px-6">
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
          className="rounded-xl"
        >
          <h2 className="font-display text-3xl font-semibold text-gray-400">Experience and Internships</h2>

          <div className="mt-10 max-w-4xl">
            <div className="relative border-l-2 border-white/20 pl-8">
              <span className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-primary"></span>

              <div className="glass rounded-xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-2xl font-medium text-white">
                    Data Analyst Intern
                  </h3>
                  <span className="text-m text-subtext text-gray-300">
                    Feb 2026 – may 2026
                  </span>
                </div>

                <p className="mt-1 mb-3 text-m text-subtext text-gray-300">
                  CodTechIT Solutions Pvt. Ltd., Hyderabad
                </p>

                <hr />

                <ul className="mt-4 list-disc space-y-2 pl-5 text-m text-subtext">
                  <a
  href={InternshipCertificateImg}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 mt-6 px-5 py-2 rounded-lg bg-white/10 border border-white/10 hover:bg-white/20 transition"
>
  📜 View Internship Certificate
</a>
                  <li>              
                   Analyzed and transformed datasets using SQL, Python, Excel, and Power BI to generate accurate, data-driven business insights.                
                  </li>
                  <li>
                   Developed interactive Power BI dashboards with DAX, KPIs, slicers, and custom visualizations to monitor business performance.
                  </li>
                  <li>
                   Performed data cleaning, preprocessing, and trend analysis on large datasets to improve reporting quality and uncover actionable insights
                  </li>
                  <li>
                  Automated data preparation workflows and delivered analytical reports that supported faster, informed business decision-making.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </section>
  );
}
