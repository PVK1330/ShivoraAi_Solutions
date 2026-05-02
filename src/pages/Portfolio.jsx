import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Code, Server, Database, Smartphone } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'dev', label: 'Custom Dev' },
    { id: 'product', label: 'Product Dev' },
    { id: 'marketing', label: 'Marketing & SEO' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Custom Software Development',
      category: 'dev',
      icon: '💻',
      gradient: 'from-[#002f44] to-[#00719a]',
      description: 'Tailor-made software solutions designed to solve your specific business challenges and automate workflows.',
      results: 'Highly Scalable & Secure',
      tags: ['SaaS', 'ERP', 'CRM']
    },
    {
      id: 2,
      title: 'Digital Marketing & SEO',
      category: 'marketing',
      icon: '🚀',
      gradient: 'from-[#1a0030] to-[#7c3aed]',
      description: 'Strategic online marketing and search engine optimization to drive organic growth and brand visibility.',
      results: 'Top Search Rankings',
      tags: ['SEO', 'SEM', 'Content']
    },
    {
      id: 3,
      title: 'Product Development',
      category: 'product',
      icon: '🛠️',
      gradient: 'from-[#0f2027] via-[#203a43] to-[#2c5364]',
      description: 'From ideation to launch, we build market-ready products with a focus on user experience and scalability.',
      results: 'MVP to Scale',
      tags: ['UX/UI', 'Scalability']
    },
    {
      id: 4,
      title: 'Mobile App Solutions',
      category: 'dev',
      icon: '📱',
      gradient: 'from-[#1a2a1a] to-[#2d5a2d]',
      description: 'High-performance mobile applications for iOS and Android using modern frameworks like Flutter.',
      results: 'Cross-platform Efficiency',
      tags: ['Flutter', 'React Native']
    },
    {
      id: 5,
      title: 'E-Commerce Solutions',
      category: 'dev',
      icon: '🛒',
      gradient: 'from-[#312e81] to-[#4338ca]',
      description: 'Building robust online stores with secure payment gateways and seamless user journeys.',
      results: 'Conversion Optimized',
      tags: ['Shopify', 'WooCommerce']
    },
    {
      id: 6,
      title: 'Brand Identity & Design',
      category: 'marketing',
      icon: '🎨',
      gradient: 'from-[#450a0a] to-[#7f1d1d]',
      description: 'Creating memorable brand identities that resonate with your target audience and stand out in the market.',
      results: 'Premium Branding',
      tags: ['Graphics', 'Identity']
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="tech-badge mb-4"
          >
            Our Work
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-5xl md:text-6xl text-white mt-4 mb-6"
          >
            Solutions We <span className="grad-text">Deliver</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            We are currently accepting new projects. Our team specializes in high-impact custom development, product design, and strategic digital marketing.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat.id 
                ? 'bg-brand-500 text-white shadow-[0_0_20px_rgba(0,180,224,0.4)]' 
                : 'bg-brand-500/10 text-brand-400 border border-brand-500/20 hover:bg-brand-500/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-[32px] overflow-hidden group border-brand-500/10 hover:border-brand-500/30 transition-all flex flex-col h-full"
              >
                {/* Visual Header */}
                <div className={`h-52 relative overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                  <div className="absolute inset-0 flex items-center justify-center text-7xl opacity-20 group-hover:scale-110 transition-transform duration-700">
                    {project.icon}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="font-display font-extrabold text-3xl text-white drop-shadow-lg opacity-90">
                      {project.title.split(' ')[0]}
                    </p>
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-dark-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white text-dark-900 flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-300">
                      <ArrowUpRight size={24} />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-400 bg-brand-500/10 px-2 py-1 rounded">
                      {project.category}
                    </span>
                    <div className="flex gap-2">
                      {project.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[10px] text-gray-500 font-medium">#{tag}</span>
                      ))}
                    </div>
                  </div>
                  
                  <h3 className="font-display font-bold text-2xl text-white mb-4 group-hover:text-brand-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  <div className="bg-brand-500/5 border border-brand-500/10 rounded-2xl p-4 mb-6">
                    <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1">Impact</p>
                    <p className="text-sm font-bold text-brand-300">{project.results}</p>
                  </div>

                  <button className="flex items-center gap-2 text-sm font-bold text-white group-hover:gap-3 transition-all">
                    View Case Study <ExternalLink size={14} className="text-brand-400" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Portfolio;
