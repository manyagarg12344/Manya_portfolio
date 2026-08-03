import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, Heart, Terminal } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative z-10 bg-darkBg border-t border-white/10 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primaryAccent to-secondaryAccent flex items-center justify-center shadow-glow-primary">
              <Terminal className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-white tracking-wider">MANYA GARG</span>
              <p className="text-xs text-textSecondary">Software Developer Portfolio</p>
            </div>
          </div>

          {/* Social Badges */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/manyagarg12344"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-cardBg hover:bg-primaryAccent/20 hover:text-primaryAccent border border-white/10 transition-all hover:scale-110"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-cardBg hover:bg-primaryAccent/20 hover:text-primaryAccent border border-white/10 transition-all hover:scale-110"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:manyagarg12344@gmail.com"
              className="p-2.5 rounded-full bg-cardBg hover:bg-primaryAccent/20 hover:text-primaryAccent border border-white/10 transition-all hover:scale-110"
              aria-label="Email Manya Garg"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Back To Top Button */}
          <button
            onClick={scrollToTop}
            className="btn-gradient p-3 rounded-2xl text-white shadow-glow-primary hover:scale-110 transition-all flex items-center gap-2 text-xs font-semibold"
            aria-label="Scroll back to top"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center flex flex-col sm:flex-row items-center justify-between text-xs text-textSecondary gap-4">
          <p>© {new Date().getFullYear()} Manya Garg. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed & Built with <Heart className="w-3.5 h-3.5 text-secondaryAccent fill-secondaryAccent" /> for Product Companies.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
