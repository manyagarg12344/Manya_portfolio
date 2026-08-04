import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

const HEADLINE = "Hi, I'm Manya Garg.";

const MagneticButton = ({ href, className, children }) => {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'translate(0px, 0px)';
  };

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`magnetic ${className}`}
    >
      {children}
    </a>
  );
};

const Hero = () => {
  return (
    <section id="home" className="pt-36 pb-24 md:pt-48 md:pb-32 relative overflow-hidden">
      {/* Gradient blobs */}
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-primaryAccent/25 rounded-full blur-[110px] animate-blob pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-[380px] h-[380px] bg-secondaryAccent/20 rounded-full blur-[110px] animate-blob pointer-events-none" style={{ animationDelay: '3s' }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-medium text-textSecondary"
            >
              <span className="w-2 h-2 rounded-full bg-successAccent animate-pulse" />
              <span>Final-Year CS Student & Software Engineer</span>
            </motion.div>

            {/* Main Headline — letter by letter reveal */}
            <motion.h1
              className="text-4xl sm:text-6xl font-bold tracking-tight text-textPrimary leading-[1.1]"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.035, delayChildren: 0.15 } },
              }}
            >
              {HEADLINE.split('').map((char, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
                    visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={char === ' ' ? 'inline-block w-2' : 'inline-block text-gradient'}
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl sm:text-2xl font-normal text-textSecondary max-w-2xl leading-relaxed"
            >
              Software Developer & Full Stack Developer focused on building clean web applications and robust Java systems.
            </motion.p>

            {/* One Sentence Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="text-base text-textMuted max-w-xl leading-relaxed"
            >
              Passionate about Data Structures & Algorithms, modern full-stack web development, and engineering intuitive digital tools that solve real-world problems.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1, ease: [0.16, 1, 0.3, 1] }}
              className="pt-4 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#projects"
                className="btn-gradient btn-shine px-7 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2 text-white shadow-glow-primary"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="btn-outline px-7 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2 text-textPrimary"
              >
                <span>Contact Me</span>
              </MagneticButton>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.15 }}
              className="pt-8 border-t border-white/10 flex items-center gap-6 text-sm font-medium text-textSecondary"
            >
              <span className="text-xs uppercase tracking-wider text-textMuted">Connect:</span>
              <a
                href="https://github.com/manyagarg12344"
                target="_blank"
                rel="noreferrer"
                className="hover:text-secondaryAccent transition-colors flex items-center gap-1 nav-link-underline"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-secondaryAccent transition-colors flex items-center gap-1 nav-link-underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="mailto:manyagarg12344@gmail.com"
                className="hover:text-secondaryAccent transition-colors flex items-center gap-1 nav-link-underline"
              >
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Floating luxury portrait card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full max-w-sm card-lux p-6 shadow-card-lux space-y-5"
            >
              <div className="aspect-square w-full rounded-lux-sm overflow-hidden bg-secondaryBg border border-white/10 relative">
                <img
                  src="/assets/hero_avatar.jpg"
                  alt="Manya Garg"
                  className="w-full h-full object-cover object-center transition-all duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darkBg/60 via-transparent to-transparent" />
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-bold text-textPrimary">Manya Garg</h3>
                <p className="text-xs text-textSecondary font-medium">B.Tech Computer Science (Graduating 2027)</p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-textSecondary">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-successAccent" />
                  Open to Opportunities
                </span>
                <span className="font-mono text-[11px] text-textMuted">Java • MERN • SQL</span>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* Scroll indicator */}
        <motion.div
          // initial={{ opacity: 0 }}
          // animate={{ opacity: 1 }}
          // transition={{ delay: 1.4, duration: 0.6 }}
          // className="hidden md:flex flex-col items-center gap-2 absolute left-1/2 -translate-x-1/2 -bottom-4 text-textMuted"
        >
          {/* <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span> */}
          <motion.div
            // animate={{ y: [0, 8, 0] }}
            // transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            // className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5"
          >
            {/* <span className="w-1 h-1.5 rounded-full bg-secondaryAccent" /> */}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
