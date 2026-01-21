// src/components/Contact.jsx
import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative bg-gray-900 text-white py-24 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          Get In <span className="text-blue-400">Touch</span>
        </h2>

        <p className="text-gray-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
          I’m currently open to opportunities as a <span className="text-white font-semibold">Full Stack Python Developer</span>.
          Whether you have a question, project idea, or job opportunity, feel free to reach out.
        </p>

        {/* Contact Card */}
        <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-xl">
          <p className="text-gray-300 mb-6">
            📧 Email me directly at
          </p>

          <a
            href="mailto:poojitakothagorla@gmail.com"
            className="inline-block w-full px-6 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold text-lg shadow-lg hover:scale-105 transition-transform"
          >
            Send Email
          </a>

          <p className="text-gray-400 text-sm mt-6">
            I usually respond within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
