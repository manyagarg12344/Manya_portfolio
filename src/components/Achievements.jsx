import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Trophy, Code2, GitBranch, Cpu, Sparkles } from 'lucide-react';

const stats = [
  {
    icon: <Trophy className="w-7 h-7 text-primaryAccent" />,
    target: 15,
    suffix: "+",
    label: "Projects Completed",
    description: "Full stack, backend & algorithm projects built"
  },
  {
    icon: <GitBranch className="w-7 h-7 text-secondaryAccent" />,
    target: 20,
    suffix: "+",
    label: "GitHub Repositories",
    description: "Clean open-source repositories & source code"
  },
  {
    icon: <Code2 className="w-7 h-7 text-highlightAccent" />,
    target: 300,
    suffix: "+",
    label: "DSA Problems Solved",
    description: "LeetCode, GeeksforGeeks & HackerRank solved"
  },
  {
    icon: <Cpu className="w-7 h-7 text-successAccent" />,
    target: 12,
    suffix: "+",
    label: "Technologies Learned",
    description: "Languages, frameworks, databases & dev tools"
  }
];

const AnimatedCounter = ({ target, suffix }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span className="font-extrabold text-4xl sm:text-5xl text-white font-mono">
      {count}{suffix}
    </span>
  );
};

const Achievements = () => {
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section className="py-20 relative z-10 bg-secondaryBg/80 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onViewportEnter={triggerConfetti}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-successAccent/10 border border-successAccent/30 text-xs font-bold text-successAccent uppercase tracking-widest mb-3 cursor-pointer hover:bg-successAccent/20 transition-colors"
            onClick={triggerConfetti}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Proven Track Record • Click For Confetti</span>
          </motion.div>

          <h2 className="text-3xl font-extrabold text-white">
            Key <span className="text-gradient">Achievements</span> & Metrics
          </h2>
        </div>

        {/* Counter Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={triggerConfetti}
              className="glass-card p-6 rounded-3xl glass-card-hover flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-cardBg border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                  {stat.icon}
                </div>

                <div className="mb-2">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>

                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primaryAccent transition-colors">
                  {stat.label}
                </h3>
                <p className="text-xs text-textSecondary leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
