import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiSend, FiCheck } from 'react-icons/fi';
import { FiGithub } from 'react-icons/fi';
import { FaLinkedinIn } from 'react-icons/fa';
import SectionWrapper, { SectionHeading } from '../ui/SectionWrapper';
import GlowButton from '../ui/GlowButton';

const contactCards = [
  {
    id: 'email',
    icon: FiMail,
    label: 'Email',
    value: 'jaiswaln885@gmail.com',
    href: 'mailto:jaiswaln885@gmail.com',
    color: '#00f5ff',
    desc: 'Send a message anytime',
  },
  {
    id: 'github',
    icon: FiGithub,
    label: 'GitHub',
    value: 'curious-boy-collab',
    href: 'https://github.com/curious-boy-collab',
    color: '#7c3aed',
    desc: 'Check out my projects',
  },
  {
    id: 'linkedin',
    icon: FaLinkedinIn,
    label: 'LinkedIn',
    value: 'nitin-jaiswal-a39034391',
    href: 'https://www.linkedin.com/in/nitin-jaiswal-a39034391/',
    color: '#0A66C2',
    desc: 'Connect professionally',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }, 1500);
  };

  return (
    <SectionWrapper id="contact">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Get In" highlight="Touch" subtitle="Contact me" />

        {/* CTA Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <h3 className="text-3xl md:text-4xl font-grotesk font-bold text-white mb-4">
            Let's build something{' '}
            <span className="gradient-text">amazing together.</span>
          </h3>
          <p className="text-gray-400 font-poppins max-w-xl mx-auto">
            Whether you have a project in mind, an opportunity, or just want to say hi —
            my inbox is always open.
          </p>
        </motion.div>

        {/* Contact cards row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-3 gap-4 mb-12"
        >
          {contactCards.map((card, i) => (
            <motion.a
              key={card.id}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="flex flex-col items-center gap-3 glass rounded-2xl p-6 border border-white/[0.06] text-center group transition-all duration-300"
              style={{ '--card-color': card.color }}
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: card.color + '18', boxShadow: `0 0 20px ${card.color}20` }}
              >
                <card.icon size={22} style={{ color: card.color }} />
              </motion.div>
              <div>
                <p className="text-white font-grotesk font-semibold text-sm mb-1 group-hover:text-white transition-colors">{card.label}</p>
                <p className="text-gray-500 text-xs font-poppins truncate max-w-[160px]">{card.value}</p>
              </div>
              <span className="text-xs font-poppins" style={{ color: card.color + 'cc' }}>{card.desc}</span>

              {/* Border glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: `inset 0 0 0 1px ${card.color}40` }}
              />
            </motion.a>
          ))}
        </motion.div>

        {/* Contact form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-8 border border-white/[0.06] space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className="block text-gray-500 text-xs font-poppins mb-2 uppercase tracking-wider">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-poppins placeholder-gray-600 focus:outline-none focus:border-neon/50 focus:bg-neon/5 transition-all duration-300"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-gray-500 text-xs font-poppins mb-2 uppercase tracking-wider">
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-poppins placeholder-gray-600 focus:outline-none focus:border-neon/50 focus:bg-neon/5 transition-all duration-300"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-gray-500 text-xs font-poppins mb-2 uppercase tracking-wider">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project or opportunity..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-poppins placeholder-gray-600 focus:outline-none focus:border-neon/50 focus:bg-neon/5 transition-all duration-300 resize-none"
            />
          </div>

          <div className="flex justify-end">
            <GlowButton type="submit" disabled={loading || sent} variant="primary" className="w-full sm:w-auto py-4 text-base">
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 rounded-full border-2 border-bg border-t-transparent"
                />
              ) : sent ? (
                <><FiCheck size={18} /> Message Sent!</>
              ) : (
                <><FiSend size={18} /> Send Message</>
              )}
            </GlowButton>
          </div>
        </motion.form>

        {/* Availability status */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex justify-center"
        >
          <div className="glass rounded-full px-6 py-3 border border-accent/20 flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
            <span className="text-accent font-grotesk text-sm font-semibold">Available for Internships & Collaborations</span>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
