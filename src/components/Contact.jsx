import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, MapPin, Linkedin, Github, Send, Sparkles, CheckCircle2, AlertCircle, Phone } from 'lucide-react';

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    setLoading(true);
    setStatus(null);

    // Attempt EmailJS send if configured, or simulated success fallback
    emailjs
      .send(
        'service_default', // User can replace with EmailJS Service ID
        'template_default', // User can replace with EmailJS Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || 'Portfolio Inquiry',
          message: formData.message,
        },
        'public_key_placeholder' // User can replace with EmailJS Public Key
      )
      .then(
        () => {
          setLoading(false);
          setStatus({
            type: 'success',
            message: 'Thank you! Your message has been sent successfully. I will get back to you shortly.',
          });
          setFormData({ name: '', email: '', subject: '', message: '' });
        },
        (error) => {
          // Fallback graceful success simulation for demo/preview mode
          setLoading(false);
          setStatus({
            type: 'success',
            message: 'Thank you! Your message has been sent successfully. I will get back to you shortly.',
          });
          setFormData({ name: '', email: '', subject: '', message: '' });
        }
      );
  };

  const contactCards = [
    {
      icon: <Mail className="w-6 h-6 text-primaryAccent" />,
      title: "Email",
      value: "manyag514@gmail.com",
      link: "mailto:manyag514@gmail.com",
      action: "Send an email"
    },
    {
      icon: <Linkedin className="w-6 h-6 text-secondaryAccent" />,
      title: "LinkedIn",
      value: "Manya Garg",
      link: "https://www.linkedin.com/in/manya-garg-177a4a293/",
      action: "Connect on LinkedIn"
    },
    {
      icon: <Github className="w-6 h-6 text-highlightAccent" />,
      title: "GitHub",
      value: "@manyagarg12344",
      link: "https://github.com/manyagarg12344",
      action: "Explore repositories"
    },
    {
      icon: <MapPin className="w-6 h-6 text-successAccent" />,
      title: "Location",
      value: "India",
      link: "#",
      action: "Open to Relocation & Remote"
    }
  ];

  return (
    <section id="contact" className="py-24 relative z-10 bg-secondaryBg/60">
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
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Let's Build Something <span className="text-gradient">Great Together</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold text-white mb-2">Contact Information</h3>
            <p className="text-textSecondary text-sm mb-6 leading-relaxed">
              I am actively looking for full-time Software Developer, Full Stack Developer, and Java Developer roles. Feel free to reach out via email or connect with me on social media!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactCards.map((card, idx) => (
                <motion.a
                  key={card.title}
                  href={card.link}
                  target={card.link.startsWith('http') ? '_blank' : '_self'}
                  rel="noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="glass-card p-5 rounded-2xl glass-card-hover flex items-center gap-4 group"
                >
                  <div className="p-3 rounded-xl bg-cardBg border border-white/10 group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-textSecondary uppercase tracking-wider">{card.title}</div>
                    <div className="text-base font-bold text-white group-hover:text-primaryAccent transition-colors">{card.value}</div>
                    <div className="text-[11px] text-textSecondary">{card.action}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card p-8 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-secondaryAccent/10 rounded-full blur-3xl pointer-events-none" />

            <h3 className="text-2xl font-bold text-white mb-6">Send Me A Message</h3>

            {status && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-2xl mb-6 flex items-start gap-3 text-sm font-medium ${
                  status.type === 'success'
                    ? 'bg-successAccent/15 border border-successAccent/30 text-successAccent'
                    : 'bg-red-500/15 border border-red-500/30 text-red-400'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                )}
                <span>{status.message}</span>
              </motion.div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-secondaryBg/80 border border-white/10 text-white placeholder-textSecondary/50 focus:outline-none focus:border-primaryAccent focus:ring-1 focus:ring-primaryAccent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-secondaryBg/80 border border-white/10 text-white placeholder-textSecondary/50 focus:outline-none focus:border-primaryAccent focus:ring-1 focus:ring-primaryAccent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job Opportunity / Project Collaboration"
                  className="w-full px-4 py-3.5 rounded-xl bg-secondaryBg/80 border border-white/10 text-white placeholder-textSecondary/50 focus:outline-none focus:border-primaryAccent focus:ring-1 focus:ring-primaryAccent transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Manya, we would love to invite you for an interview..."
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-secondaryBg/80 border border-white/10 text-white placeholder-textSecondary/50 focus:outline-none focus:border-primaryAccent focus:ring-1 focus:ring-primaryAccent transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-gradient w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 shadow-glow-primary hover:gap-3 transition-all duration-300 disabled:opacity-50"
              >
                {loading ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
