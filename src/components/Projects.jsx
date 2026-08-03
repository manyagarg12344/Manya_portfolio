import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Eye, FolderGit2, Sparkles, ArrowUpRight } from 'lucide-react';
import ProjectModal from './ProjectModal';

const projectsList = [
  {
    id: 1,
    title: "Mentor Mentee Connect",
    category: "Full Stack Web App",
    description: "A comprehensive mentorship platform enabling mentors and mentees to connect, schedule communication sessions, track progress, and manage mentorship activities seamlessly.",
    image: "/assets/project_mentor.jpg",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MySQL"],
    features: [
      "Real-time mentorship session booking and schedule management",
      "Role-based authentication & dashboard routing (Mentor vs Mentee)",
      "MySQL relational schema for managing user connections & history",
      "Interactive feedback system & communication status tracking"
    ],
    github: "https://github.com/manyagarg12344/Mentor-Mentee-Connect.git",
    live: null
  },
  {
    id: 2,
    title: "Blogging Website",
    category: "MERN / Express Web App",
    description: "A dynamic blogging platform allowing users to author, edit, publish, and delete blog posts with complete user authentication and rich media publishing features.",
    image: "/assets/project_blog.jpg",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    features: [
      "Secure user registration & password-protected login authentication",
      "Dynamic blog post editor supporting Markdown and image attachments",
      "Categorized article feeds with instant search & tag filtering",
      "MongoDB database integration using Mongoose schema modeling"
    ],
    github: "https://github.com/Hi10San/blogging_website.git",
    live: null
  },
  {
    id: 3,
    title: "Job Portal",
    category: "Full Stack Application",
    description: "A double-sided job portal connecting recruiters and job seekers. Enables recruiters to post tech openings while applicants search, filter, and submit job applications.",
    image: "/assets/project_jobportal.jpg",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    features: [
      "Recruiter workspace for job posting creation & candidate tracking",
      "Job seeker application submission engine with resume attachment",
      "Multi-parameter search filters (Location, Salary Range, Experience Level)",
      "Express REST API endpoints handling job applications and status updates"
    ],
    github: "https://github.com/Hi10San/Job_portal.git",
    live: null
  },
  {
    id: 4,
    title: "Calculator App",
    category: "Frontend Web Application",
    description: "A responsive, modern web calculator supporting essential arithmetic operations, keyboard shortcuts, memory persistence, and clean interactive button mechanics.",
    image: "/assets/project_calculator.jpg",
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "Evaluates standard mathematical & arithmetic calculations with precision",
      "Keyboard shortcut bindings for rapid calculation inputs",
      "Sleek glassmorphism dark UI with smooth keypress micro-animations",
      "Fully responsive layout optimized for desktop, tablet, and mobile screens"
    ],
    github: "https://github.com/manyagarg12344/calculator.git",
    live: null
  },
  {
    id: 5,
    title: "Library Management System",
    category: "Java & Database System",
    description: "A database-driven desktop software solution for managing library book inventories, issuing student records, tracking returns, and calculating overdue fines.",
    image: "/assets/project_library.jpg",
    tech: ["Java", "SQL", "MySQL"],
    features: [
      "Complete book inventory management (Add, Update, Remove, Search)",
      "Automated student issue record generation & return date tracking",
      "Overdue fine calculator based on return date timestamps",
      "Transactional MySQL relational backend for data consistency"
    ],
    github: "https://github.com/manyagarg12344/Library_Management.git",
    live: null
  }
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Full Stack', 'Java', 'Frontend'];

  const filteredProjects = projectsList.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Full Stack') return p.tech.includes('Node.js') || p.tech.includes('Express');
    if (filter === 'Java') return p.tech.includes('Java');
    if (filter === 'Frontend') return !p.tech.includes('Node.js') && !p.tech.includes('Java');
    return true;
  });

  return (
    <section id="projects" className="py-24 relative z-10 bg-darkBg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primaryAccent/10 border border-primaryAccent/30 text-xs font-bold text-primaryAccent uppercase tracking-widest mb-4"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Portfolio</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Software & Web <span className="text-gradient">Projects</span>
          </motion.h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center items-center gap-2 flex-wrap mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                filter === cat
                  ? 'btn-gradient text-white shadow-glow-primary'
                  : 'bg-cardBg/60 border border-white/10 text-textSecondary hover:text-white hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl overflow-hidden glass-card-hover group flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Hover Zoom & Overlay */}
                <div className="relative h-52 overflow-hidden bg-secondaryBg">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cardBg via-transparent to-transparent opacity-80" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-darkBg/80 backdrop-blur-md border border-white/10 text-[10px] font-bold text-highlightAccent uppercase tracking-widest">
                    {project.category}
                  </div>

                  {/* Quick Action Overlay Button */}
                  <div className="absolute inset-0 bg-darkBg/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-3 rounded-full bg-primaryAccent text-white hover:scale-110 transition-transform shadow-glow-primary"
                      aria-label="View project details"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-full bg-cardBg text-white border border-white/20 hover:scale-110 transition-transform"
                      aria-label="View source on GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primaryAccent transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-primaryAccent" />
                  </h3>

                  <p className="text-textSecondary text-xs leading-relaxed line-clamp-3 mb-4">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-secondaryBg/80 border border-white/5 text-[11px] font-semibold text-textSecondary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 pb-6 pt-0 flex items-center justify-between gap-3 border-t border-white/5 pt-4">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-bold text-primaryAccent hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>View Details</span>
                  <Sparkles className="w-3.5 h-3.5" />
                </button>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-cardBg hover:bg-white/10 text-textSecondary hover:text-white transition-colors border border-white/10"
                  aria-label="GitHub link"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

      </div>
    </section>
  );
};

export default Projects;
