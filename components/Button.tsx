import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 border text-base font-medium rounded-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-gold";
  
  const variants = {
    primary: "border-transparent text-white bg-brand-gold hover:bg-amber-700 shadow-md",
    secondary: "border-transparent text-white bg-brand-navy hover:bg-slate-800",
    outline: "border-brand-navy text-brand-navy bg-transparent hover:bg-brand-navy hover:text-white",
    text: "border-transparent text-brand-navy hover:text-brand-gold px-0 bg-transparent shadow-none"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};