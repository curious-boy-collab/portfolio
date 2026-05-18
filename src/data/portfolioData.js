export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const skills = [
  {
    category: 'Programming',
    icon: '{ }',
    color: '#00f5ff',
    items: [
      { name: 'Python', level: 85 },
      { name: 'JavaScript', level: 80 },
    ],
  },
  {
    category: 'Frontend',
    icon: '⚡',
    color: '#7c3aed',
    items: [
      { name: 'React.js', level: 82 },
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 88 },
      { name: 'Tailwind CSS', level: 80 },
    ],
  },
  {
    category: 'AI & Automation',
    icon: '🤖',
    color: '#00ffae',
    items: [
      { name: 'n8n', level: 75 },
      { name: 'Hugging Face', level: 70 },
      { name: 'OpenRouter API', level: 72 },
      { name: 'LLM Fundamentals', level: 68 },
      { name: 'API Integration', level: 80 },
    ],
  },
  {
    category: 'Tools',
    icon: '🛠',
    color: '#f59e0b',
    items: [
      { name: 'Git', level: 80 },
      { name: 'GitHub', level: 82 },
      { name: 'VS Code', level: 88 },
    ],
  },
  {
    category: 'Concepts',
    icon: '📐',
    color: '#ec4899',
    items: [
      { name: 'DSA', level: 72 },
      { name: 'Statistics', level: 65 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'SmartCity Dashboard',
    description:
      'Developed a smart city management dashboard displaying real-time analytics, traffic monitoring, and city service insights using AI, Hugging Face, OpenRouter API, and modern UI components.',
    longDescription:
      'A comprehensive smart city management platform that integrates multiple AI APIs to provide real-time data visualization. Features include traffic monitoring with live updates, weather insights, city service analytics, and an AI assistant powered by OpenRouter.',
    tech: ['React.js', 'APIs', 'Hugging Face', 'OpenRouter', 'Tailwind CSS'],
    github: 'https://github.com/curious-boy-collab',
    live: '#',
    gradient: 'from-cyan-500/20 to-purple-600/20',
    glow: '#00f5ff',
    icon: '🏙️',
  },
  {
    id: 2,
    title: 'Retro Game Vault',
    description:
      'Built an interactive retro-style browser game using JavaScript with animations, score tracking, and responsive gameplay mechanics.',
    longDescription:
      'An immersive browser-based gaming experience featuring pixel-art aesthetics, smooth animations, high-score tracking with localStorage, and responsive controls. Built entirely with vanilla JavaScript for maximum performance.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/curious-boy-collab',
    live: '#',
    gradient: 'from-purple-500/20 to-pink-600/20',
    glow: '#7c3aed',
    icon: '🎮',
  },
  {
    id: 3,
    title: 'Gym Fitness',
    description:
      'Created a fitness tracking application for workout scheduling, exercise monitoring, and progress tracking with responsive UI.',
    longDescription:
      'A feature-rich fitness tracker with workout plan creation, exercise library, progress charts, and a clean mobile-first responsive design. Includes custom animations and a motivational design aesthetic.',
    tech: ['HTML', 'CSS'],
    github: 'https://github.com/curious-boy-collab',
    live: '#',
    gradient: 'from-green-500/20 to-cyan-600/20',
    glow: '#00ffae',
    icon: '💪',
  },
  {
    id: 4,
    title: 'AI Chatbot',
    description:
      'Developed a ChatGPT-style web app integrating OpenRouter LLM text generation and Hugging Face image generation APIs.',
    longDescription:
      'A full-featured AI assistant web application with a sleek chat interface, streaming text responses via OpenRouter, and AI image generation powered by Hugging Face. Features conversation history, markdown rendering, and copy-to-clipboard.',
    tech: ['React.js', 'APIs', 'Hugging Face', 'OpenRouter'],
    github: 'https://github.com/curious-boy-collab',
    live: '#',
    gradient: 'from-amber-500/20 to-orange-600/20',
    glow: '#f59e0b',
    icon: '🤖',
  },
];

export const achievements = [
  {
    icon: '🧩',
    title: 'DSA Problem Solver',
    description:
      'Solved multiple coding problems across arrays, strings, recursion, and algorithmic paradigms, building a strong foundation in competitive programming.',
    color: '#00f5ff',
  },
  {
    icon: '⚡',
    title: 'Full-Stack Projects',
    description:
      'Built end-to-end frontend and automation projects from concept to deployment, integrating multiple APIs and modern UI frameworks.',
    color: '#7c3aed',
  },
  {
    icon: '🤖',
    title: 'AI Engineering Passion',
    description:
      'Deeply passionate about AI engineering and workflow automation — exploring LLMs, agent-based workflows, and AI-powered applications.',
    color: '#00ffae',
  },
];
