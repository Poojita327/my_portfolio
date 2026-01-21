// src/components/Skills.jsx
import React from "react";
import {
  Code,
  Database,
  Server,
  Cloud,
  Wrench,
  Layout,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code size={24} />,
    skills: ["Python", "Java", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    icon: <Layout size={24} />,
    skills: ["HTML5", "CSS3", "React.js"],
  },
  {
    title: "Backend",
    icon: <Server size={24} />,
    skills: ["Django","REST APIs"],
  },
  {
    title: "Databases",
    icon: <Database size={24} />,
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    title: "Tools",
    icon: <Wrench size={24} />,
    skills: ["Git", "GitHub","VS Code"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="bg-gray-900 text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16">
          My <span className="text-blue-400">Skills</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg hover:shadow-xl transition"
            >
              <div className="flex items-center gap-3 mb-6 text-blue-400">
                {category.icon}
                <h3 className="text-xl font-semibold text-white">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-sm font-semibold shadow hover:scale-105 transition-transform"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
