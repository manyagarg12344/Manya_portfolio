import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code, Compass, Terminal, Award, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    period: "2024 - Present",
    role: "Full Stack & Web Development Learning",
    tag: "Hands-on Development",
    icon: <Code className="w-5 h-5 text-primaryAccent" />,
    description: "Designing and building end-to-end full stack web applications using JavaScript, Node.js, Express, React, MySQL, and MongoDB.",
    bullets: [
      "Developed 'Mentor Mentee Connect' using Node.js & MySQL for real-time mentorship session scheduling.",
      "Engineered 'Blogging Website' with user authentication, post editing, and MongoDB database storage.",
      "Created 'Job Portal' for posting, discovering, and applying for technical job opportunities."
    ]
  },
  {
    period: "2023 - Present",
    role: "Data Structures & Algorithms Practice",
    tag: "Problem Solving",
    icon: <Terminal className="w-5 h-5 text-secondaryAccent" />,
    description: "Rigorous daily DSA practice focusing on algorithmic efficiency, optimization, and time complexity in Java.",
    bullets: [
      "Solved 300+ coding challenges across LeetCode, GeeksforGeeks, and HackerRank.",
      "Mastered Arrays, Strings, Linked Lists, Stacks, Queues, Trees, Graphs, and Dynamic Programming.",
      "Consistently achieved clean OOP code modularity in Java solvers."
    ]
  },
  {
    period: "2023 - 2024",
    role: "Academic Projects & Systems Engineering",
    tag: "Computer Science Core",
    icon: <Briefcase className="w-5 h-5 text-highlightAccent" />,
    description: "Applying core computer science concepts to build practical software systems during engineering coursework.",
    bullets: [
      "Built 'Library Management System' using Java and MySQL for automated book inventory and student issue tracking.",
      "Designed responsive UI tools like 'Calculator' with pure HTML, CSS, and vanilla JS.",
      "Coordinated team project workflows, Git version control branches, and documentation."
    ]
  },
  {
    period: "2022 - Present",
    role: "Open Source & Tech Exploration",
    tag: "Continuous Learning",
    icon: <Compass className="w-5 h-5 text-successAccent" />,
    description: "Active engagement in open-source learning repositories, tech communities, developer events, and new frameworks.",
    bullets: [
      "Maintaining 20+ public repositories on GitHub demonstrating clean code standards.",
      "Actively exploring modern web APIs, React Ecosystem, and cloud database technologies."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative z-10 bg-secondaryBg/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-highlightAccent/10 border border-highlightAccent/30 text-xs font-bold text-highlightAccent uppercase tracking-widest mb-4"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Journey & Growth</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Experience & <span className="text-gradient">Milestones</span>
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primaryAccent via-secondaryAccent to-highlightAccent -translate-x-1/2 opacity-30" />

          <div className="space-y-12">
            {experiences.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.role}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 md:left-1/2 top-1.5 -translate-x-1/2 w-8 h-8 rounded-full bg-cardBg border-2 border-primaryAccent flex items-center justify-center shadow-glow-primary z-20">
                    {item.icon}
                  </div>

                  {/* Timeline Content Box */}
                  <div className="ml-12 md:ml-0 md:w-1/2 px-0 md:px-8 w-full">
                    <div className="glass-card p-6 rounded-3xl glass-card-hover relative">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full bg-primaryAccent/15 border border-primaryAccent/30 text-xs font-semibold text-primaryAccent font-mono">
                          {item.period}
                        </span>
                        <span className="text-xs text-textSecondary font-medium">
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2">{item.role}</h3>
                      <p className="text-textSecondary text-sm mb-4 leading-relaxed">{item.description}</p>

                      <ul className="space-y-2 pt-3 border-t border-white/10">
                        {item.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-textPrimary">
                            <CheckCircle2 className="w-3.5 h-3.5 text-successAccent shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
