import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '../constants';
import { MenuIcon, XIcon } from './icons';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeLinkStyle = {
    color: '#3b82f6', // primary color
    fontWeight: 600,
  };

  const NavLinks = () => (
    <>
      {NAV_LINKS.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          style={({ isActive }) => (isActive ? activeLinkStyle : {})}
          className="text-gray-600 hover:text-primary transition-colors duration-300"
          onClick={() => setIsMenuOpen(false)}
        >
          {link.name}
        </NavLink>
      ))}
    </>
  );
  
  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 shadow-md backdrop-blur-sm' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="text-2xl font-bold text-gray-800">
            IPAGE<span className="text-primary">ARCHITEC</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            <NavLinks />
          </nav>
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="px-5 py-2 text-white bg-primary hover:bg-primary-dark rounded-full transition-all duration-300 shadow-sm hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Get Started
            </Link>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <motion.div
          className="md:hidden bg-white pb-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <nav className="flex flex-col items-center space-y-4">
            <NavLinks />
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 px-5 py-2 text-white bg-primary hover:bg-primary-dark rounded-full transition-all duration-300 shadow-sm"
            >
              Get Started
            </Link>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;