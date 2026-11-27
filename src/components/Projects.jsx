function Projects() {
    const projects = [
        {
        title : "Government Application Form",
        tech : "HTML, CSS, JavaScript, React.js, Fetch API",
        description : "Developed dynamic multi-step forms in React with real-time validation. , Implemented API integration for data submission and retrieval. , Ensured responsive and cross-browser compatible UI.",
},
{
    title : "Objection Management Module",
        tech : "React.js, JavaScript, CSS",
        description : "Built interactive dashboard using React components. , Implemented search, filter, and real-time status updates. , Managed UI state efficiently for better performance. ",
},
{
    title : "Admission Management System",
        tech : "HTML, CSS, JavaScript, AJAX, React.js",
        description : "Created responsive admission forms with dynamic validation. , Improved UI consistency and user interaction. , Added real-time updates and optimized frontend performance.", 
}
    ];
    return (
    <section id="projects" className="bg-slate-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <p className="text-4xl font-bold text-center text-white">
          Key Projects
        </p>
        <br />

        <p className="text-center text-gray-400 mt-3 mb-12">
          Projects demonstrating my frontend development skills.
        </p>

        <br />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-blue-500 hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-2xl font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-blue-400 text-sm mb-4">
                {project.tech}
              </p>

              <p className="text-gray-400 leading-7">
                {project.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;