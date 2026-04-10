"use client";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="pt-48 pb-24 px-4 scroll-mt-32"
    >
      <div className="max-w-3xl mx-auto text-center">

        {/* TITLE */}
        <h2 className="text-4xl font-bold mb-10">
          Contact Me
        </h2>

        {/* CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10"
        >

          {/* MESSAGE */}
          <p className="text-gray-400 mb-8">
            Open to opportunities and collaborations.
          </p>

          {/* EMAIL */}
          <a
              href="mailto:karanmiratkar593@gmail.com"
              className="flex justify-center items-center gap-2 text-gray-300 mb-6 hover:text-purple-400 transition"
          >
              <FaEnvelope />
              <span>karanmiratkar593@gmail.com</span>
            </a>

          {/* ICONS */}
          <div className="flex justify-center gap-6 text-2xl">

            <a
              href="https://github.com/KARAN04-miratkar"
              target="_blank"
              className="text-gray-400 hover:text-white transition hover:scale-110"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/karan-miratkar-330aa1270"
              target="_blank"
              className="text-gray-400 hover:text-blue-400 transition hover:scale-110"
            >
              <FaLinkedin />
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
}