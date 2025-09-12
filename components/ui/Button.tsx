import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', icon, ...props }) => {
  const baseClasses = "inline-flex items-center justify-center px-4 py-2 border rounded-md shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'border-transparent text-primary-foreground bg-primary hover:opacity-90 focus:ring-ring';
      case 'secondary':
        return 'border-input text-secondary-foreground bg-secondary hover:bg-accent focus:ring-ring';
      case 'danger':
        return 'border-transparent text-destructive-foreground bg-destructive hover:opacity-90 focus:ring-destructive';
      case 'success':
        return 'border-transparent text-success-foreground bg-success hover:opacity-90 focus:ring-success';
      default:
        return 'border-transparent text-primary-foreground bg-primary hover:opacity-90 focus:ring-ring';
    }
  };

  return (
    <button
      className={`${baseClasses} ${getVariantClasses()}`}
      {...props}
    >
      {icon && <span className="mr-2 -ml-1 h-4 w-4">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;