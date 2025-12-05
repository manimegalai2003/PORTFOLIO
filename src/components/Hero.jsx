import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center 
      px-6 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white"
    >
      <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
        Hi, I'm <span className="text-purple-300">Manimegalai</span>
      </h1>

      <p className="mt-2 text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
        React Developer • Frontend Designer • Web Developer • Data Analyst
        <br />I build modern, responsive and user-friendly applications.
      </p>

      <br />
      <br />
      <div className="flex gap-6 mt-6">
        <a
          href="https://github.com/manimegalai2003"
          target="_blank"
          className="text-white text-3xl hover:text-purple-300 transition"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/manimegalai-sekar/"
          target="_blank"
          className="text-white text-3xl hover:text-purple-300 transition"
        >
          <FaLinkedin />
        </a>

        <a
          href="mailto:manimegalaisekar.sm@gmail.com"
          className="text-white text-3xl hover:text-purple-300 transition"
        >
          <FiMail />
        </a>
      </div>

      <a
        href="#projects"
        className="mt-8 px-8 py-3 bg-purple-600 hover:bg-purple-700 transition 
        rounded-lg text-white font-semibold shadow-lg"
      >
        View My Work
      </a>
    </section>
  );
}
