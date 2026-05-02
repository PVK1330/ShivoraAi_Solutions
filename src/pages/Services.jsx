import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, Globe, Smartphone, Cloud, ShieldCheck, BarChart3, Settings, Palette, Building2, ArrowRight, CheckCircle2 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const allServices = [
    {
      title: 'MERN Stack Development',
      icon: <Globe className="text-brand-400" size={32} />,
      description: 'Building high-performance, scalable web applications using MongoDB, Express.js, React, and Node.js. Ideal for modern SaaS and enterprise platforms.',
      features: ['Full-stack JavaScript', 'Real-time Applications', 'Cloud-Native Architecture', 'RESTful & GraphQL APIs']
    },
    {
      title: 'PHP & Laravel Solutions',
      icon: <Settings className="text-brand-400" size={32} />,
      description: 'Robust backend development using PHP and Laravel. We build secure, efficient, and maintainable web solutions tailored to your business logic.',
      features: ['Laravel Framework', 'Custom CMS Development', 'Database Optimization', 'eCommerce Platforms']
    },
    {
      title: 'Flutter Mobile Apps',
      icon: <Smartphone className="text-brand-400" size={32} />,
      description: 'Developing beautiful, high-performance cross-platform mobile applications for iOS and Android from a single codebase.',
      features: ['iOS & Android Development', 'Material & Cupertino Design', 'Fast Performance', 'App Store Deployment']
    },
    {
      title: 'Python & AI/ML',
      icon: <Bot className="text-brand-400" size={32} />,
      description: 'Leveraging Python for data science, artificial intelligence, and machine learning. Automate complex processes with intelligent models.',
      features: ['Data Analytics', 'Machine Learning Models', 'Automation Scripts', 'Natural Language Processing']
    },
    {
      title: 'Digital Marketing & SEO',
      icon: <BarChart3 className="text-brand-400" size={32} />,
      description: 'Comprehensive digital strategies to boost your online presence. From organic SEO to performance marketing and brand growth.',
      features: ['Search Engine Optimization', 'Social Media Marketing', 'PPC & Lead Generation', 'Content Strategy']
    },
    {
      title: 'Cloud Infrastructure',
      icon: <Cloud className="text-brand-400" size={32} />,
      description: 'Deploying and managing secure cloud environments on AWS, Google Cloud, and Vercel. Ensuring 99.9% uptime and scalability.',
      features: ['AWS / GCP Management', 'Docker & Kubernetes', 'CI/CD Pipelines', 'Serverless Scaling']
    },
    {
      title: 'Cybersecurity Audits',
      icon: <ShieldCheck className="text-brand-400" size={32} />,
      description: 'Safeguarding your digital assets through rigorous security testing, audits, and VAPT services to protect against modern threats.',
      features: ['Vulnerability Assessment', 'Penetration Testing', 'Compliance Audits', 'Data Encryption']
    },
    {
      title: 'UI/UX Design',
      icon: <Palette className="text-brand-400" size={32} />,
      description: 'Crafting user-centric designs that wow. We focus on conversion-optimized interfaces and intuitive user journeys.',
      features: ['User Research', 'Prototyping', 'Design Systems', 'Interactive Design']
    },
    {
      title: 'Product Engineering',
      icon: <Building2 className="text-brand-400" size={32} />,
      description: 'Full-cycle product development from ideation to launch. We help startups and enterprises build market-ready digital products.',
      features: ['MVP Development', 'Scalability Planning', 'System Architecture', 'Maintenance & Support']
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="pt-32 pb-24 px-6 relative overflow-hidden">
      {/* Decorative bg */}
      <div className="hero-glow w-[500px] h-[500px] top-0 right-0 opacity-20"></div>
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="tech-badge mb-4"
          >
            What We Do
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-5xl md:text-6xl text-white mt-4 mb-6"
          >
            Our Core <span className="grad-text">Expertise</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            We deliver end-to-end technology solutions designed to solve complex business challenges and drive digital innovation.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {allServices.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass rounded-3xl p-8 flex flex-col h-full border-brand-500/10 hover:border-brand-500/30 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-8">
                {service.icon}
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-brand-400 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link 
                to="/contact" 
                className="btn-outline text-white text-center py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
              >
                Inquire Now <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 glass rounded-[32px] p-12 flex flex-col md:flex-row items-center justify-between gap-8 border-brand-500/20"
        >
          <div className="text-center md:text-left">
            <h2 className="font-display font-bold text-3xl text-white mb-2">Need a custom solution?</h2>
            <p className="text-gray-400">Our experts are ready to discuss your specific requirements.</p>
          </div>
          <Link to="/contact" className="btn-primary text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2">
            Schedule a Consultation <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
