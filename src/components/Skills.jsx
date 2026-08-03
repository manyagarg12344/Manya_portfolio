import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Wrench, Users, CheckCircle2, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code2 className="w-6 h-6 text-primaryAccent" />,
    color: "from-primaryAccent/20 to-primaryAccent/5",
    skills: [
      { name: "Java", level: 90, tag: "Core & OOP" },
      { name: "JavaScript", level: 85, tag: "ES6+" },
      { name: "HTML5", level: 95, tag: "Semantic" },
      { name: "CSS3", level: 90, tag: "Flex & Grid" },
      { name: "SQL", level: 85, tag: "Queries & Joins" },
    ]
  },
  {
    title: "Frontend Development",
    icon: <Layout className="w-6 h-6 text-secondaryAccent" />,
    color: "from-secondaryAccent/20 to-secondaryAccent/5",
    skills: [
      { name: "HTML5", level: 95, tag: "Structure" },
      { name: "CSS3", level: 90, tag: "Responsive" },
      { name: "JavaScript", level: 85, tag: "Async/DOM" },
      { name: "React", level: 75, tag: "Hooks & State (Learning)" },
    ]
  },
  {
    title: "Backend Development",
    icon: <Server className="w-6 h-6 text-highlightAccent" />,
    color: "from-highlightAccent/20 to-highlightAccent/5",
    skills: [
      { name: "Node.js", level: 80, tag: "Runtime" },
      { name: "Express.js", level: 80, tag: "REST APIs" },
      { name: "Java Backend", level: 85, tag: "OOP Architecture" },
    ]
  },
  {
    title: "Databases",
    icon: <Database className="w-6 h-6 text-successAccent" />,
    color: "from-successAccent/20 to-successAccent/5",
    skills: [
      { name: "MySQL", level: 85, tag: "Relational Schema" },
      { name: "MongoDB", level: 75, tag: "NoSQL Data" },
    ]
  },
  {
    title: "Developer Tools",
    icon: <Wrench className="w-6 h-6 text-primaryAccent" />,
    color: "from-primaryAccent/20 to-primaryAccent/5",
    skills: [
      { name: "Git", level: 85, tag: "Version Control" },
      { name: "GitHub", level: 90, tag: "Collaboration" },
      { name: "VS Code", level: 95, tag: "IDE Setup" },
      { name: "Postman", level: 85, tag: "API Testing" },
    ]
  },
  {
    title: "Soft Skills",
    icon: <Users className="w-6 h-6 text-secondaryAccent" />,
    color: "from-secondaryAccent/20 to-secondaryAccent/5",
    skills: [
      { name: "Problem Solving", level: 92, tag: "Algorithmic Thinking" },
      { name: "Communication", level: 88, tag: "Verbal & Written" },
      { name: "Teamwork", level: 90, tag: "Agile Mindset" },
      { name: "Leadership", level: 85, tag: "Project Coordination" },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative z-10 bg-darkBg">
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
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Proficiency</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Skills & <span className="text-gradient">Capabilities</span>
          </motion.h2>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-3xl glass-card-hover flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                  <div className="p-3 rounded-2xl bg-cardBg border border-white/10 shadow-inner">
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                    <span className="text-xs text-textSecondary">{cat.skills.length} core competencies</span>
                  </div>
                </div>

                {/* Skill List with Animated Bars */}
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-medium">
                        <span className="text-textPrimary font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primaryAccent" />
                          {skill.name}
                        </span>
                        <span className="text-textSecondary font-mono">{skill.tag}</span>
                      </div>

                      {/* Progress Track */}
                      <div className="h-2 w-full bg-secondaryBg rounded-full overflow-hidden p-0.5 border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-primaryAccent to-secondaryAccent rounded-full shadow-glow-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
