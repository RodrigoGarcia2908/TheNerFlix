import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LanguageSelector from '@/components/LanguageSelector';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-red-900/20 shadow-lg shadow-red-900/5">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="relative w-12 h-12 md:w-14 md:h-14 transition-transform group-hover:rotate-3 duration-300 shrink-0">
                <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
                  <rect x="8" y="6" width="48" height="42" rx="4" fill="#E50914" className="group-hover:fill-red-600 transition-colors"/>
                  <path d="M8 18H56" stroke="white" strokeWidth="2" />
                  <path d="M18 6L12 18M30 6L24 18M42 6L36 18M54 6L48 18" stroke="white" strokeWidth="2" />
                  <path d="M40 34L36 58H56L52 34H40Z" fill="#F5F5F5" />
                  <path d="M42 34V58M46 34V58M50 34V58" stroke="#E50914" strokeWidth="1" opacity="0.4"/>
                  <circle cx="40" cy="30" r="3" fill="#FFD700" />
                  <circle cx="46" cy="28" r="3" fill="#FFD700" />
                  <circle cx="52" cy="30" r="3" fill="#FFD700" />
                  <rect x="4" y="38" width="30" height="20" rx="3" fill="#171717" stroke="#333" strokeWidth="1" />
                  <circle cx="19" cy="48" r="7" stroke="#444" strokeWidth="2" fill="#0a0a0a" />
                  <circle cx="19" cy="48" r="3" fill="#222" />
                  <rect x="10" y="34" width="18" height="4" fill="#171717" />
                  <circle cx="8" cy="32" r="4" fill="#171717" />
                  <circle cx="30" cy="32" r="4" fill="#171717" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl md:text-3xl font-black text-white tracking-tighter leading-none font-sans">
                  THE<span className="text-red-600">NERD</span>FLIX
                </span>
                <span className="text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase pl-1">
                  Culture • Streaming • Reviews
                </span>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-white hover:text-red-500 transition-colors font-medium text-sm lg:text-base tracking-wide">
              Home
            </Link>
            <Link to="/reviews" className="text-white hover:text-red-500 transition-colors font-medium text-sm lg:text-base tracking-wide">
              Reviews
            </Link>
            <Link to="/news" className="text-white hover:text-red-500 transition-colors font-medium text-sm lg:text-base tracking-wide">
              News
            </Link>
            <Link to="/about" className="text-white hover:text-red-500 transition-colors font-medium text-sm lg:text-base tracking-wide">
              About Me
            </Link>
            <LanguageSelector />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSelector />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-red-500 hover:bg-red-500/10"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4 border-t border-red-900/20 pt-4"
          >
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => handleNavClick('/')}
                className="text-white hover:text-red-500 transition-colors font-medium text-left"
              >
                Home
              </button>
              <button 
                onClick={() => handleNavClick('/reviews')}
                className="text-white hover:text-red-500 transition-colors font-medium text-left"
              >
                Reviews
              </button>
              <button 
                onClick={() => handleNavClick('/news')}
                className="text-white hover:text-red-500 transition-colors font-medium text-left"
              >
                News
              </button>
              <button 
                onClick={() => handleNavClick('/about')}
                className="text-white hover:text-red-500 transition-colors font-medium text-left"
              >
                About Me
              </button>
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
};

export default Header;