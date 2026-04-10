"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = ["home", "about", "projects", "skills", "contact"];

  const handleScroll = () => {
  let current = "home";

  sections.forEach((id) => {
    const section = document.getElementById(id);
    if (section) {
      const top = section.offsetTop - 200;

      if (window.scrollY >= top) {
        current = id;
      }
    }
  });

  setActive(current);
};

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (id) =>
    `hover:text-purple-400 transition ${
      active === id ? "text-purple-400" : ""
    }`;

  return (
    <nav className="fixed top-0 w-full flex justify-between px-8 py-3 backdrop-blur-md bg-white/5 z-50">

      <h1 className="font-bold text-lg underline underline-offset-4">
        Karan.dev
      </h1>

      <div className="space-x-6">
        <a href="#home" className={linkClass("home")}>Home</a>
        <a href="#about" className={linkClass("about")}>About</a>
        <a href="#projects" className={linkClass("projects")}>Projects</a>
        <a href="#skills" className={linkClass("skills")}>Skills</a>
        <a href="#contact" className={linkClass("contact")}>Contact</a>
      </div>

    </nav>
  );
}