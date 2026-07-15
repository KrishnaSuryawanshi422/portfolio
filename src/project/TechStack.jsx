import {
  SiPython,
  SiMysql,
  SiPandas,
  SiNumpy,
  SiJupyter,
  SiGit,
  SiGithub,
} from "react-icons/si";

import {
  FaChartBar,
  FaDatabase,
  FaMicrosoft,
} from "react-icons/fa";

import { TbReportAnalytics } from "react-icons/tb";

const techs = [
  { name: "SQL", icon: SiMysql, color: "text-yellow-400" },
  { name: "Python", icon: SiPython, color: "text-yellow-400" },
  { name: "Microsoft Excel", icon: FaMicrosoft, color: "text-green-500" },
  { name: "Advanced Excel", icon: FaMicrosoft, color: "text-green-500" },
  { name: "Power BI", icon: FaChartBar, color: "text-yellow-500" },
  {name:   "Tableau", icon: FaChartBar, color: "text-blue-500"},
  { name: "Dashboard Development", icon: FaChartBar, color: "text-cyan-500" },
  { name: "DAX", icon: FaChartBar, color: "text-yellow-600" },
  { name: "KPI Reporting", icon: FaChartBar, color: "text-orange-400" },
  { name: "Exploratory Data Analysis (EDA)", icon: TbReportAnalytics, color: "text-pink-400" },
  { name: "Pandas", icon: SiPandas, color: "text-indigo-400" },
  { name: "NumPy", icon: SiNumpy, color: "text-cyan-400" },
  { name: "Data Cleaning", icon: FaDatabase, color: "text-green-400" },
  { name: "Data Transformation", icon: FaDatabase, color: "text-teal-400" },
  { name: "Data Visualization", icon: FaChartBar, color: "text-blue-400" },
  {name: "Data Manipulation", icon: FaDatabase, color: "text-purple-400"},
  { name: "Data Analysis", icon: TbReportAnalytics, color: "text-pink-400" },
  { name: "Data Modeling", icon: FaDatabase, color: "text-yellow-400" },
  {name: "Data Extraction", icon: FaDatabase, color: "text-red-400"},
  { name: "Business Intelligence", icon: TbReportAnalytics, color: "text-purple-500" },
  { name: "Git", icon: SiGit, color: "text-orange-600" },
  { name: "GitHub", icon: SiGithub, color: "text-white" }, 
  { name: "Jupyter Notebook", icon: SiJupyter, color: "text-orange-500" },
];

export default function TechStack() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {techs.map(({ name, icon: Icon, color }) => (
        <div
          key={name}
          className="
            p-4 rounded-xl text-center text-sm font-medium
            bg-white/10 border border-white/10 backdrop-blur-sm
            transition-transform duration-300
            hover:scale-[1.05]
            active:scale-[0.97]
            flex flex-col items-center justify-center gap-3
            min-h-[130px]
          "
        >
          <Icon className={`text-4xl ${color}`} />
          <span className="text-white/90 text-center">{name}</span>
        </div>
      ))}
    </div>
  );
}
