"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="py-2 flex items-center justify-center px-8 scroll-mt-32"
    >
      <div className="max-w-6xl w-full mx-auto">

        {/* TITLE */}
        <h2 className="text-4xl font-bold mb-10 text-center">
          About Me
        </h2>

        {/* TEXT */}
        <div className="text-gray-400 text-lg leading-relaxed space-y-4 text-center md:text-left">

          <p>
            I am a passionate Software Engineer pursuing a B.E. in Information Technology
            with a CGPA of <span className="text-purple-400 font-semibold">9.25</span> (Graduation Year: 2026).
          </p>

          <p>
            I specialize in MERN stack and Mobile Application development and build scalable,
            real-world web applications.
          </p>

          <p>
            I have developed projects like a food booking platform,
            AI-based lead generation system, and Android applications.
          </p>

          <p>
            I enjoy solving real-world problems and continuously explore
            AI, cloud computing, and system design.
          </p>

        </div>

        {/* MAIN CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">

          <div className="group p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center transition duration-300 hover:bg-purple-500/10 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/30">
            <h3 className="text-2xl font-bold text-purple-400 group-hover:text-white">
              9.25
            </h3>
            <p className="text-gray-400 text-sm group-hover:text-gray-200">
              CGPA
            </p>
          </div>

          <div className="group p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center transition duration-300 hover:bg-purple-500/10 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/30">
            <h3 className="text-2xl font-bold text-purple-400 group-hover:text-white">
              5+
            </h3>
            <p className="text-gray-400 text-sm group-hover:text-gray-200">
              Projects
            </p>
          </div>

          <div className="group p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center transition duration-300 hover:bg-purple-500/10 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/30">
            <h3 className="text-2xl font-bold text-purple-400 group-hover:text-white">
              MERN
            </h3>
            <p className="text-gray-400 text-sm group-hover:text-gray-200">
              Stack
            </p>
          </div>

          <div className="group p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center transition duration-300 hover:bg-purple-500/10 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/30">
            <h3 className="text-2xl font-bold text-purple-400 group-hover:text-white">
              AI
            </h3>
            <p className="text-gray-400 text-sm group-hover:text-gray-200">
              Focus
            </p>
          </div>

        </div>

        {/* EXTRA INFO */}
        <div className="mt-14 grid md:grid-cols-3 gap-6">

          {/* INTERNSHIPS */}
          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 transition duration-300 hover:bg-purple-500/10 hover:border-purple-400">
  
            <h3 className="text-lg font-semibold mb-3 text-purple-400">
              Internships
            </h3>

            <ul className="text-gray-400 text-sm space-y-2 text-left">

              <li>
                <span className="font-semibold text-white">
                  Full Stack Web Development Intern
                </span>
                <div>Microspectra Software Technologies</div>
              </li>

              <li>
                <span className="font-semibold text-white">
                  Website Design & Development Intern
                </span>
                <div>Internship Studio</div>
              </li>

            </ul>

          </div>

          {/* INTERESTS */}
          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 transition duration-300 hover:bg-purple-500/10 hover:border-purple-400">
  
            <h3 className="text-lg font-semibold mb-3 text-purple-400">
              Areas of Interest
            </h3>

            <ul className="text-gray-400 text-sm space-y-1 text-left">

              <li className="hover:text-white transition">
                Full Stack Development
              </li>

              <li className="hover:text-white transition">
                Artificial Intelligence
              </li>

              <li className="hover:text-white transition">
                Cloud Computing
              </li>

              <li className="hover:text-white transition">
                System Design
              </li>

              <li className="hover:text-white transition">
                Application Development
              </li>

            </ul>

          </div>

          {/* ROLES */}
          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 transition duration-300 hover:bg-purple-500/10 hover:border-purple-400">
            
            <h3 className="text-lg font-semibold mb-3 text-purple-400">
              Open To Roles
            </h3>

            <ul className="text-gray-400 text-sm space-y-1 text-left">

              <li className="hover:text-white transition">
                Software Developer
              </li>

              <li className="hover:text-white transition">
                Full Stack Developer
              </li>

              <li className="hover:text-white transition">
                Backend Developer
              </li>

              <li className="hover:text-white transition">
                AI / ML Engineer
              </li>

              <li className="hover:text-white transition">
                Database Engineer
              </li>

            </ul>

          </div>

        </div>

      </div>
    </motion.section>
  );
}