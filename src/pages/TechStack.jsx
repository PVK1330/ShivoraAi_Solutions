import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Cloud, Shield, Cpu, Layout, Smartphone } from 'lucide-react';

const TechStack = () => {
  const stack = [
    {
      category: 'MERN Stack',
      icon: <Layout className="text-brand-400" />,
      techs: [
        { name: 'MongoDB', level: '95%', desc: 'NoSQL Database for modern apps' },
        { name: 'Express.js', level: '90%', desc: 'Fast, unopinionated web framework' },
        { name: 'React.js', level: '98%', desc: 'Primary library for dynamic UIs' },
        { name: 'Node.js', level: '92%', desc: 'Scalable server-side JavaScript' },
        { name: 'Next.js', level: '85%', desc: 'Full-stack React framework' }
      ]
    },
    {
      category: 'PHP Stack',
      icon: <Server className="text-brand-400" />,
      techs: [
        { name: 'Laravel', level: '94%', desc: 'Elegant PHP web framework' },
        { name: 'CodeIgniter', level: '88%', desc: 'Lightweight PHP framework' },
        { name: 'MySQL', level: '95%', desc: 'Reliable relational database' },
        { name: 'WordPress', level: '90%', desc: 'Versatile CMS & eCommerce' },
        { name: 'Core PHP', level: '96%', desc: 'Custom backend development' }
      ]
    },
    {
      category: 'Python Ecosystem',
      icon: <Cpu className="text-brand-400" />,
      techs: [
        { name: 'Python', level: '92%', desc: 'Universal language for AI & Web' },
        { name: 'Django', level: '85%', desc: 'High-level Python web framework' },
        { name: 'Flask', level: '88%', desc: 'Micro web framework' },
        { name: 'TensorFlow/PyTorch', level: '80%', desc: 'AI & Machine Learning models' },
        { name: 'FastAPI', level: '85%', desc: 'High-performance Python APIs' }
      ]
    },
    {
      category: 'Mobile Development',
      icon: <Smartphone className="text-brand-400" />,
      techs: [
        { name: 'Flutter', level: '94%', desc: 'Cross-platform mobile apps' },
        { name: 'Dart', level: '90%', desc: 'The language behind Flutter' },
        { name: 'Firebase', level: '92%', desc: 'Real-time database & auth' },
        { name: 'REST APIs', level: '98%', desc: 'Scalable mobile backends' }
      ]
    },
    {
      category: 'Cloud & Infrastructure',
      icon: <Cloud className="text-brand-400" />,
      techs: [
        { name: 'AWS', level: '88%', desc: 'Cloud hosting & serverless' },
        { name: 'Docker', level: '90%', desc: 'Containerization & deployment' },
        { name: 'GitHub Actions', level: '85%', desc: 'Automated CI/CD pipelines' },
        { name: 'Vercel/Netlify', level: '95%', desc: 'Modern frontend deployment' }
      ]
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
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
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
            Our Arsenal
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-5xl md:text-6xl text-white mt-4 mb-6"
          >
            State-of-the-Art <span className="grad-text">Tech Stack</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            We leverage the most advanced and stable technologies to build robust, scalable, and future-proof solutions.
          </motion.p>
        </div>

        {/* Stack Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {stack.map((group, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="glass rounded-[32px] p-8 md:p-10 border-brand-500/10"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center">
                  {group.icon}
                </div>
                <h2 className="font-display font-bold text-2xl text-white">{group.category}</h2>
              </div>
              
              <div className="space-y-6">
                {group.techs.map((tech, tIdx) => (
                  <div key={tIdx} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-white font-bold">{tech.name}</p>
                        <p className="text-gray-500 text-xs">{tech.desc}</p>
                      </div>
                      <p className="text-brand-400 font-display font-bold text-xs">{tech.level}</p>
                    </div>
                    <div className="h-1.5 w-full bg-dark-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: tech.level }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-brand-600 to-brand-400"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Note */}
        <div className="mt-20 text-center">
          <p className="text-gray-500 text-sm max-w-xl mx-auto italic">
            * We are constantly evolving and adding new technologies to our stack based on industry trends and project requirements.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TechStack;
