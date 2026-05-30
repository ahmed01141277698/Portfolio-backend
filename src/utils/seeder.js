require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const Admin = require('../models/Admin.model');
const Project = require('../models/Project.model');
const Skill = require('../models/Skill.model');
const Experience = require('../models/Experience.model');
const Service = require('../models/Service.model');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('✅ MongoDB Connected for seeding');
};

const seedData = async () => {
  await connectDB();

  // Clear existing data
  await Promise.all([
    Admin.deleteMany(),
    Project.deleteMany(),
    Skill.deleteMany(),
    Experience.deleteMany(),
    Service.deleteMany(),
  ]);
  console.log('🗑️  Cleared existing data');

  // ── Admin ───────────────────────────────────────────────────────────────────
  await Admin.create({
    name: process.env.ADMIN_NAME || 'Ahmed Badawy',
    email: process.env.ADMIN_EMAIL || 'admin@portfolio.com',
    password: process.env.ADMIN_PASSWORD || 'Admin123456!',
  });
  console.log('👤 Admin created');

  // ── Projects ─────────────────────────────────────────────────────────────────
  await Project.insertMany([
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online store with product management, cart, payments and order tracking.',
      longDescription: 'Built with React, Node.js, and MongoDB. Features include Stripe payments, real-time inventory, admin dashboard, and responsive design.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
      category: 'fullstack',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/ahmed01141277698',
      featured: true,
      order: 1,
    },
    {
      title: 'Task Management App',
      description: 'A collaborative project management tool with real-time updates, drag-and-drop, and team workspaces.',
      technologies: ['React', 'Socket.io', 'Express', 'PostgreSQL'],
      category: 'fullstack',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/ahmed01141277698',
      featured: true,
      order: 2,
    },
    {
      title: 'Portfolio CMS',
      description: 'This very portfolio — a full-stack CMS-powered portfolio with admin panel, dynamic content, and JWT auth.',
      technologies: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Vanilla JS'],
      category: 'fullstack',
      githubUrl: 'https://github.com/ahmed01141277698/My-Portfolio',
      featured: true,
      order: 3,
    },
    {
      title: 'REST API Service',
      description: 'Production-ready REST API with authentication, rate limiting, validation, and documentation.',
      technologies: ['Node.js', 'Express', 'JWT', 'MongoDB', 'Swagger'],
      category: 'backend',
      githubUrl: 'https://github.com/ahmed01141277698',
      featured: false,
      order: 4,
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather application with location search, 7-day forecast, and interactive charts.',
      technologies: ['JavaScript', 'Chart.js', 'OpenWeather API', 'CSS3'],
      category: 'web',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/ahmed01141277698',
      featured: false,
      order: 5,
    },
    {
      title: 'Blog Platform',
      description: 'A full-stack blog platform with markdown support, comments, categories, and SEO optimization.',
      technologies: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Vercel'],
      category: 'fullstack',
      githubUrl: 'https://github.com/ahmed01141277698',
      featured: false,
      order: 6,
    },
  ]);
  console.log('📁 Projects seeded');

  // ── Skills ───────────────────────────────────────────────────────────────────
  await Skill.insertMany([
    // Frontend
    { name: 'HTML5', category: 'frontend', proficiency: 95, icon: 'fab fa-html5', color: '#e34f26', order: 1 },
    { name: 'CSS3', category: 'frontend', proficiency: 90, icon: 'fab fa-css3-alt', color: '#264de4', order: 2 },
    { name: 'JavaScript', category: 'frontend', proficiency: 90, icon: 'fab fa-js-square', color: '#f0db4f', order: 3 },
    { name: 'React.js', category: 'frontend', proficiency: 85, icon: 'fab fa-react', color: '#61dafb', order: 4 },
    { name: 'Tailwind CSS', category: 'frontend', proficiency: 85, icon: 'fas fa-paint-brush', color: '#38bdf8', order: 5 },
    // Backend
    { name: 'Node.js', category: 'backend', proficiency: 88, icon: 'fab fa-node-js', color: '#68a063', order: 1 },
    { name: 'Express.js', category: 'backend', proficiency: 88, icon: 'fas fa-server', color: '#ffffff', order: 2 },
    { name: 'REST APIs', category: 'backend', proficiency: 90, icon: 'fas fa-exchange-alt', color: '#64ffda', order: 3 },
    { name: 'JWT Auth', category: 'backend', proficiency: 85, icon: 'fas fa-lock', color: '#d63aff', order: 4 },
    // Database
    { name: 'MongoDB', category: 'database', proficiency: 85, icon: 'fas fa-leaf', color: '#47a248', order: 1 },
    { name: 'MySQL', category: 'database', proficiency: 75, icon: 'fas fa-database', color: '#00618a', order: 2 },
    { name: 'PostgreSQL', category: 'database', proficiency: 70, icon: 'fas fa-database', color: '#336791', order: 3 },
    // Tools
    { name: 'Git & GitHub', category: 'tools', proficiency: 90, icon: 'fab fa-git-alt', color: '#f05032', order: 1 },
    { name: 'VS Code', category: 'tools', proficiency: 95, icon: 'fas fa-code', color: '#007acc', order: 2 },
    { name: 'Postman', category: 'tools', proficiency: 85, icon: 'fas fa-paper-plane', color: '#ff6c37', order: 3 },
    // DevOps
    { name: 'Docker', category: 'devops', proficiency: 70, icon: 'fab fa-docker', color: '#2496ed', order: 1 },
    { name: 'Linux', category: 'devops', proficiency: 75, icon: 'fab fa-linux', color: '#fcc624', order: 2 },
    { name: 'Render / Vercel', category: 'devops', proficiency: 80, icon: 'fas fa-cloud', color: '#64ffda', order: 3 },
  ]);
  console.log('🛠️  Skills seeded');

  // ── Experience ───────────────────────────────────────────────────────────────
  await Experience.insertMany([
    {
      title: 'Full Stack Developer',
      company: 'Freelance',
      location: 'Remote',
      type: 'freelance',
      startDate: new Date('2022-01-01'),
      current: true,
      description: 'Building full-stack web applications for clients worldwide.',
      responsibilities: [
        'Designed and developed REST APIs with Node.js & Express',
        'Built responsive frontends with React and Vanilla JS',
        'Managed MongoDB databases and schema design',
        'Deployed applications on Render, Vercel, and GitHub Pages',
      ],
      technologies: ['Node.js', 'React', 'MongoDB', 'Express', 'JWT'],
      order: 1,
    },
    {
      title: 'Frontend Developer',
      company: 'Tech Startup',
      location: 'Cairo, Egypt',
      type: 'full-time',
      startDate: new Date('2021-01-01'),
      endDate: new Date('2021-12-31'),
      current: false,
      description: 'Developed and maintained modern web interfaces.',
      responsibilities: [
        'Built pixel-perfect UIs from Figma designs',
        'Improved page load performance by 40%',
        'Implemented responsive layouts for all screen sizes',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      order: 2,
    },
  ]);
  console.log('💼 Experience seeded');

  // ── Services ─────────────────────────────────────────────────────────────────
  await Service.insertMany([
    {
      title: 'Web Development',
      description: 'Full-stack web applications built with modern technologies, from concept to deployment.',
      icon: 'fas fa-laptop-code',
      features: ['Custom web apps', 'REST APIs', 'Database design', 'Cloud deployment'],
      order: 1,
    },
    {
      title: 'Backend Development',
      description: 'Scalable, secure server-side solutions with Node.js, Express, and MongoDB.',
      icon: 'fas fa-server',
      features: ['REST & GraphQL APIs', 'JWT Authentication', 'Database optimization', 'API documentation'],
      order: 2,
    },
    {
      title: 'Frontend Development',
      description: 'Beautiful, responsive user interfaces that work flawlessly across all devices.',
      icon: 'fas fa-paint-brush',
      features: ['React applications', 'Responsive design', 'Performance optimization', 'UI/UX implementation'],
      order: 3,
    },
    {
      title: 'API Integration',
      description: 'Connecting your systems with third-party services, payment gateways, and external APIs.',
      icon: 'fas fa-plug',
      features: ['Payment gateways', 'Social auth', 'Email services', 'Third-party APIs'],
      order: 4,
    },
  ]);
  console.log('⚙️  Services seeded');

  console.log('\n✅ Database seeded successfully!');
  console.log(`\n🔑 Admin credentials:`);
  console.log(`   Email: ${process.env.ADMIN_EMAIL || 'admin@portfolio.com'}`);
  console.log(`   Password: ${process.env.ADMIN_PASSWORD || 'Admin123456!'}`);
  mongoose.disconnect();
};

seedData().catch(err => {
  console.error('❌ Seeding error:', err);
  mongoose.disconnect();
  process.exit(1);
});
