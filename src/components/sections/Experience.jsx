import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from '../ui/SectionWrapper';
import { achievements } from '../../data/portfolioData';

const timeline = [
  {
    title: 'CS Student',
    org: 'Newton School of Technology × ADYPU Pune',
    desc: 'Pursuing Computer Science with a focus on AI/ML and software development.',
    color: '#00f5ff',
    icon: '🎓',
  },
  {
    title: 'AI & Automation Projects',
    org: 'Self-Initiated',
    desc: 'Built SmartCity Dashboard and AI Chatbot integrating OpenRouter & Hugging Face APIs.',
    color: '#7c3aed',
    icon: '🤖',
  },
  {
    title: 'Frontend Engineering',
    org: 'Personal Projects',
    desc: 'Developed responsive React apps with Tailwind CSS, Framer Motion, and glassmorphism UI.',
    color: '#00ffae',
    icon: '⚡',
  },
  {
    title: 'DSA & Problem Solving',
    org: 'Competitive Programming',
    desc: 'Solved multiple coding problems across arrays, recursion, and algorithmic paradigms.',
    color: '#f59e0b',
    icon: '🧩',
  },
];

export default function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Experience &" highlight="Achievements" subtitle="My journey" />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-neon/50 via-secondary/50 to-transparent" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative pl-16 group"
                >
                  {/* Node */}
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="absolute left-0 top-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl glass border transition-all duration-300"
                    style={{ borderColor: item.color + '40', boxShadow: `0 0 15px ${item.color}20` }}
                  >
                    {item.icon}
                  </motion.div>

                  <div className="glass rounded-2xl p-5 border border-white/[0.06] hover:border-white/20 transition-all duration-300 group-hover:-translate-y-1">
                    <h3 className="font-grotesk font-semibold text-white text-base mb-2">{item.title}</h3>
                    <p className="text-xs font-poppins mb-2" style={{ color: item.color }}>{item.org}</p>
                    <p className="text-gray-500 text-sm font-poppins leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievement Cards */}
          <div className="space-y-6">
            <h3 className="text-xl font-grotesk font-semibold text-white mb-8">
              Key <span className="gradient-text">Highlights</span>
            </h3>
            {achievements.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ scale: 1.02, x: 6 }}
                className="glass rounded-2xl p-6 border border-white/[0.06] hover:border-white/20 transition-all duration-300 flex gap-5"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: item.color + '15', boxShadow: `0 0 20px ${item.color}20` }}
                >
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-grotesk font-semibold text-white mb-2">{item.title}</h4>
                  <p className="text-gray-500 text-sm font-poppins leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}

            {/* Passion card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="glass rounded-2xl p-6 border border-secondary/30 relative overflow-hidden"
              style={{ background: 'rgba(124,58,237,0.06)' }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 blur-[60px] rounded-full" />
              <p className="text-gray-300 font-poppins text-sm leading-relaxed italic relative z-10">
                "Passionate about AI engineering and workflow automation — constantly exploring LLMs,
                agent architectures, and building impactful AI-powered products."
              </p>
              <p className="mt-3 text-secondary/80 font-grotesk text-xs font-semibold tracking-wider relative z-10">
                — Nitin Jaiswal
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
