function PracticeExperience() {
    const projects = [
        {
        title : "E-Commerce Dashboard",
        tech : "React.js, JavaScript, HTML5, CSS3, REST API",
        description : ["Designed and developed a responsive e-commerce dashboard with modern UI." ,
"Built modules for product management, order tracking, customer insights, and analytics." ,
"Implemented search, filtering, sorting, and pagination for efficient data handling." ,
"Integrated REST APIs for dynamic data rendering and real-time updates." ,
"Applied React Hooks and reusable component architecture for scalability."],
}
    ];
    return (
    <section id="projects" className="bg-slate-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <p className="text-4xl font-bold text-center text-white">
          Hands-on Project Experience
        </p>

        <br />

        <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-8">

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

              <ul className="list-disc list-inside text-gray-400 space-y-2">
  {project.description.map((item, index) => (
    <li key={index}>{item}</li>
  ))}
</ul>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}


export default PracticeExperience;