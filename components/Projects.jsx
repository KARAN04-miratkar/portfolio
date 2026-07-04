"use client";
import { motion } from "framer-motion";

const projects = [
  {
    title: "LeadRadar AI",
    description:
      "AI-based lead generation system using Firecrawl and Google Cloud to extract and filter high-quality leads automatically.",
    tech: "Python, AI, Firecrawl, Google Cloud",
    image: "/projects/leadradar.png",
    github: "https://github.com/KARAN04-miratkar/lead_radar_ai",
  },
  {
    title: "Restaurant Booking App",
    description:
      "Full-stack MERN application with authentication, cart system, admin dashboard, and dynamic menu management.",
    tech: "MongoDB, Express, React, Node.js",
    image: "/projects/foodapp.png",
    github: "https://github.com/KARAN04-miratkar/restaurant-food-booking",
  },
  {
    title: "Notepad Android App",
    description:
      "Android notes application with theme customization, structured organization, and user-friendly interface.",
    tech: "Java, Android, SQLite",
    image: "/projects/notepad.png",
    github: "https://github.com/KARAN04-miratkar/notepad-app",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="pt-6 pb-16 px-6 scroll-mt-32">
      {/* TITLE */}
      <h2 className="text-4xl font-bold text-center mb-10">
        Projects
      </h2>

      {/* CONTENT WRAPPER */}
      <div className="max-w-6xl mx-auto space-y-10 py-6">

        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            {/* GRID LAYOUT */}
            <div className="grid md:grid-cols-2 items-center gap-10">

              {/* IMAGE */}
              <div className="flex justify-center items-start">
                <div className="overflow-hidden rounded-lg border border-white/10 p-1 bg-black/20">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="max-h-[160px] w-auto object-contain rounded-md hover:scale-105 transition duration-500"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-center md:text-left">

                <h3 className="text-lg font-semibold mb-2 text-purple-400">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-2">
                  {project.description}
                </p>

                <p className="text-xs text-gray-500 mb-3">
                  {project.tech}
                </p>

                <a
                  href={project.github}
                  target="_blank"
                  className="inline-block px-3 py-1 text-xs border border-purple-500 rounded-md hover:bg-purple-500 hover:text-white transition"
                >
                  View Code
                </a>

              </div>

            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}