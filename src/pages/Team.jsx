import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Send, Code, Mail, User } from 'lucide-react';

const Team = () => {
  const team = [
    {
      name: 'Ravi Kumar Gupta',
      role: 'CEO & Principal Architect',
      bio: 'Visionary leader with 8+ years of experience in enterprise software and AI strategy. Leading the digital transformation journey for our global clients.',
      social: { linkedin: '#', twitter: '#', github: '#' }
    },
    {
      name: 'Nikhil Mogal',
      role: 'Lead Full-Stack Engineer',
      bio: 'Technical powerhouse specialized in building scalable MERN stack architectures and high-performance cloud systems.',
      social: { linkedin: '#', github: '#', twitter: '#' }
    },
    {
      name: 'Akanksha Agale',
      role: 'UI/UX Design Lead',
      bio: 'Expert in crafting user-centric design systems and intuitive digital experiences that combine beauty with high conversion rates.',
      social: { linkedin: '#', github: '#', mail: '#' }
    },
    {
      name: 'Roshan Bachhav',
      role: 'Mobile Apps Architect',
      bio: 'Flutter and Native mobile specialist. Focused on building high-performance, cross-platform apps for global enterprises.',
      social: { linkedin: '#', twitter: '#', github: '#' }
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="tech-badge mb-4"
          >
            The Brains
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-5xl md:text-6xl text-white mt-4 mb-6"
          >
            Meet the <span className="grad-text">Innovators</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            A multidisciplinary team of specialists dedicated to turning your vision into reality.
          </motion.p>
        </div>

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass rounded-[40px] p-6 text-center border-brand-500/10 group transition-all duration-300"
            >
              <div className="relative mb-8 mx-auto w-48 h-48">
                {/* Image frame */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-500 to-accent-400 p-1 opacity-20 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-full h-full rounded-full flex items-center justify-center border-4 border-dark-900 bg-dark-800 transition-all duration-500 relative z-10">
                  <User size={80} className="text-gray-600 group-hover:text-brand-400 transition-colors duration-500" />
                </div>
              </div>

              <h3 className="font-display font-bold text-2xl text-white mb-2">{member.name}</h3>
              <p className="text-brand-400 text-sm font-bold uppercase tracking-widest mb-4">{member.role}</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 px-4">
                {member.bio}
              </p>

              <div className="flex items-center justify-center gap-4">
                {member.social.linkedin && (
                  <a href={member.social.linkedin} className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-gray-400 hover:text-brand-400 hover:border-brand-400/50 transition-all">
                    <Globe size={18} />
                  </a>
                )}
                {member.social.twitter && (
                  <a href={member.social.twitter} className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-gray-400 hover:text-brand-400 hover:border-brand-400/50 transition-all">
                    <Send size={18} />
                  </a>
                )}
                {member.social.github && (
                  <a href={member.social.github} className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-gray-400 hover:text-brand-400 hover:border-brand-400/50 transition-all">
                    <Code size={18} />
                  </a>
                )}
                {member.social.mail && (
                  <a href={`mailto:${member.social.mail}`} className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-gray-400 hover:text-brand-400 hover:border-brand-400/50 transition-all">
                    <Mail size={18} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Hiring Note */}
        <div className="mt-24 glass rounded-[32px] p-12 text-center border-brand-500/10">
          <h2 className="font-display font-bold text-3xl text-white mb-4">Want to join the mission?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">We're always looking for talented engineers, designers, and thinkers to join our growing team in Nashik.</p>
          <button className="btn-outline text-white px-8 py-3 rounded-xl font-bold">See Open Positions</button>
        </div>
      </div>
    </div>
  );
};

export default Team;
