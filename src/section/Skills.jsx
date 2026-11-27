
import { skills } from "../data/skills";
import SkillCard from "../component/ui/SkillCard";

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-[#090817]">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-white mb-10">
          Technical <span className="text-purple-400">Skills</span>
        </h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <SkillCard
              key={skill.category}
              category={skill.category}
              items={skill.items}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
