
const About = () => {
  const highlights = [
    { value: "4+", label: "Years Experience" },
    { value: "React.js", label: "Frontend Development" },
    { value: "Redux", label: "State Management" },
    { value: "REST API", label: "API Integration" },
  ];

  return (
    <section
      id="about"
      className="w-full py-24 px-6 bg-[#0D0B1C]"
    >
      <div className="w-full max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
            Get To Know Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            About <span className="text-purple-400">Me</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Description */}
          <div className="w-full max-w-xl mx-auto">
            <h3 className="text-2xl font-semibold text-white mb-6">
              I'm a Frontend Developer
            </h3>

            <p className="text-zinc-400 leading-8 mb-5">
              I am a Frontend Developer with 4 years of
              professional experience, currently working
              at Tata Consultancy Services (TCS).
            </p>

            <p className="text-zinc-400 leading-8 mb-5">
              I specialize in building responsive and
              user-friendly web applications using
              JavaScript, React.js, HTML5 and CSS3.
            </p>

            <p className="text-zinc-400 leading-8">
              I also work with Redux Toolkit, TypeScript
              and REST APIs to build reusable components,
              manage application state and integrate
              backend services.
            </p>

            <a
              href="#contact"
              className="inline-block mt-8 text-purple-400 hover:text-blue-400 transition font-semibold"
            >
              Let's Connect →
            </a>
          </div>

          {/* Highlights */}
          <div className="w-full max-w-xl mx-auto grid grid-cols-2 gap-4 md:gap-5">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="group p-5 md:p-7 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-blue-500/5 hover:border-purple-400/60 hover:-translate-y-2 transition duration-300"
              >
                <h3 className="text-xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  {item.value}
                </h3>

                <p className="text-zinc-400 text-xs md:text-sm mt-3">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
export default About;