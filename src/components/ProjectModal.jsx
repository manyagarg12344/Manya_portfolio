import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Code2, Layers, Sparkles } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-darkBg/80 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-3xl glass-card rounded-3xl overflow-hidden border border-white/15 shadow-2xl my-8 bg-cardBg"
        >
          {/* Header Image with Gradient */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-secondaryBg">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cardBg via-cardBg/40 to-transparent" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-darkBg/70 text-white hover:bg-primaryAccent hover:text-white transition-colors border border-white/10"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Category tag */}
            <div className="absolute bottom-4 left-6 px-3.5 py-1 rounded-full bg-primaryAccent/20 border border-primaryAccent/40 backdrop-blur-md text-xs font-semibold text-primaryAccent font-mono">
              {project.category || 'Featured Project'}
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">{project.title}</h2>
              <p className="text-textSecondary text-base leading-relaxed">{project.description}</p>
            </div>

            {/* Features Breakdown */}
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-highlightAccent" />
                <span>Key Engineering Features</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-secondaryBg/80 border border-white/5 text-xs text-textPrimary">
                    <CheckCircle2 className="w-4 h-4 text-successAccent shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-secondaryAccent" />
                <span>Technologies Used</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-lg bg-cardBg border border-white/10 text-xs font-semibold text-textPrimary shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal CTA Buttons */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn-gradient px-6 py-3 rounded-xl font-semibold text-sm text-white flex items-center gap-2 shadow-glow-primary"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>

              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline px-6 py-3 rounded-xl font-semibold text-sm text-white flex items-center gap-2 shadow-glow-secondary"
                >
                  <ExternalLink className="w-4 h-4 text-highlightAccent" />
                  <span>Live Demo</span>
                </a>
              ) : (
                <span className="text-xs text-textSecondary italic">
                  * Repository ready for local setup & execution
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
