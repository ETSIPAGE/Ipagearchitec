import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '../constants';
import { TwitterIcon, LinkedInIcon, GithubIcon } from './icons';

const Footer: React.FC = () => {
  const socialIcons = [
    { icon: <TwitterIcon />, href: '#' },
    { icon: <LinkedInIcon />, href: '#' },
    { icon: <GithubIcon />, href: '#' },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-gray-800">
              IPAGE<span className="text-primary">ARCHITEC</span>
            </h3>
            <p className="mt-2 text-gray-500 text-sm">
              Premium AI-powered rendering services.
            </p>
          </div>
          <div className="col-span-1">
            <h4 className="font-semibold text-gray-700">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-500 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-1">
            <h4 className="font-semibold text-gray-700">Legal</h4>
            <ul className="mt-4 space-y-2">
              <li><Link to="#" className="text-gray-500 hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="text-gray-500 hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          <div className="col-span-1">
            <h4 className="font-semibold text-gray-700">Follow Us</h4>
            <div className="flex mt-4 space-x-4">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary"
                  whileHover={{ y: -4, scale: 1.2 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} IPAGEARCHITEC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
