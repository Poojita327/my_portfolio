// src/components/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-6"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-center">
        <p className="text-blue-400 uppercase tracking-widest mb-4 font-semibold">
          Welcome to my portfolio
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Poojita Kothagorla</span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-300 mb-10">
          A passionate <span className="text-white font-semibold">Full Stack Python Developer</span> who loves building scalable backend systems and modern, responsive web applications.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-xl border border-white/30 text-white font-semibold hover:bg-white hover:text-gray-900 transition"
          >
            Hire Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
