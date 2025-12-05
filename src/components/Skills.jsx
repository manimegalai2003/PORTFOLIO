export default function Skills() {
  const skills = ["React", "JavaScript", "HTML", "CSS", "Bootstrap", "Git", "Python", "SQL"];

  return (
    <section
      id="skills"
      className="py-20 px-6 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-black"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-white">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
