import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from '../ui/SectionWrapper';

const traits = [
  { icon: '🎓', label: 'Education', value: 'Newton School of Technology × Ajeenkya DY Patil University, Pune' },
  { icon: '🤖', label: 'Focus', value: 'AI, Automation, Frontend Engineering & Problem Solving' },
  { icon: '💻', label: 'Stack', value: 'Python · JavaScript · React · DSA · AI Fundamentals' },
  { icon: '⚡', label: 'Style', value: 'Quick learner with hands-on project experience' },
];

const interests = [
  { icon: '🧠', label: 'Artificial Intelligence', color: '#00f5ff' },
  { icon: '🔄', label: 'Workflow Automation', color: '#7c3aed' },
  { icon: '⚛️', label: 'Frontend Engineering', color: '#00ffae' },
  { icon: '🧩', label: 'Problem Solving', color: '#f59e0b' },
];

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="About" highlight="Me" subtitle="Who am I" />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-grotesk font-bold text-white leading-snug">
              A passionate{' '}
              <span className="gradient-text">CS student</span> crafting the future with AI & code
            </h3>
            <p className="text-gray-400 font-poppins leading-relaxed text-lg">
              I'm Nitin Jaiswal, a Computer Science student at{' '}
              <span className="text-neon font-medium">Newton School of Technology</span> ×{' '}
              <span className="text-neon font-medium">Ajeenkya DY Patil University Pune</span>, passionate
              about building AI-driven solutions and immersive web experiences.
            </p>
            <p className="text-gray-500 font-poppins leading-relaxed">
              With a strong foundation in Python, JavaScript, React, and AI fundamentals, I bridge
              the gap between intelligent systems and beautiful interfaces. I'm driven by curiosity,
              fast learning, and the thrill of solving complex problems with elegant code.
            </p>

            {/* Interests pills */}
            <div className="flex flex-wrap gap-3 pt-2">
              {interests.map((item) => (
                <motion.span
                  key={item.label}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-grotesk font-medium glass border"
                  style={{ borderColor: item.color + '40', color: item.color }}
                >
                  {item.icon} {item.label}
                </motion.span>
              ))}
            </div>

            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex btn-primary mt-4"
            >
              Let's Connect 🚀
            </motion.a>
          </motion.div>

          {/* Right: trait cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {traits.map((trait, i) => (
              <motion.div
                key={trait.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="glass neon-border p-5 rounded-2xl group cursor-default"
              >
                <span className="text-3xl mb-3 block">{trait.icon}</span>
                <p className="text-neon font-grotesk text-xs font-semibold tracking-widest uppercase mb-2">
                  {trait.label}
                </p>
                <p className="text-gray-300 font-poppins text-sm leading-relaxed">
                  {trait.value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '4+', label: 'Projects Built' },
            { value: '5+', label: 'Technologies' },
            { value: '∞', label: 'Curiosity' },
            { value: '1', label: 'Goal: Impact' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass neon-border p-6 rounded-2xl text-center group hover:border-neon/60 transition-all duration-300"
            >
              <p
                className="text-4xl font-bold font-grotesk mb-2 gradient-text"
              >
                {stat.value}
              </p>
              <p className="text-gray-500 text-sm font-poppins">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
