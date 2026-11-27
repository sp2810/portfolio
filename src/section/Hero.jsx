const Hero = () => {
  const highlights = [
    { value: "4+", label: "Years Experience" },
    { value: "React", label: "Frontend Technology" },
    { value: "TCS", label: "Current Organization" },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#090817] px-5 py-20 sm:px-8"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl text-center">

        {/* Availability Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          <span className="text-sm text-purple-300">
            Available for opportunities
          </span>
        </div>

        {/* Small Greeting */}
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-purple-400 sm:text-base">
          Hello, I'm
        </p>

        {/* Big Name Heading */}
        <h1 className="mb-4 text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl md:text-8xl">
          Suraj{" "}
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Pawar
          </span>
        </h1>

        {/* Role */}
        <h2 className="mb-3 text-xl font-semibold text-zinc-200 sm:text-2xl md:text-3xl">
          Frontend Developer
        </h2>

        {/* Description */}
        <p className="mx-auto mb-10 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
          Frontend Developer with 4 years of experience building
          responsive and scalable web applications using React.js,
          JavaScript, Redux Toolkit, TypeScript, and REST APIs.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#projects"
            className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-4 text-center font-semibold text-white shadow-lg shadow-purple-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-purple-500/40 sm:w-auto"
          >
            Explore My Work ↗
          </a>

          <a
            href="/Resume.pdf"
            download = "Suraj Pawar.pdf"
            className="w-full rounded-xl border border-purple-500/40 px-7 py-4 text-center font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-purple-500/10 sm:w-auto"
          >
            Download CV ↓
          </a>
        </div>

        {/* Highlights */}
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-purple-500/20 bg-white/[0.03] p-6 backdrop-blur-lg transition duration-300 hover:-translate-y-2 hover:border-purple-500/50"
            >
              <h3 className="text-2xl font-bold text-purple-400">
                {item.value}
              </h3>

              <p className="mt-2 text-sm text-zinc-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;