import {
  FaBriefcase,
  FaCheckCircle,
  FaCode,
  FaLaptopCode,
} from "react-icons/fa";

function Experience() {
  return (
    <section
      id="experience"
      className="bg-slate-900 text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <p className="text-4xl font-bold text-center text-white">
          Professional Experience
        </p>
        <br />

        {/* Experience Card */}
        <div className="bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-700">

          {/* Company */}
          <div className="flex items-center gap-4 mb-6">
            <FaBriefcase className="text-3xl text-blue-500" />

            <div>
              <h3 className="text-2xl font-bold">
                Frontend Developer
              </h3>

              <p className="text-blue-400">
                Tata Consultancy Services (TCS), Mumbai
              </p>

              <p className="text-gray-400">
                January 2023 - Present
              </p>
            </div>
          </div>

          {/* Responsibilities */}
          <div className="space-y-4">

            <div className="flex gap-3">
              <FaCheckCircle className="text-green-400 mt-1" />
              <p>
                Developed responsive UI applications using React.js and JavaScript.
              </p>
            </div>

            <div className="flex gap-3">
              <FaCode className="text-blue-400 mt-1" />
              <p>
                Built reusable components using React Hooks.
              </p>
            </div>

            <div className="flex gap-3">
              <FaLaptopCode className="text-purple-400 mt-1" />
              <p>
                Integrated REST APIs using Fetch/Axios.
              </p>
            </div>

            <div className="flex gap-3">
              <FaCheckCircle className="text-green-400 mt-1" />
              <p>
                Implemented form validation and dynamic rendering.
              </p>
            </div>

            <div className="flex gap-3">
              <FaCheckCircle className="text-green-400 mt-1" />
              <p>
                Improved performance with lazy loading and code splitting
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;