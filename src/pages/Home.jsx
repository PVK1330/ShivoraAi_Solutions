import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, CheckCircle2, TrendingUp, Users, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Digital Future';
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
        setIsTypingComplete(true);
      }
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: 'Projects Done', value: '50+', icon: <Briefcase size={20} /> },
    { label: 'Happy Clients', value: '30+', icon: <Users size={20} /> },
    { label: 'Team Members', value: '12+', icon: <TrendingUp size={20} /> },
  ];

  const servicesPreview = [
    { title: 'AI & Machine Learning', icon: '🤖', description: 'Custom AI models and intelligent automation for business growth.' },
    { title: 'Web Development', icon: '🌐', description: 'High-performance web applications using modern full-stack frameworks.' },
    { title: 'Mobile App Dev', icon: '📱', description: 'Cross-platform apps with sleek UI/UX and seamless performance.' },
  ];

  const technologies = [
    'React.js', 'Node.js', 'Python', 'AWS', 'Google Cloud', 'Flutter', 
    'MongoDB', 'PostgreSQL', 'Docker', 'Kubernetes', 'TensorFlow', 'Next.js'
  ];

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center grid-lines pt-20">
        {/* Glow orbs */}
        <div className="hero-glow w-[600px] h-[600px] -top-[100px] -left-[150px] opacity-70"></div>
        <div className="hero-glow w-[600px] h-[600px] -bottom-[150px] -right-[100px] opacity-40 bg-[radial-gradient(circle,rgba(249,115,22,0.12)_0%,transparent_70%)]"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center gap-16">
          {/* LEFT TEXT */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 tech-badge mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
              Global Software Engineering Partner · 24/7 Support
            </div>

            <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-6 text-white">
              Building the<br/>
              <span className="grad-text typewriter-cursor">
                {typedText}
              </span>
            </h1>

            <p className="text-gray-400 text-lg lg:text-xl leading-relaxed max-w-xl mb-10">
              We solve complex engineering challenges with specialized software solutions — from custom AI integrations to scalable enterprise cloud architecture.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/services" className="btn-primary text-white font-semibold px-8 py-3.5 rounded-xl text-base inline-flex items-center gap-2 justify-center">
                Explore Services <ArrowRight size={18} />
              </Link>
              <Link to="/portfolio" className="btn-outline text-white font-semibold px-8 py-3.5 rounded-xl text-base inline-flex items-center gap-2 justify-center">
                View Portfolio
              </Link>
            </div>

            {/* STATS ROW */}
            <div className="flex items-center gap-8 mt-12 justify-center lg:justify-start">
              {stats.map((stat, index) => (
                <React.Fragment key={index}>
                  <div>
                    <p className="font-display font-bold text-3xl text-white">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                  </div>
                  {index < stats.length - 1 && <div className="w-px h-10 bg-gray-700"></div>}
                </React.Fragment>
              ))}
            </div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex-1 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              {/* Main floating card */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="glass rounded-3xl p-8 relative z-10"
              >
                <div className="flex justify-center mb-6">
                  <img src="/logo.png" alt="ShivoraAi Solutions Logo" className="w-28 h-28 object-contain drop-shadow-[0_0_15px_rgba(0,180,224,0.4)] mix-blend-screen" />
                </div>
                <h2 className="font-display font-bold text-2xl text-white text-center mb-1">ShivoraAi Solutions</h2>
                <p className="text-brand-400 text-sm text-center font-medium mb-6">Innovate · Build · Transform</p>

                <div className="flex flex-wrap gap-2 justify-center">
                  {['🤖 AI & ML', '☁️ Cloud', '🔐 Security', '📱 Mobile', '🌐 Web'].map((tag) => (
                    <span key={tag} className="tech-badge text-[10px] uppercase tracking-wider">{tag}</span>
                  ))}
                </div>
              </motion.div>

              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-4 -right-4 glass-light rounded-2xl px-4 py-2.5 z-20"
              >
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Satisfaction</p>
                <p className="font-display font-bold text-xl text-brand-400">98.5%</p>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 glass-light rounded-2xl px-4 py-2.5 z-20"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Available</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="py-12 border-y border-gray-800/50 bg-dark-900/50 backdrop-blur-sm overflow-hidden">
        <p className="text-center text-[10px] tracking-[0.2em] text-gray-500 uppercase mb-8 font-bold">Trusted Technologies We Work With</p>
        <div className="flex gap-12 animate-marquee items-center whitespace-nowrap">
          <div className="flex gap-12 items-center">
            {technologies.concat(technologies).map((tech, i) => (
              <span key={i} className="text-xl font-display font-bold text-gray-700 hover:text-brand-400 transition-colors cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="tech-badge mb-4">Our Expertise</span>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-4">
                Scalable Solutions for the <span className="grad-text">Modern Enterprise</span>
              </h2>
            </div>
            <Link to="/services" className="btn-outline text-white px-6 py-3 rounded-xl flex items-center gap-2 text-sm">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {servicesPreview.map((service, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="glass rounded-3xl p-8 group border-brand-500/10 hover:border-brand-500/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-3xl mb-6 group-hover:bg-brand-500/20 transition-all">
                  {service.icon}
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link to="/services" className="text-brand-400 text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* THE PROCESS */}
      <section className="py-24 px-6 border-y border-gray-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl text-center md:text-left">
              <span className="tech-badge mb-4">The Workflow</span>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-4">
                How We Turn Ideas into <span className="grad-text">Digital Reality</span>
              </h2>
            </div>
            <p className="text-gray-500 text-sm max-w-xs text-center md:text-right">A battle-tested methodology designed for speed, quality, and transparency.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "We dive deep into your business goals, target audience, and technical requirements." },
              { step: "02", title: "Architecture", desc: "Our engineers design a scalable, secure, and future-proof system architecture." },
              { step: "03", title: "Development", desc: "Agile sprints with bi-weekly demos ensuring you're always in the loop." },
              { step: "04", title: "Deployment", desc: "Rigorous testing followed by a seamless launch and 24/7 monitoring." }
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="text-6xl font-display font-black text-white/5 absolute -top-8 -left-2 group-hover:text-brand-500/10 transition-colors">{item.step}</div>
                <div className="relative z-10 pt-4">
                  <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR COMMITMENT */}
      <section className="py-24 px-6 bg-dark-950/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="tech-badge mb-4">Our Standard</span>
            <h2 className="font-display font-extrabold text-4xl text-white mt-4">Built on <span className="grad-text">Trust & Excellence</span></h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">At ShivoraAi Solutions, we are committed to delivering world-class engineering standards from day one.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Global Delivery", icon: <CheckCircle2 className="text-brand-400" />, content: "We deliver world-class engineering standards with a focus on US, UK, and European markets, ensuring high-quality offshore development." },
              { title: "Timezone Alignment", icon: <Users className="text-brand-400" />, content: "Our team offers flexible working hours to overlap with your timezone, ensuring seamless communication and daily syncs." },
              { title: "Scalable Talent", icon: <Star className="text-brand-400" />, content: "Access a pool of specialized engineers across MERN, Python, and Flutter to scale your product team rapidly and cost-effectively." }
            ].map((c, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="glass p-8 rounded-3xl border-brand-500/10 hover:border-brand-500/20 transition-all text-center md:text-left"
              >
                <div className="w-12 h-12 bg-brand-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0">
                  {c.icon}
                </div>
                <h3 className="text-white font-bold text-xl mb-4">{c.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{c.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto glass rounded-[40px] p-12 md:p-20 text-center relative z-10 overflow-hidden">
          {/* Bg glow inside CTA */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-brand-500/10 to-transparent pointer-events-none"></div>
          
          <span className="tech-badge mb-6">Ready to Start?</span>
          <h2 className="font-display font-extrabold text-4xl md:text-6xl text-white mb-8">
            Let's build something <span className="grad-text">extraordinary</span> together.
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            Whether you're a startup looking for an MVP or an enterprise needing digital transformation, our team is ready to deliver.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary text-white font-semibold px-10 py-4 rounded-2xl text-lg flex items-center justify-center gap-2">
              Start Your Project <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn-outline text-white font-semibold px-10 py-4 rounded-2xl text-lg">
              About ShivoraAi
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
