// src/components/Projects.jsx
import React from "react";
import { Github, ExternalLink, GraduationCap, Utensils } from "lucide-react";

const projects = [
  {
    title: "Email Classifier",
    icon: <GraduationCap size={26} />,
    description:
      "Developed a Python-based email classification system that automatically identifies and categorizes emails (such as spam or non-spam) using machine learning, with a web interface for user interaction and result visualization.",
    tech: ["Python", "Django", "MySQL", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/Poojita327/email_classifier_backend",
    live: "",
  },
  {
    title: "Online Food Ordering System",
    icon: <Utensils size={26} />,
    description:
      "A responsive food ordering platform where users can browse menus, add items to cart, place orders, and track order status. Includes admin panel for menu and order management.",
    tech: ["Python", "Django", "React", "CSS", "MySQL"],
    live: "",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-gray-900 text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16">
          My <span className="text-blue-400">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-lg hover:shadow-2xl transition"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-6 text-blue-400">
                {project.icon}
                <h3 className="text-2xl font-semibold text-white">
                  {project.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-3 mb-8">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 transition"
                >
                  <Github size={18} /> GitHub
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 hover:scale-105 transition-transform"
                  >
                    <ExternalLink size={18} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;