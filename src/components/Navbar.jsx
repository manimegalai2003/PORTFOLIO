import React from "react";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] backdrop-blur-md border-b border-white/10 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-purple-300">MyPortfolio</h1>

        <ul className="hidden md:flex gap-8 text-gray-200 font-medium">
          <li>
            <a href="#home" className="hover:text-purple-300">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-purple-300">
              About
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-purple-300">
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-purple-300">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-purple-300">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
