"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const nameText = "Karan Miratkar";
  const roles = ["Full Stack Developer", "AI Enthusiast", "Problem Solver"];

  const [displayedName, setDisplayedName] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing name
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedName(nameText.slice(0, i + 1));
      i++;
      if (i === nameText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Typing roles
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting) {
      timeout = setTimeout(() => {
        setDisplayedRole(currentRole.slice(0, displayedRole.length + 1));
      }, 80);

      if (displayedRole === currentRole) {
        setTimeout(() => setIsDeleting(true), 1000);
      }
    } else {
      timeout = setTimeout(() => {
        setDisplayedRole(currentRole.slice(0, displayedRole.length - 1));
      }, 50);

      if (displayedRole === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedRole, isDeleting, roleIndex]);

  return (
    <section id="home" className="h-screen flex flex-col justify-center items-center text-center">

      {/* 👤 PROFILE IMAGE (BIGGER) */}
      <img
        src="/profile.jpg"
        alt="profile"
        className="w-40 h-40 rounded-full mb-6 border-2 border-purple-500 
        transition duration-300 
        hover:scale-110 
        hover:border-purple-400 
        hover:shadow-[0_0_30px_rgba(168,85,247,0.7)]"
      />

      {/* ✨ NAME (MORE REDUCED) */}
      <h1 className="text-2xl md:text-4xl font-bold">
        Hi, I'm{" "}
        <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          {displayedName}
        </span>
      </h1>

      {/* 🔁 ROLE */}
      <p className="mt-4 text-purple-400 text-lg h-6">
        {displayedRole}
        <span className="animate-pulse">|</span>
      </p>

      <p className="mt-2 text-gray-500">
        I build web apps, AI systems & real-world solutions
      </p>

      {/* BUTTON */}
      <div className="mt-6 flex justify-center">
        <a
          href="/resume.pdf"
          target="_blank"
          className="px-6 py-3 rounded-lg border border-white/20 
          transition duration-300 
          hover:bg-purple-500 hover:text-white hover:shadow-lg hover:shadow-purple-500/40 
          active:scale-95 active:bg-purple-700"
        >
          Download Resume
        </a>
      </div>

      {/* FLOATING IMAGE */}
      <motion.img
        src="/setup.png"
        alt="setup"
        className="w-[320px] mt-10"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

    </section>
  );
}