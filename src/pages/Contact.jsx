import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'AI & Machine Learning',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct WhatsApp message in a professional format
    const messageText = 
      `*New Project Inquiry for ShivoraAi Solutions*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Email:* ${formData.email}\n` +
      `*Company:* ${formData.company || 'N/A'}\n` +
      `*Service:* ${formData.service}\n\n` +
      `*Message:* \n${formData.message}`;

    const encodedMessage = encodeURIComponent(messageText);
    
    // Redirect to WhatsApp
    const whatsappUrl = `https://wa.me/917307336709?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactDetails = [
    {
      icon: <Mail className="text-brand-400" size={24} />,
      label: 'Email Us',
      value: 'support@shivoraaisolutions.com',
      sub: 'Global Support - Response within 12h'
    },
    {
      icon: <Phone className="text-brand-400" size={24} />,
      label: 'Call Us',
      value: '+91-7307336709',
      sub: 'Available in US/UK/India Timezones'
    },
    {
      icon: <MapPin className="text-brand-400" size={24} />,
      label: 'Global Delivery Center',
      value: 'Nashik, Maharashtra',
      sub: 'India (Serving Clients Worldwide)'
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="tech-badge mb-4"
          >
            Get In Touch
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-5xl md:text-6xl text-white mt-4 mb-6"
          >
            Let's Start a <span className="grad-text">Conversation</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Have a project in mind? We'd love to hear about it. Send us a message and we'll get back to you shortly.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-6">
            {contactDetails.map((detail, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-3xl p-8 border-brand-500/10"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 flex items-center justify-center mb-6">
                  {detail.icon}
                </div>
                <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">{detail.label}</h3>
                <p className="text-white font-display font-bold text-xl mb-1">{detail.value}</p>
                <p className="text-gray-500 text-sm">{detail.sub}</p>
              </motion.div>
            ))}

            <div className="glass rounded-3xl p-8 border-brand-500/10 bg-gradient-to-br from-brand-500/5 to-transparent">
              <h3 className="text-white font-display font-bold text-xl mb-4">Follow Our Journey</h3>
              <div className="flex gap-4">
                {['Twitter', 'LinkedIn', 'Github', 'Instagram'].map((social) => (
                  <button key={social} className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-gray-400 hover:text-brand-400 transition-all text-xs font-bold">
                    {social[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-[40px] p-8 md:p-12 border-brand-500/15"
            >
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-20 text-center"
                >
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="text-green-500" size={40} />
                  </div>
                  <h2 className="font-display font-bold text-3xl text-white mb-4">Message Sent!</h2>
                  <p className="text-gray-400 text-lg mb-8">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="btn-outline text-white px-8 py-3 rounded-xl font-bold"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-400 ml-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-dark-800 border border-brand-500/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500/50 focus:ring-4 focus:ring-brand-500/5 transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-400 ml-1">Email Address</label>
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-dark-800 border border-brand-500/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500/50 focus:ring-4 focus:ring-brand-500/5 transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-400 ml-1">Company Name</label>
                      <input 
                        type="text" 
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full bg-dark-800 border border-brand-500/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500/50 focus:ring-4 focus:ring-brand-500/5 transition-all"
                        placeholder="Your Company Ltd."
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-400 ml-1">Interested Service</label>
                      <select 
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-dark-800 border border-brand-500/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500/50 focus:ring-4 focus:ring-brand-500/5 transition-all appearance-none"
                      >
                        <option>MERN Stack Development</option>
                        <option>PHP & Laravel Solutions</option>
                        <option>Flutter Mobile Apps</option>
                        <option>Python & AI/ML</option>
                        <option>Digital Marketing & SEO</option>
                        <option>UI/UX Design</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 ml-1">Tell us about your project</label>
                    <textarea 
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      className="w-full bg-dark-800 border border-brand-500/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500/50 focus:ring-4 focus:ring-brand-500/5 transition-all resize-none"
                      placeholder="Describe your vision, goals, and requirements..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full btn-primary text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 text-lg"
                  >
                    Send Message <Send size={20} />
                  </button>
                  
                  <p className="text-center text-xs text-gray-500 pt-4 flex items-center justify-center gap-2">
                    <MessageSquare size={14} /> By sending this message, you agree to our privacy policy.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
