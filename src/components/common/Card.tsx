import React from 'react';
import clsx from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div className={clsx('bg-surface border border-white/5 rounded-xl p-6 backdrop-blur-sm', className)}>
      {children}
    </div>
  );
};

export default Card;
