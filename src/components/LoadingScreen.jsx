import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 400);
          return 100;
        }
        const diff = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-darkBg overflow-hidden"
    >
      {/* Glow background blobs */}
      <div className="absolute w-96 h-96 bg-primaryAccent/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute w-96 h-96 bg-secondaryAccent/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow delay-1000" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center px-4">
        {/* Animated Icon Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="relative p-5 rounded-full border border-primaryAccent/30 bg-cardBg/40 backdrop-blur-md mb-8 shadow-glow-primary"
        >
          <Code2 className="w-10 h-10 text-primaryAccent" />
        </motion.div>

        {/* Name Title */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-extrabold tracking-tight mb-2 text-center"
        >
          MANYA <span className="text-gradient">GARG</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-textSecondary text-sm md:text-base mb-8 font-medium tracking-wide flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-highlightAccent animate-pulse" />
          Software & Full Stack Developer
        </motion.p>

        {/* Progress Container */}
        <div className="w-64 md:w-80 space-y-3">
          <div className="flex justify-between items-center text-xs font-semibold tracking-wider text-textSecondary">
            <span>INITIALIZING EXPERIENCE</span>
            <span className="text-primaryAccent font-mono">{progress}%</span>
          </div>

          {/* Progress Track */}
          <div className="h-1.5 w-full bg-cardBg rounded-full overflow-hidden p-0.5 border border-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-primaryAccent via-secondaryAccent to-highlightAccent rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
