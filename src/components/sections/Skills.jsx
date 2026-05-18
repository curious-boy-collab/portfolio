import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from '../ui/SectionWrapper';
import { skills } from '../../data/portfolioData';

function SkillBar({ name, level, color, delay }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-gray-300 font-grotesk text-sm font-medium">{name}</span>
        <span className="text-xs font-poppins" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="My" highlight="Skills" subtitle="What I know" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, catIdx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass rounded-2xl p-6 border transition-all duration-300 group"
              style={{
                borderColor: category.color + '25',
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
                  style={{ background: category.color + '20', boxShadow: `0 0 15px ${category.color}30` }}
                >
                  {category.icon}
                </div>
                <div>
                  <h3
                    className="font-grotesk font-semibold text-sm"
                    style={{ color: category.color }}
                  >
                    {category.category}
                  </h3>
                  <p className="text-gray-600 text-xs font-poppins">
                    {category.items.length} skills
                  </p>
                </div>
              </div>

              {/* Skill bars */}
              <div>
                {category.items.map((skill, skillIdx) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={category.color}
                    delay={catIdx * 0.1 + skillIdx * 0.08}
                  />
                ))}
              </div>

              {/* Bottom glow on hover */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${category.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Tech pill cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500 font-poppins text-sm mb-6 tracking-wider">TECH I WORK WITH</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Python', 'JavaScript', 'React.js', 'Tailwind CSS', 'HTML', 'CSS', 'n8n', 'Hugging Face', 'OpenRouter', 'Git', 'GitHub', 'VS Code', 'LLMs', 'APIs', 'DSA'].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1, y: -2 }}
                transition={{ delay: i * 0.04 }}
                className="px-4 py-2 rounded-full glass text-xs font-grotesk font-medium text-gray-300 border border-white/10 hover:border-neon/40 hover:text-neon transition-all duration-300 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
