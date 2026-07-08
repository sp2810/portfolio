import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiRedux,
  SiTailwindcss,
  SiBootstrap,
  SiPostman,
} from "react-icons/si";

function Technologies() {
  const technologies = [
    { name: "HTML5", icon: <FaHtml5 className="text-orange-500 text-5xl" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-500 text-5xl" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-5xl" /> },
    { name: "React.js", icon: <FaReact className="text-cyan-400 text-5xl" /> },
    { name: "Redux", icon: <SiRedux className="text-purple-500 text-5xl" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500 text-5xl" /> },
    { name: "GitHub", icon: <FaGithub className="text-white text-5xl" /> },
    { name: "REST API", icon: <SiPostman className="text-orange-500 text-5xl" /> },
  ];

  return (
    <section id="technology" className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <p className="text-4xl font-bold text-center text-white">
          Technology Stack
        </p>
        <br />

        <p className="text-center text-gray-400 mt-3 mb-12">
          Technologies and tools I use to build modern web applications.
        </p>
        <br />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="bg-slate-800 rounded-xl p-6 flex flex-col items-center justify-center hover:border-blue-500 border border-slate-700 hover:-translate-y-2 transition duration-300"
            >
              {tech.icon}

              <h3 className="mt-4 font-semibold text-lg text-center">
                {tech.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Technologies;