const Projects = () => {
  const projects = [
    {
      number: "01",
      title: "E-Commerce Admin Dashboard",
      description:
        "Developed a responsive admin dashboard to manage products, categories and orders with reusable React components and centralized state management.",
      features: [
        "Product and category management",
        "Add to cart functionality",
        "Search, filtering and pagination",
        "Protected routes and authentication",
        "API integration and form validation",
      ],
      technologies: [
        "React.js",
        "Redux Toolkit",
        "React Router",
        "Axios",
        "Tailwind CSS",
      ],
      type: "Personal Project",
    },
    {
      number: "02",
      title: "Government Application Portal",
      description:
        "Worked on government application forms and candidate portals, focusing on responsive interfaces, reusable components and form validation.",
      features: [
        "Multi-step application forms",
        "Form validation",
        "API data submission and retrieval",
        "User-friendly application interface",
        "Reusable React components",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Fetch API",
      ],
      type: "Professional Experience",
    },
    {
      number: "03",
      title: "Objection Management Portal",
      description:
        "Worked on an application for managing and evaluating candidate objections through structured forms and user interactions.",
      features: [
        "Objection submission forms",
        "Input validation",
        "API integration",
        "Reusable UI components",
        "Application maintenance and bug fixing",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "HTML",
        "CSS",
        "REST APIs",
      ],
      type: "Professional Experience",
    },
  ];

  return (
    <section id="projects" className="bg-[#0D0B1C] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-purple-400">
            What I've Built
          </p>
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Featured <span className="text-purple-400">Projects</span>
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
            A selection of my professional experience and personal frontend projects.
          </p>
        </div>

        {/* Vertical Project List Pattern */}
        <div className="flex flex-col gap-8">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group rounded-2xl border border-purple-500/20 bg-[#151229] p-7 transition duration-300 hover:border-purple-400/60 hover:shadow-xl hover:shadow-purple-500/10 md:p-9"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left Column: Number, Title, Description & Tech Stack */}
                <div className="lg:col-span-7">
                  <div className="mb-4 flex items-center gap-4">
                    <span className="text-3xl font-extrabold text-purple-500/50 md:text-4xl">
                      {project.number}
                    </span>
                    <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
                      {project.type}
                    </span>
                  </div>

                  <h3 className="mb-3 text-2xl font-bold text-white transition group-hover:text-purple-400 md:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mb-6 leading-7 text-zinc-400">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Key Features Box */}
                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5 lg:col-span-5">
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
                    Key Features
                  </h4>
                  <ul className="space-y-2.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-zinc-400"
                      >
                        <span className="mt-0.5 text-purple-400">▹</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Projects;