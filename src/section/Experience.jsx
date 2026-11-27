
const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-24 px-6 bg-[#090817]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="mb-14">
          <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
            My Journey
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Work <span className="text-purple-400">Experience</span>
          </h2>
        </div>

        {/* Experience Card */}
        <div className="relative max-w-4xl">
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500 to-blue-500" />

          <div className="relative pl-10">
            <div className="absolute left-[-7px] top-2 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-purple-500/20" />

            <div className="p-8 rounded-2xl border border-purple-500/20 bg-[#151229] hover:border-purple-400/50 transition duration-300">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Frontend Developer
                  </h3>

                  <p className="text-purple-400 font-semibold mt-2">
                    Tata Consultancy Services (TCS)
                  </p>
                </div>

                <span className="w-fit px-4 py-2 rounded-full text-sm text-purple-300 bg-purple-500/10 border border-purple-500/20">
                  4+ Years Experience
                </span>
              </div>

              <p className="text-zinc-400 leading-8 mb-6">
                Working on frontend development using React.js,
                JavaScript, HTML and CSS to build responsive
                and user-friendly web applications.
              </p>

              <h4 className="text-white font-semibold mb-4">
                Key Responsibilities
              </h4>

              <ul className="space-y-3 text-zinc-400">
                {[
                  "Developing reusable React components and custom hooks.",
                  "Building government application forms and candidate portals.",
                  "Integrating REST APIs using Fetch API.",
                  "Implementing form validation and handling user interactions.",
                  "Working with Git and collaborating with team members.",
                  "Supporting application testing and bug fixing.",
                ].map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-purple-400">▹</span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-7">
                {["React.js", "JavaScript", "HTML5", "CSS3", "REST APIs", "Git"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 rounded-lg text-xs text-purple-200 bg-purple-500/10 border border-purple-500/20"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;