export default function Education() {
  return (
    <section
      id="education"
      className="py-20 px-6 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Education</h2>

        <div className="space-y-8">
        
          <div className="bg-white-lg p-6 rounded-2xl border border-white/20 shadow-xl">
            <h3 className="text-2xl font-semibold">
              KGiSL Institute of Technology
            </h3>
            <p className="text-purple-300 font-medium mt-1">
              B.Tech in Artificial Intelligence and Data Science
            </p>

            <p className="mt-2 text-gray-300">Coimbatore</p>

            <div className="mt-4 flex justify-between text-gray-300">
              <span>2023 – 2026</span>
              <span>
                CGPA: <span className="font-semibold text-white">8.15</span>
              </span>
            </div>
          </div>

          <div className="bg-white-lg p-6 rounded-2xl border border-white/20 shadow-xl">
            <h3 className="text-2xl font-semibold">
              Sankara Polytechnic College
            </h3>
            <p className="text-purple-300 font-medium mt-1">
              Diploma in Computer Engineering
            </p>

            <p className="mt-2 text-gray-300">Coimbatore</p>

            <div className="mt-4 flex justify-between text-gray-300">
              <span>2020 – 2023</span>
              <span>
                Percentage:{" "}
                <span className="font-semibold text-white">93%</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
