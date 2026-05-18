import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiCode } from 'react-icons/fi';
import SectionWrapper, { SectionHeading } from '../ui/SectionWrapper';
import { projects } from '../../data/portfolioData';

function ProjectCard({ project, onClick }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setTilt({
      x: ((e.clientY - cy) / rect.height) * 12,
      y: ((e.clientX - cx) / rect.width) * -12,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      className="group relative glass rounded-2xl overflow-hidden border border-white/[0.06] hover:border-white/20 transition-all duration-500 cursor-pointer"
      onClick={() => onClick(project)}
    >
      {/* Banner */}
      <div
        className={`h-44 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center overflow-hidden`}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
        <motion.div
          whileHover={{ scale: 1.2 }}
          className="text-7xl relative z-10 filter drop-shadow-lg"
        >
          {project.icon}
        </motion.div>
        {/* Glow behind icon */}
        <div
          className="absolute w-32 h-32 rounded-full blur-[50px] opacity-30"
          style={{ background: project.glow }}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-grotesk font-bold text-white mb-2 group-hover:text-neon transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-500 text-sm font-poppins leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-1 rounded-md text-xs font-grotesk font-medium glass"
              style={{ color: project.glow, borderColor: project.glow + '30', border: `1px solid` }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl glass border border-white/10 hover:border-white/30 text-gray-300 hover:text-white text-sm font-grotesk transition-all"
          >
            <FiGithub size={14} /> GitHub
          </motion.a>
          <motion.button
            onClick={(e) => { e.stopPropagation(); onClick(project); }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-grotesk transition-all"
            style={{
              background: project.glow + '20',
              border: `1px solid ${project.glow}40`,
              color: project.glow,
            }}
          >
            <FiExternalLink size={14} /> Details
          </motion.button>
        </div>
      </div>

      {/* Bottom glow line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${project.glow}, transparent)` }}
      />
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9990] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="relative glass-dark rounded-2xl max-w-lg w-full overflow-hidden border border-white/10"
        >
          {/* Modal banner */}
          <div
            className={`h-52 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center`}
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '30px 30px',
              }}
            />
            <div className="text-8xl relative z-10">{project.icon}</div>
            <div
              className="absolute w-40 h-40 rounded-full blur-[60px] opacity-30"
              style={{ background: project.glow }}
            />
            <button
              id="modal-close-btn"
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg glass border border-white/20 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <FiX size={16} />
            </button>
          </div>

          <div className="p-8">
            <h2 className="text-2xl font-grotesk font-bold text-white mb-3">{project.title}</h2>
            <p className="text-gray-400 font-poppins text-sm leading-relaxed mb-6">
              {project.longDescription}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-grotesk font-medium"
                  style={{
                    background: project.glow + '15',
                    color: project.glow,
                    border: `1px solid ${project.glow}30`,
                  }}
                >
                  <FiCode size={10} /> {t}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl btn-secondary text-sm"
              >
                <FiGithub size={16} /> View on GitHub
              </motion.a>
              <motion.a
                href={project.live}
                whileHover={{ scale: 1.05 }}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl btn-primary text-sm"
              >
                <FiExternalLink size={16} /> Live Demo
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <SectionWrapper id="projects">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Featured" highlight="Projects" subtitle="What I've built" />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={setSelectedProject}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/curious-boy-collab"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 btn-secondary"
          >
            <FiGithub size={18} /> View All on GitHub
          </motion.a>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </SectionWrapper>
  );
}
