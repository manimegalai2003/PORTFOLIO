export default function Projects() {
  const projects = [
    {
      title: "Ecommerce platform",
      desc: "Designed and developed a responsive portfolio website to showcase my projects, skills, and experience using React, HTML, CSS, and Bootstrap.",
      link: "https://shiny-beignet-f76f36.netlify.app/",
    },
    {
      title: "Restaurant Website",
      desc: "Developed a modern, responsive restaurant website featuring menu display, table reservations, and customer feedback system.",
      link: "https://resturant-website-lovat.vercel.app/index.html",
    },
    {
      title: "Blood Bank Monitoring System",
      desc: "Designed a comprehensive system to track blood inventory, manage donor data, and facilitate efficient blood distribution.",
      link: "https://resturant-website-cujv.vercel.app/",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 px-6 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-black"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-10 text-white">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-xl"
            >
              <h3 className="text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-gray-700">{p.desc}</p>

              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-blue-600 font-medium"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
