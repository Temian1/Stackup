import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', noPadding = false }) => {
  return (
    <div className={`bg-white dark:bg-dark-card border-2 border-black dark:border-primary text-black dark:text-white shadow-neo ${noPadding ? '' : 'p-4 sm:p-5'} ${className}`}>
      {children}
    </div>
  );
};