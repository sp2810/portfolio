
const Education = () => {
  return (
    <section id="education" className="py-24 px-6 bg-[#090817]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
            Academic Background
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My <span className="text-purple-400">Education</span>
          </h2>
        </div>

        <div className="max-w-3xl p-8 md:p-10 rounded-2xl border border-purple-500/20 bg-[#151229] hover:border-purple-400/60 transition duration-300">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-5">
            <div>
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 mb-6">
                <span className="text-3xl">🎓</span>
              </div>

              <h3 className="text-2xl font-bold text-white">
                Bachelor's Degree
              </h3>

              <p className="text-purple-400 font-semibold mt-3">
                Graduation 8.7 CGPA
              </p>
            </div>

            <span className="w-fit px-4 py-2 rounded-full text-sm text-purple-300 bg-purple-500/10 border border-purple-500/20">
              2021
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;