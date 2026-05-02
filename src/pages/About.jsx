import React from 'react';
import { motion } from 'framer-motion';
import { Target, Rocket, Handshake, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const timeline = [
    {
      year: '2026',
      title: 'Global Foundation',
      description: 'Established with a vision to provide world-class offshore development services to global startups and enterprises.',
      category: 'Foundation'
    },
    {
      year: '2026',
      title: 'Rapid Expansion',
      description: 'Delivered successful MVPs for startups and SMEs across Maharashtra within the first few months.',
      category: 'Milestone'
    },
    {
      year: '2027',
      title: 'Growth & Innovation',
      description: 'Building specialized teams for AI/ML services and global cloud consulting.',
      category: 'Future'
    }
  ];

  const values = [
    { title: 'Precision', icon: '🎯', desc: 'We believe in technical excellence and attention to detail in every line of code.' },
    { title: 'Innovation', icon: '🚀', desc: 'Staying at the forefront of emerging tech to give our clients a competitive edge.' },
    { title: 'Partnership', icon: '🤝', desc: 'We dont just work for you; we work WITH you as your long-term technology partner.' }
  ];

  return (
    <div className="pt-32 pb-24 px-6 relative overflow-hidden">
      {/* Glow Orbs */}
      <div className="hero-glow w-[600px] h-[600px] -top-40 -left-40 opacity-20"></div>
      
      <div className="max-w-7xl mx-auto">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="tech-badge mb-4">Our Story</span>
            <h1 className="font-display font-extrabold text-5xl md:text-6xl text-white mt-4 mb-6">
              We Don't Just Build Software. <span className="grad-text">We Build Futures.</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              ShivoraAi Solutions is a next-generation IT company headquartered in Nashik, Maharashtra. We combine deep technical expertise with strategic thinking to deliver solutions that don't just work — they drive measurable business growth.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Our multidisciplinary team of engineers, designers, and strategists has a singular focus: helping you harness technology as a competitive advantage.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-light p-4 rounded-2xl border-brand-500/10">
                <p className="text-brand-400 font-display font-bold text-3xl">50+</p>
                <p className="text-gray-500 text-sm">Projects Delivered</p>
              </div>
              <div className="glass-light p-4 rounded-2xl border-brand-500/10">
                <p className="text-brand-400 font-display font-bold text-3xl">30+</p>
                <p className="text-gray-500 text-sm">Global Clients</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="glass rounded-[40px] p-8 md:p-12 relative z-10 overflow-hidden border-brand-500/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 blur-3xl"></div>
              <h3 className="font-display font-bold text-2xl text-white mb-8 flex items-center gap-3">
                <Target className="text-brand-400" /> Our DNA
              </h3>
              
              <div className="space-y-0 relative">
                {/* Vertical Line */}
                <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-brand-500/50 via-brand-500/20 to-transparent"></div>
                
                {timeline.map((item, index) => (
                  <div key={index} className="relative pl-8 pb-8 last:pb-0">
                    <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-dark-900 border-2 border-brand-500 z-10"></div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-1">{item.year} — {item.category}</span>
                      <h4 className="font-display font-bold text-white text-lg mb-2">{item.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="py-24 border-y border-gray-800/50">
          <div className="text-center mb-16">
            <span className="tech-badge mb-4">Our Values</span>
            <h2 className="font-display font-extrabold text-4xl text-white mt-4">The Pillars of Our <span className="grad-text">Work Ethic</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="glass-light rounded-3xl p-10 text-center border-brand-500/10 hover:border-brand-500/30 transition-all"
              >
                <div className="text-5xl mb-6">{val.icon}</div>
                <h3 className="font-display font-bold text-2xl text-white mb-4">{val.title}</h3>
                <p className="text-gray-400 leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why Us */}
        <div className="py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-extrabold text-4xl text-white mb-8">Why Businesses <span className="grad-text">Choose Shivora</span></h2>
            <div className="space-y-4">
              {[
                'Agile development with bi-weekly sprint demos',
                'ISO-aligned quality processes and code reviews',
                '24/7 post-launch support and dedicated account managers',
                'Competitive pricing with flexible engagement models',
                'Deep expertise in emerging technologies like AI/ML'
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-4 p-4 glass-light rounded-2xl border-brand-500/5 hover:border-brand-500/20 transition-all">
                  <CheckCircle2 className="text-brand-400 mt-1 shrink-0" size={20} />
                  <p className="text-gray-300 font-medium">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-[40px] p-12 text-center"
          >
            <Rocket className="mx-auto text-brand-400 mb-6" size={48} />
            <h3 className="font-display font-bold text-3xl text-white mb-6">Ready to accelerate your journey?</h3>
            <p className="text-gray-400 text-lg mb-10">
              Join 30+ businesses that have transformed their digital presence with ShivoraAi Solutions.
            </p>
            <Link to="/contact" className="btn-primary text-white px-10 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 mx-auto inline-flex">
              Work With Us <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
