import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowDown,
} from "react-icons/fa";

function Profile() {
  return (
    <section
      id="profile"
      className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6 py-16"
    >
      <div className="max-w-4xl mx-auto text-center">

        {/* Name */}
        <h1
  className="text-7xl font-black uppercase"
  style={{
    color: "#3B82F6",
    textShadow: `
      2px 2px 0 #2563EB,
      4px 4px 0 #1D4ED8,
      8px 8px 18px rgba(0,0,0,0.35)
    `,
  }}
>
  SURAJ PAWAR
</h1>

        {/* Role */}
        <h2 className="text-2xl md:text-3xl text-blue-400 font-semibold mb-6">
          <span className="text-white">Frontend Developer | React.js Developer</span>
        </h2>

        {/* Professional Summary */}
        <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-8 mb-10">
          Frontend Developer with 4 years of experience in building scalable,
          responsive, and high-performance web applications using HTML5, CSS3,
          JavaScript (ES6+), React.js, Redux, Tailwind CSS, and REST APIs.
          Passionate about developing reusable components, optimizing
          performance, and delivering user-friendly interfaces.
        </p>

        {/* Resume Button */}
        <br />
        <a
          href="/Resume.pdf"
          download
          className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-full text-lg font-medium transition"
        >
          <FaDownload />
          Download Resume
        </a>

        {/* Scroll Indicator */}
        <div className="mt-16 flex flex-col items-center text-gray-400 animate-bounce">
          <span className="text-sm mb-2">Scroll Down</span>
          <FaArrowDown className="text-xl" />
        </div>

      </div>
    </section>
  );
}

export default Profile;