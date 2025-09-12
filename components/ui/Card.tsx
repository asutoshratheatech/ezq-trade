
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

const Card: React.FC<CardProps> = ({ children, className, title }) => {
  return (
    <div className={`bg-card text-card-foreground rounded-lg border shadow-sm p-4 sm:p-6 ${className}`}>
      {title && <h3 className="text-lg font-semibold border-b border-border pb-3 mb-4 text-foreground">{title}</h3>}
      {children}
    </div>
  );
};

export default Card;
