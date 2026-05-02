import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Globe, Code, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 pt-20 pb-10 px-6 border-t border-brand-900/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Company Info */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-3 group">
            <img src="/logo.png" alt="ShivoraAi Solutions" className="w-10 h-10 object-contain mix-blend-screen" />
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg text-white leading-tight">ShivoraAi</span>
              <span className="font-display font-normal text-sm text-brand-400 leading-tight">Solutions</span>
            </div>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Engineering high-performance digital ecosystems for the global market. We build the robust technical foundations that drive modern enterprise growth.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-9 h-9 rounded-full glass-light flex items-center justify-center text-gray-400 hover:text-brand-400 hover:border-brand-400/50 transition-all">
              <Send size={16} />
            </a>
            <a href="#" className="w-9 h-9 rounded-full glass-light flex items-center justify-center text-gray-400 hover:text-brand-400 hover:border-brand-400/50 transition-all">
              <Globe size={16} />
            </a>
            <a href="#" className="w-9 h-9 rounded-full glass-light flex items-center justify-center text-gray-400 hover:text-brand-400 hover:border-brand-400/50 transition-all">
              <Code size={16} />
            </a>
            <a href="#" className="w-9 h-9 rounded-full glass-light flex items-center justify-center text-gray-400 hover:text-brand-400 hover:border-brand-400/50 transition-all">
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-white mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="text-gray-400 text-sm hover:text-brand-400 transition-colors">Home</Link></li>
            <li><Link to="/services" className="text-gray-400 text-sm hover:text-brand-400 transition-colors">Services</Link></li>
            <li><Link to="/about" className="text-gray-400 text-sm hover:text-brand-400 transition-colors">About Us</Link></li>
            <li><Link to="/portfolio" className="text-gray-400 text-sm hover:text-brand-400 transition-colors">Portfolio</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display font-bold text-white mb-6">Our Services</h4>
          <ul className="space-y-4">
            <li><Link to="/services" className="text-gray-400 text-sm hover:text-brand-400 transition-colors">MERN Stack Development</Link></li>
            <li><Link to="/services" className="text-gray-400 text-sm hover:text-brand-400 transition-colors">PHP & Laravel Solutions</Link></li>
            <li><Link to="/services" className="text-gray-400 text-sm hover:text-brand-400 transition-colors">Flutter Mobile Apps</Link></li>
            <li><Link to="/services" className="text-gray-400 text-sm hover:text-brand-400 transition-colors">Python & AI/ML</Link></li>
            <li><Link to="/services" className="text-gray-400 text-sm hover:text-brand-400 transition-colors">Digital Marketing & SEO</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-display font-bold text-white mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-400 shrink-0 mt-0.5" />
              <span className="text-gray-400 text-sm">Nashik, Maharashtra, India</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-400 shrink-0" />
              <span className="text-gray-400 text-sm">+91-7307336709</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-400 shrink-0" />
              <span className="text-gray-400 text-sm">support@shivoraaisolutions.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col items-center md:items-start gap-2">
          <p className="text-gray-500 text-xs">
            © {currentYear} ShivoraAi Solutions. All rights reserved.
          </p>
          <p className="text-gray-600 text-[10px] flex items-center gap-1.5 uppercase tracking-widest font-bold">
            Proudly Made in India <span className="text-sm">🇮🇳</span>
          </p>
        </div>
        <div className="flex gap-6">
          <Link to="/privacy" className="text-gray-500 text-xs hover:text-gray-300 transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="text-gray-500 text-xs hover:text-gray-300 transition-colors">Terms of Service</Link>
          <Link to="/cookies" className="text-gray-500 text-xs hover:text-gray-300 transition-colors">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
