import React from 'react';
import { motion } from 'framer-motion';
import { Github, GitCommit, Flame, Code2, ExternalLink, Star } from 'lucide-react';

const topLanguages = [
  { name: 'Java', percent: 42, color: 'bg-primaryAccent' },
  { name: 'JavaScript', percent: 35, color: 'bg-secondaryAccent' },
  { name: 'HTML/CSS', percent: 15, color: 'bg-highlightAccent' },
  { name: 'SQL', percent: 8, color: 'bg-successAccent' },
];

const GithubStats = () => {
  return (
    <section id="github" className="py-24 relative z-10 bg-darkBg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondaryAccent/10 border border-secondaryAccent/30 text-xs font-bold text-secondaryAccent uppercase tracking-widest mb-4"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Open Source Ecosystem</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            GitHub Activity & <span className="text-gradient">Contributions</span>
          </motion.h2>
        </div>

        {/* GitHub Stats Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
          
          {/* GitHub Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 glass-card p-6 sm:p-8 rounded-3xl glass-card-hover flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-cardBg border border-white/10 text-primaryAccent">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">@manyagarg12344</h3>
                    <p className="text-xs text-textSecondary">GitHub Developer Profile</p>
                  </div>
                </div>

                <a
                  href="https://github.com/manyagarg12344"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline p-2.5 rounded-xl text-xs font-semibold text-white flex items-center gap-1.5"
                >
                  <span>Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* GitHub Readme Stats Widget Preview */}
              <div className="bg-secondaryBg/80 p-4 rounded-2xl border border-white/5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-xl bg-cardBg border border-white/5">
                    <div className="text-xs text-textSecondary mb-1 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-yellow-400" /> Total Stars
                    </div>
                    <div className="text-xl font-extrabold text-white font-mono">18+</div>
                  </div>

                  <div className="p-3 rounded-xl bg-cardBg border border-white/5">
                    <div className="text-xs text-textSecondary mb-1 flex items-center gap-1">
                      <GitCommit className="w-3.5 h-3.5 text-primaryAccent" /> Total Commits
                    </div>
                    <div className="text-xl font-extrabold text-white font-mono">450+</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-cardBg border border-white/5">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
                    <div>
                      <div className="text-xs font-bold text-white">Current Streak</div>
                      <div className="text-[11px] text-textSecondary">Daily code commits</div>
                    </div>
                  </div>
                  <div className="text-lg font-extrabold text-successAccent font-mono">14 Days</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between text-xs text-textSecondary">
              <span>Public Repositories: <strong className="text-white">20+</strong></span>
              <span>Primary Language: <strong className="text-primaryAccent">Java / JS</strong></span>
            </div>
          </motion.div>

          {/* Top Languages Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 glass-card p-6 sm:p-8 rounded-3xl glass-card-hover flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-2xl bg-cardBg border border-white/10 text-secondaryAccent">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Top Languages Used</h3>
                  <p className="text-xs text-textSecondary">Code distribution across projects</p>
                </div>
              </div>

              {/* Languages Stacked Progress Bar */}
              <div className="space-y-4">
                <div className="h-3 w-full bg-secondaryBg rounded-full overflow-hidden flex p-0.5 border border-white/5">
                  {topLanguages.map((lang) => (
                    <div
                      key={lang.name}
                      style={{ width: `${lang.percent}%` }}
                      className={`h-full ${lang.color} first:rounded-l-full last:rounded-r-full`}
                      title={`${lang.name}: ${lang.percent}%`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  {topLanguages.map((lang) => (
                    <div key={lang.name} className="flex items-center justify-between p-3 rounded-xl bg-secondaryBg/80 border border-white/5">
                      <div className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${lang.color}`} />
                        <span className="text-xs font-semibold text-white">{lang.name}</span>
                      </div>
                      <span className="text-xs font-mono text-textSecondary font-bold">{lang.percent}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 mt-6 text-xs text-textSecondary">
              * Based on recent repository commit data & code frequency metrics.
            </div>
          </motion.div>

        </div>

        {/* Contribution Heatmap Mock Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-6 rounded-3xl overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <GitCommit className="w-4 h-4 text-primaryAccent" />
              <span>Contribution Activity Heatmap</span>
            </h4>
            <span className="text-xs text-textSecondary font-mono">2024 - 2026</span>
          </div>

          {/* Grid representation */}
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-1.5 min-w-[700px] justify-between">
              {Array.from({ length: 42 }).map((_, weekIdx) => (
                <div key={weekIdx} className="flex flex-col gap-1.5">
                  {Array.from({ length: 7 }).map((_, dayIdx) => {
                    const intensity = (weekIdx + dayIdx * 3) % 5;
                    const colors = [
                      'bg-secondaryBg',
                      'bg-primaryAccent/30',
                      'bg-primaryAccent/60',
                      'bg-primaryAccent',
                      'bg-secondaryAccent'
                    ];
                    return (
                      <div
                        key={dayIdx}
                        className={`w-3 h-3 rounded-xs ${colors[intensity]} transition-colors hover:scale-125`}
                        title="Commits logged"
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default GithubStats;
