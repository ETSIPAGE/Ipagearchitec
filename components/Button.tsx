import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  // FIX: Add `type` and `disabled` props to allow them to be passed to the underlying button element.
  type?: 'submit' | 'button' | 'reset';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', className = '', type = 'button', disabled = false }) => {
  const baseClasses = 'px-8 py-3 font-semibold rounded-full transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'text-white bg-primary hover:bg-primary-dark focus:ring-primary',
    secondary: 'text-primary bg-transparent border-2 border-primary hover:bg-blue-50 focus:ring-primary',
  };

  return (
    <motion.button
      onClick={onClick}
      // FIX: Pass `type` and `disabled` to the button element.
      type={type}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      // FIX: Conditionally disable animations when the button is disabled.
      whileHover={!disabled ? { scale: 1.05, boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.1)' } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.button>
  );
};

export default Button;
