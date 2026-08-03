import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, BrainCircuit, Rocket, Heart, BookOpen, Layers } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap className="w-6 h-6 text-primaryAccent" />,
      title: "Final Year CS Student",
      desc: "Currently pursuing B.Tech in Computer Science Engineering, graduating in 2026."
    },
    {
      icon: <Code2 className="w-6 h-6 text-secondaryAccent" />,
      title: "Full Stack Developer",
      desc: "Building scalable frontend & backend web applications using modern MERN & Java tools."
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-highlightAccent" />,
      title: "Strong in Java & DSA",
      desc: "Deep analytical problem-solving mindset with solid Object-Oriented Design principles."
    },
    {
      icon: <Rocket className="w-6 h-6 text-successAccent" />,
      title: "Always Learning",
      desc: "Constantly refining JavaScript, SQL, React, Node.js, and cloud application fundamentals."
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10 bg-secondaryBg/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primaryAccent/10 border border-primaryAccent/30 text-xs font-bold text-primaryAccent uppercase tracking-widest mb-4"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Get To Know Me</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            About <span className="text-gradient">Manya Garg</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 glass-card p-8 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-primaryAccent/10 rounded-full blur-3xl pointer-events-none" />
            
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <span>Passionate Software Developer</span>
              <Heart className="w-5 h-5 text-secondaryAccent fill-secondaryAccent/30" />
            </h3>

            <p className="text-textSecondary leading-relaxed mb-4 text-base">
              I am a final-year Computer Science Engineering student with a deep passion for full-stack software development. My journey in tech started with a curiosity for how complex computer systems solve real-world problems.
            </p>

            <p className="text-textSecondary leading-relaxed mb-6 text-base">
              I have developed a strong foundation in <strong className="text-white">Java</strong>, object-oriented software architecture, and Data Structures & Algorithms. Alongside core Java development, I actively build dynamic full-stack web applications using <strong className="text-white">JavaScript, React, Node.js, Express, and MySQL/MongoDB</strong>.
            </p>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3 text-sm text-textPrimary">
                <span className="w-2 h-2 rounded-full bg-primaryAccent" />
                <span><strong className="text-white">Education:</strong> B.Tech in Computer Science & Engineering</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-textPrimary">
                <span className="w-2 h-2 rounded-full bg-secondaryAccent" />
                <span><strong className="text-white">Core Focus:</strong> Full Stack Web Dev & Java Systems</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-textPrimary">
                <span className="w-2 h-2 rounded-full bg-highlightAccent" />
                <span><strong className="text-white">Interests:</strong> DSA Problem Solving, Clean Architecture & Web Tech</span>
              </div>
            </div>
          </motion.div>

          {/* Right Highlights Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl glass-card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cardBg border border-white/10 flex items-center justify-center mb-4 shadow-inner">
                    {item.icon}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-textSecondary text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
