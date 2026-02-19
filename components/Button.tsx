import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  size = 'md',
  className = '', 
  ...props 
}) => {
  const baseStyle = "font-bold border-2 transition-all duration-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center justify-center";
  
  const variants = {
    primary: "bg-primary text-white border-black dark:border-primary shadow-neo hover:bg-emerald-700 dark:hover:bg-emerald-600",
    secondary: "bg-secondary text-white border-black dark:border-secondary shadow-neo hover:bg-orange-600",
    outline: "bg-transparent text-black dark:text-primary border-black dark:border-primary border-dashed hover:bg-emerald-50 dark:hover:bg-gray-900",
    danger: "bg-red-500 text-white border-black dark:border-red-500 shadow-neo hover:bg-red-600",
    ghost: "bg-transparent border-transparent shadow-none hover:bg-gray-100 dark:hover:bg-gray-800 text-black dark:text-white"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-3 text-sm sm:text-base",
    lg: "px-6 py-4 text-lg"
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};