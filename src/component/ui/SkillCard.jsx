
const SkillCard = ({ category, items }) => {
  return (
    <div className="group p-7 rounded-2xl border border-purple-500/20 bg-[#151229] hover:border-purple-400/60 hover:-translate-y-2 transition duration-300">

      <h3 className="text-xl font-bold text-white mb-6">
        {category}
      </h3>

      <div className="flex flex-wrap gap-3">
        {items.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 rounded-lg text-sm text-purple-200 bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 transition"
          >
            {skill}
          </span>
        ))}
      </div>

    </div>
  );
};

export default SkillCard;