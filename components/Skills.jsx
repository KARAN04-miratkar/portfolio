"use client";
import { motion } from "framer-motion";

const skills = [
  {
    title: "Languages",
    items: [
      { name: "Java", level: 85 },
      { name: "Python", level: 80 },
      { name: "C++", level: 75 },
      { name: "JavaScript", level: 85 },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "React.js", level: 85 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
      { name: "REST APIs", level: 85 },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 75 },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", level: 85 },
      { name: "Linux (Unix)", level: 75 },
      { name: "Excel", level: 70 },
    ],
  },
  {
    title: "Concepts",
    items: [
      { name: "DSA", level: 80 },
      { name: "OOP", level: 85 },
      { name: "DBMS", level: 80 },
      { name: "Operating Systems", level: 75 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="pt-0 py-20 px-4 scroll-mt-32">

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center mb-8">
          Skills
        </h2>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-5">

          {skills.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-purple-500/10 hover:border-purple-400 transition duration-300"
            >
              {/* CATEGORY TITLE */}
              <h3 className="text-lg font-semibold mb-4 text-purple-400">
                {category.title}
              </h3>

              {/* SKILLS */}
              <div className="space-y-4">

                {category.items.map((skill, i) => (
                  <div key={i}>

                    {/* NAME */}
                    <div className="flex justify-between text-sm text-gray-300 mb-1">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>

                    {/* PROGRESS BAR */}
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">

                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1 }}
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                      />

                    </div>

                  </div>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}