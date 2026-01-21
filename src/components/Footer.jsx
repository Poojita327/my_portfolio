// src/components/Footer.jsx
import React from "react";
import { Linkedin, Github, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-white/10 text-gray-400 py-10 mt-24">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left */}
        <p className="text-center md:text-left text-sm">
          &copy; {new Date().getFullYear()} Poojita Kothagorla. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex items-center space-x-6">
          <a
            href="https://www.linkedin.com/in/kothagorla-poojita-65824a293"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </a>

          <a
            href="https://github.com/Poojita327"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
            aria-label="GitHub"
          >
            <Github size={22} />
          </a>

          <a
            href="mailto:poojitakothagorla@gmail.com.com"
            className="hover:text-indigo-400 transition"
            aria-label="Email"
          >
            <Mail size={22} />
          </a>
        </div>

        {/* Quick Links */}
        <div className="flex space-x-6 text-sm">
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;