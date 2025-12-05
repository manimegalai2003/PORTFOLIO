import profileImg from "../assets/manimegalai s.jpg"; 
export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT — Profile Image */}
        <div className="flex justify-center">
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 shadow-xl">
            <img
              src={profileImg}
              alt="Profile"
              className="w-64 h-64 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* RIGHT — About Text */}
        <div>
          <h2 className="text-4xl font-bold mb-6">About Me</h2>

          <p className="text-lg text-gray-200 leading-relaxed mb-6">
            Hello! I'm{" "}
            <span className="font-semibold text-purple-300">Manimegalai</span>,
            a passionate developer who enjoys building modern, responsive, and
            engaging web applications. I love bringing ideas to life through
            clean design and functional code.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            I specialize in React, UI/UX design, and front-end
            development. I enjoy exploring new technologies and continuously
            improving my skillset by working on exciting projects.
          </p>

        </div>
      </div>
    </section>
  );
}
