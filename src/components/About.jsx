// src/components/About.jsx
import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="relative bg-gray-900 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        {/* Image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-3xl overflow-hidden border border-white/10 shadow-xl">
            <img
              src="/img.jpg"
              alt="poojita kothagorla"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-indigo-500/20"></div>
          </div>
        </div>

        {/* Content */}
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            About <span className="text-blue-400">Me</span>
          </h2>

          <p className="text-gray-300 leading-relaxed mb-6">
  Hello! I'm <span className="text-white font-semibold">Poojita Kothagorla</span>, a results-driven 
  <span className="text-blue-400 font-semibold"> Full Stack Python Developer</span> passionate about building scalable, secure, and user-friendly web applications.
  I specialize in developing robust backend systems using 
  <span className="font-semibold text-white"> Python, Django</span> and crafting responsive, modern frontends with 
  <span className="font-semibold text-white"> React.js</span>.
</p>


          <p className="text-gray-300 leading-relaxed mb-6">
  I have hands-on experience designing RESTful APIs, integrating databases using 
  <span className="text-white font-semibold"> MySQL</span>, and deploying applications on 
  <span className="text-white font-semibold"> Cloud platforms</span>. 
  I enjoy solving real-world problems, writing clean and maintainable code, and delivering complete end-to-end solutions that create meaningful user experiences.
</p>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-sm text-gray-400">Experience</p>
              <p className="text-lg font-semibold">Full Stack Development</p>

            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-sm text-gray-400">Tech Stack</p>
              <p className="text-lg font-semibold">Python • Django</p>

            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-sm text-gray-400">Frameworks</p>
              <p className="text-lg font-semibold">REST APIs • Databases</p>

            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-sm text-gray-400">Frontend</p>
              <p className="text-lg font-semibold">React • Tailwind</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
