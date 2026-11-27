import { FaGraduationCap, FaCalendarAlt, FaUniversity } from "react-icons/fa";

function Education() {
  const education = [
    {
      degree: "B.Tech Graduation",
      college: "R. C. Patel Institute of Technology",
      year: "2021",
      percentage: "CGPA: 8.7/10", // Change to your CGPA or Percentage
    },
  ];

  return (
    <section id="education" className="bg-slate-950 text-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-4xl font-bold text-center text-white">
          Education
        </p>

        <p className="text-center text-gray-400 mb-12">
          My academic background and qualifications.
        </p>
        <br />

        {education.map((item, index) => (
          <div className="inline-flex items-center bg-slate-900 rounded-xl p-8 border border-slate-700 hover:border-blue-500 transition duration-300 flex justify-center items-center">
  <div className="text-center">
            <div className="flex items-center gap-3 mb-4">
              <FaGraduationCap className="text-blue-500 text-3xl" />
              <h3 className="text-2xl font-semibold">
                {item.degree}
              </h3>
            </div>

            <div className="flex items-center gap-2 text-gray-300 mb-2">
              <FaUniversity />
              <span>{item.college}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-300 mb-2">
              <FaCalendarAlt />
              <span>{item.year}</span>
            </div>

            <p className="flex items-center gap-2 text-green-400 font-medium">
              {item.percentage}
            </p>
          </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Education;