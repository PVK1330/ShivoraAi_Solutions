import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Tech Stack', path: '/tech-stack' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 py-4 px-6 transition-all duration-300 ${
        isScrolled ? 'bg-dark-900/95 backdrop-blur-xl shadow-[0_1px_0_rgba(0,180,224,0.15)]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <img src="/logo.png" alt="ShivoraAi Solutions" className="w-12 h-12 object-contain drop-shadow-[0_0_8px_rgba(0,180,224,0.3)] transition-transform group-hover:scale-105 mix-blend-screen" />
          <div>
            <span className="font-display font-extrabold text-xl text-white">ShivoraAi</span>
            <span className="font-display font-normal text-xl text-brand-400"> Solutions</span>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-brand-400 ${
                location.pathname === link.path ? 'text-brand-400' : 'text-gray-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA + MOBILE TOGGLE */}
        <div className="flex items-center gap-4">
          <Link to="/contact" className="hidden lg:inline-flex btn-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg font-body items-center gap-2">
            Get Started <ArrowRight size={16} />
          </Link>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div className={`lg:hidden glass mt-3 mx-0 rounded-2xl overflow-hidden transition-all duration-300 ${
        isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="flex flex-col gap-1 p-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-4 py-2.5 text-sm rounded-lg transition-all hover:text-brand-400 hover:bg-brand-950/50 ${
                location.pathname === link.path ? 'text-brand-400 bg-brand-950/30' : 'text-gray-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/contact" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-2 btn-primary text-center text-white text-sm font-semibold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2"
          >
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
